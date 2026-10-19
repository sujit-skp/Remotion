// ============================================================================
// DevKathaHQ Flow Auto-Pilot - Content Script
// Runs automatically on flow.google.com across all project layouts
// Bypasses page CSP and uses background timers for unthrottled execution
// Features:
// 1. Sequential Generation (12 Character Cards, 112 Scenes) with 3 retries
// 2. 100% Native Trusted Hardware Clicks & Keystrokes via Chrome DevTools Protocol
// 3. Automated 2K Upscale & Image Download (Card Menu -> Download -> 2K Upscaled)
// 4. Batch 2K Downloader for all existing cards on canvas
// 5. Automatic Download Routing to Downloads/DevKathaHQ/ without prompts
// ============================================================================

(function() {
  let storyTitle = window.DEVKATHA_STORY_TITLE || "01 Shiv Ne Zahar Kyon Piya";
  let CHARACTERS = window.DEVKATHA_CHARS || [];
  let SCENES = window.DEVKATHA_SCENES || [];
  const MAX_RETRIES = 3;
  const WAIT_SEC = 70;

  let state = {
    running: false,
    paused: false,
    phase: 'chars', // 'chars' | 'scenes' | 'done'
    charIndex: 0,
    sceneIndex: 0,
    currentRetry: 0,
    autoDownload2k: true
  };

  let isLoopActive = false;
  let isBatchDownloading = false;

  // -------------------------------------------------------------
  // EXTENSION CONTEXT INTEGRITY & SAFE MESSAGING
  // -------------------------------------------------------------
  function isExtensionValid() {
    try {
      return typeof chrome !== 'undefined' && !!chrome.runtime && !!chrome.runtime.id;
    } catch (e) {
      return false;
    }
  }

  function sendBackgroundMessage(msg) {
    return new Promise((resolve) => {
      if (!isExtensionValid()) {
        return resolve({ error: "Extension context invalidated" });
      }

      // HARD GLOBAL SAFETY GUARD:
      // Never allow native hardware clicks or moves into the browser header (y < 65) or Google Profile zone (top-right)!
      if (msg.type === "NATIVE_CLICK" || msg.type === "NATIVE_MOVE") {
        if (msg.y !== undefined && msg.y < 65) {
          console.warn(`[DevKathaHQ Extension] Blocked unsafe native hardware action into header zone: (${msg.x}, ${msg.y})`);
          return resolve({ error: "Blocked unsafe click in header" });
        }
        if (msg.x !== undefined && msg.y !== undefined && msg.y < 90 && msg.x > window.innerWidth - 150) {
          console.warn(`[DevKathaHQ Extension] Blocked unsafe native hardware action into Google Profile zone: (${msg.x}, ${msg.y})`);
          return resolve({ error: "Blocked unsafe click in profile zone" });
        }
      }

      try {
        chrome.runtime.sendMessage(msg, (res) => {
          if (!isExtensionValid() || chrome.runtime?.lastError) {
            resolve({ error: chrome.runtime?.lastError?.message || "Extension invalidated" });
          } else {
            resolve(res || {});
          }
        });
      } catch (e) {
        resolve({ error: e.message });
      }
    });
  }

  function unthrottledSleep(ms) {
    return new Promise((resolve) => {
      if (!isExtensionValid()) {
        setTimeout(resolve, ms);
        return;
      }
      try {
        chrome.runtime.sendMessage({ type: "SLEEP", ms }, (res) => {
          if (!isExtensionValid() || chrome.runtime?.lastError || !res) {
            setTimeout(resolve, ms);
          } else {
            resolve();
          }
        });
      } catch (e) {
        setTimeout(resolve, ms);
      }
    });
  }

  // -------------------------------------------------------------
  // PERSISTENT SERVICE WORKER KEEP-ALIVE PORT
  // -------------------------------------------------------------
  let keepAlivePort = null;
  let keepAliveTimer = null;
  function connectKeepAlive() {
    if (!isExtensionValid()) return;
    try {
      keepAlivePort = chrome.runtime.connect({ name: "devkatha-keepalive" });
      keepAlivePort.onDisconnect.addListener(() => {
        if (keepAliveTimer) clearInterval(keepAliveTimer);
        // Only reconnect if extension context is still valid
        if (isExtensionValid()) {
          setTimeout(connectKeepAlive, 2000);
        }
      });
      if (keepAliveTimer) clearInterval(keepAliveTimer);
      keepAliveTimer = setInterval(() => {
        if (!isExtensionValid()) {
          clearInterval(keepAliveTimer);
          return;
        }
        try {
          keepAlivePort?.postMessage("PING");
        } catch (e) {
          clearInterval(keepAliveTimer);
        }
      }, 15000);
    } catch (e) {
      if (keepAliveTimer) clearInterval(keepAliveTimer);
    }
  }
  connectKeepAlive();

  // -------------------------------------------------------------
  // STATE MANAGEMENT (SUPPORTS ANY STORY DYNAMICALLY)
  // -------------------------------------------------------------
  if (isExtensionValid()) {
    try {
      chrome.storage.local.get(['devkatha_flow_state', 'devkatha_active_story'], (res) => {
        if (!isExtensionValid() || chrome.runtime?.lastError || !res) {
          initHUD();
          return;
        }

        // If story_data.js defines a story and it differs from cached storage, adopt story_data.js
        if (window.DEVKATHA_STORY_TITLE && (!res.devkatha_active_story || res.devkatha_active_story.title !== window.DEVKATHA_STORY_TITLE)) {
          storyTitle = window.DEVKATHA_STORY_TITLE;
          CHARACTERS = window.DEVKATHA_CHARS || [];
          SCENES = window.DEVKATHA_SCENES || [];
          state.charIndex = 0;
          state.sceneIndex = 0;
          state.phase = CHARACTERS.length > 0 ? 'chars' : 'scenes';
          state.currentRetry = 0;
          try {
            chrome.storage.local.set({
              devkatha_active_story: {
                title: storyTitle,
                characters: CHARACTERS,
                scenes: SCENES
              }
            });
          } catch (e) {}
          saveState();
          console.log(`[DevKathaHQ Extension] Loaded story from story_data.js: "${storyTitle}" (${CHARACTERS.length} Chars, ${SCENES.length} Scenes)`);
        } else if (res.devkatha_active_story) {
          storyTitle = res.devkatha_active_story.title || storyTitle;
          CHARACTERS = res.devkatha_active_story.characters || CHARACTERS;
          SCENES = res.devkatha_active_story.scenes || SCENES;
        } else if (window.DEVKATHA_STORY_TITLE) {
          storyTitle = window.DEVKATHA_STORY_TITLE;
          CHARACTERS = window.DEVKATHA_CHARS || [];
          SCENES = window.DEVKATHA_SCENES || [];
        }

        if (res.devkatha_flow_state && (!window.DEVKATHA_STORY_TITLE || res.devkatha_active_story?.title === window.DEVKATHA_STORY_TITLE)) {
          state = Object.assign(state, res.devkatha_flow_state);
          console.log(`[DevKathaHQ Extension] Active Story: "${storyTitle}", Phase ${state.phase}, Char ${state.charIndex}, Scene ${state.sceneIndex}`);
        }

        // If story has no characters, phase MUST be 'scenes'
        if (CHARACTERS.length === 0 && state.phase === 'chars') {
          state.phase = 'scenes';
        }

        // If previous run was completed or out of bounds, auto-reset to beginning
        if (state.phase === 'done' || (state.phase === 'scenes' && state.sceneIndex >= SCENES.length)) {
          console.log(`[DevKathaHQ Extension] Story was finished or out of bounds. Resetting to beginning of ${storyTitle}.`);
          state.charIndex = 0;
          state.sceneIndex = 0;
          state.phase = CHARACTERS.length > 0 ? 'chars' : 'scenes';
          state.currentRetry = 0;
          saveState();
        }

        if (state.autoDownload2k === undefined) {
          state.autoDownload2k = true;
        }

        // Auto-detect fresh empty session
        const isFresh = document.body.innerText.includes("What would you like to create?") && 
                        !document.body.innerText.includes("Character reference sheet");
        if (isFresh && (state.charIndex > 0 || state.sceneIndex > 0)) {
          console.log(`[DevKathaHQ Extension] Fresh empty session detected. Auto-resetting to beginning of ${storyTitle}.`);
          state.charIndex = 0;
          state.sceneIndex = 0;
          state.phase = CHARACTERS.length > 0 ? 'chars' : 'scenes';
          state.currentRetry = 0;
          saveState();
        }

        initHUD();
      });
    } catch (e) {
      initHUD();
    }
  } else {
    initHUD();
  }

  function saveState() {
    if (!isExtensionValid()) return;
    try {
      chrome.storage.local.set({
        devkatha_flow_state: {
          phase: state.phase,
          charIndex: state.charIndex,
          sceneIndex: state.sceneIndex,
          autoDownload2k: state.autoDownload2k
        }
      });
    } catch (e) {}
  }

  // -------------------------------------------------------------
  // VISUAL FLOATING HUD & LIVE ACTION LOGGER (ON-DISPLAY)
  // -------------------------------------------------------------
  let hud, titleDiv, statusDiv, toggleBtn, run5Btn, auto2kBtn, dl5Btn, dlAllBtn, storyBtn, resetBtn, logBtn;
  let logDrawer = null;
  let logHistory = [];
  let isLogDrawerOpen = true; // OPEN BY DEFAULT ON DISPLAY
  let runLimitRemaining = null;

  let isLogDrawerMinimized = false;

  function initLogDrawer() {
    if (document.getElementById('devkatha-log-drawer')) return;

    logDrawer = document.createElement('div');
    logDrawer.id = 'devkatha-log-drawer';
    logDrawer.style.cssText = `
      position: fixed;
      bottom: 12px;
      left: 80px;
      width: 650px;
      max-width: calc(100vw - 460px);
      height: 180px;
      background: rgba(15, 23, 42, 0.96);
      backdrop-filter: blur(14px);
      border: 1px solid #3B82F6;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.75);
      z-index: 9999998;
      display: flex;
      flex-direction: column;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace;
      color: #F8FAFC;
      font-size: 11px;
      overflow: hidden;
      user-select: text;
      transition: height 0.2s ease-in-out;
    `;

    const logHeader = document.createElement('div');
    logHeader.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 6px 12px; background: #1E293B; border-bottom: 1px solid #334155; user-select: none; cursor: default;';
    logHeader.innerHTML = `
      <div style="font-weight: 700; color: #60A5FA; display: flex; align-items: center; gap: 8px; font-size: 12px;">
        <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#10B981; box-shadow: 0 0 6px #10B981;"></span>
        <span>📋</span> DevKathaHQ Live Action Stream
        <span style="font-size: 10px; color: #94A3B8; font-weight: normal; margin-left: 6px;">(Auto-logging to extension_live.log)</span>
      </div>
      <div style="display: flex; gap: 6px; align-items: center;">
        <button id="devkatha-clear-logs" style="background: #334155; border: none; color: #CBD5E1; padding: 3px 8px; border-radius: 6px; cursor: pointer; font-size: 10px;">🗑️ Clear</button>
        <button id="devkatha-copy-logs" style="background: #2563EB; border: none; color: white; padding: 3px 8px; border-radius: 6px; cursor: pointer; font-size: 10px;">📋 Copy All</button>
        <button id="devkatha-min-logs" style="background: #334155; border: none; color: #CBD5E1; padding: 2px 7px; border-radius: 6px; cursor: pointer; font-size: 11px;" title="Minimize / Expand">_</button>
        <button id="devkatha-close-logs" style="background: none; border: none; color: #94A3B8; font-size: 14px; cursor: pointer; padding: 0 4px;" title="Hide Drawer">✕</button>
      </div>
    `;

    const logContent = document.createElement('div');
    logContent.id = 'devkatha-log-content';
    logContent.style.cssText = 'flex: 1; overflow-y: auto; padding: 8px 12px; display: flex; flex-direction: column; gap: 3px; font-family: Consolas, "Courier New", monospace; line-height: 1.45;';

    logDrawer.appendChild(logHeader);
    logDrawer.appendChild(logContent);
    document.body.appendChild(logDrawer);

    document.getElementById('devkatha-close-logs').onclick = () => toggleLogDrawer(false);
    document.getElementById('devkatha-min-logs').onclick = () => {
      isLogDrawerMinimized = !isLogDrawerMinimized;
      logDrawer.style.height = isLogDrawerMinimized ? '32px' : '180px';
      logContent.style.display = isLogDrawerMinimized ? 'none' : 'flex';
      document.getElementById('devkatha-min-logs').textContent = isLogDrawerMinimized ? '□' : '_';
    };
    document.getElementById('devkatha-clear-logs').onclick = () => {
      logHistory = [];
      renderLogs();
    };
    document.getElementById('devkatha-copy-logs').onclick = () => {
      const text = logHistory.map(l => `[${l.time}] [${l.level.toUpperCase()}] ${l.msg}`).join('\n');
      navigator.clipboard.writeText(text);
      const btn = document.getElementById('devkatha-copy-logs');
      btn.textContent = '✓ Copied!';
      setTimeout(() => btn.textContent = '📋 Copy All', 1500);
    };

    renderLogs();
  }

  function toggleLogDrawer(show = null) {
    if (!logDrawer) initLogDrawer();
    isLogDrawerOpen = show !== null ? show : !isLogDrawerOpen;
    logDrawer.style.display = isLogDrawerOpen ? 'flex' : 'none';
    if (logBtn) {
      logBtn.style.background = isLogDrawerOpen ? '#059669' : '#334155';
    }
    if (isLogDrawerOpen) renderLogs();
  }

  function log(msg, level = 'info') {
    const time = new Date().toLocaleTimeString();
    const entry = { time, msg, level };
    logHistory.push(entry);
    if (logHistory.length > 200) logHistory.shift();

    const styles = {
      info: 'color: #38BDF8',
      success: 'color: #10B981; font-weight: bold;',
      warn: 'color: #F59E0B; font-weight: bold;',
      error: 'color: #EF4444; font-weight: bold;'
    };
    console.log(`%c[DevKathaHQ ${time}] ${msg}`, styles[level] || 'color: #CBD5E1');

    renderLogs();

    // Stream log to background service worker for single-source disk persistence via log_server.js
    sendBackgroundMessage({
      type: "LOG",
      data: {
        time,
        level,
        msg,
        story: storyTitle,
        phase: state.phase,
        sceneIndex: state.sceneIndex + 1
      }
    });

    // Auto-open drawer if an error occurs and it was closed
    if (level === 'error' && !isLogDrawerOpen) {
      toggleLogDrawer(true);
    }
  }

  function renderLogs() {
    const content = document.getElementById('devkatha-log-content');
    if (!content) return;
    content.innerHTML = '';
    const colorMap = {
      info: '#93C5FD',
      success: '#34D399',
      warn: '#FBBF24',
      error: '#F87171'
    };
    for (const item of logHistory) {
      const row = document.createElement('div');
      row.style.color = colorMap[item.level] || '#CBD5E1';
      row.style.whiteSpace = 'pre-wrap';
      row.style.wordBreak = 'break-word';
      row.textContent = `[${item.time}] ${item.msg}`;
      content.appendChild(row);
    }
    content.scrollTop = content.scrollHeight;
  }

  // Global telemetry for errors and unhandled promise rejections
  window.addEventListener('error', (e) => {
    if (e.message && e.message.includes('Extension context invalidated')) return;
    log(`💥 JS Error: ${e.message} (${e.filename || ''}:${e.lineno || ''})`, 'error');
  });

  window.addEventListener('unhandledrejection', (e) => {
    const reason = e.reason?.message || e.reason || 'Unknown error';
    if (typeof reason === 'string' && reason.includes('Extension context invalidated')) return;
    log(`💥 Unhandled Promise: ${reason}`, 'error');
  });

  // Listen for download notifications from background service worker
  try {
    if (isExtensionValid()) {
      chrome.runtime.onMessage.addListener((msg) => {
        if (msg.type === "DOWNLOAD_CREATED") {
          log(`📥 [Chrome Download Started] File: ${msg.item?.filename || msg.item?.url || 'Flow image'}`, 'success');
          updateHud(`📥 Download Started: ${msg.item?.filename || 'Image'}`, '#10B981');
        } else if (msg.type === "DOWNLOAD_COMPLETE") {
          const fn = msg.filename ? ` "${msg.filename}"` : ` (ID: ${msg.id})`;
          log(`✨ [Chrome Download Complete] 2K Image${fn} successfully saved in your Downloads folder!`, 'success');
          updateHud(`✨ 2K Image Saved: ${msg.filename || 'in Downloads!'}`, '#10B981');
        }
      });
    }
  } catch (e) {}

  function initHUD() {
    if (document.getElementById('devkatha-ext-hud')) return;

    hud = document.createElement('div');
    hud.id = 'devkatha-ext-hud';
    hud.style.cssText = `
      position: fixed;
      top: 12px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 9999999;
      background: rgba(15, 23, 42, 0.95);
      backdrop-filter: blur(12px);
      border: 1px solid #3B82F6;
      border-radius: 28px;
      padding: 6px 18px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.6);
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #F8FAFC;
      font-size: 12px;
      user-select: none;
    `;

    titleDiv = document.createElement('div');
    titleDiv.id = 'devkatha-ext-story-title';
    titleDiv.style.cssText = 'font-weight: 700; color: #60A5FA; display: flex; align-items: center; gap: 5px; font-size: 13px; white-space: nowrap; max-width: 220px; overflow: hidden; text-overflow: ellipsis; cursor: pointer;';
    titleDiv.title = `Active Story: ${storyTitle} (Click to change)`;
    titleDiv.textContent = `🔱 ${storyTitle}`;
    titleDiv.onclick = () => openStoryModal();

    statusDiv = document.createElement('div');
    statusDiv.id = 'devkatha-ext-status';
    statusDiv.style.cssText = 'color: #E2E8F0; font-weight: 500; min-width: 170px; max-width: 280px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;';
    const initCharName = CHARACTERS[state.charIndex]?.name || (CHARACTERS[0]?.name || '');
    statusDiv.textContent = state.phase === 'chars' ? `Ready: Char ${state.charIndex + 1} (${initCharName})` : `Ready: Scene ${state.sceneIndex + 1}`;

    const btnGroup = document.createElement('div');
    btnGroup.style.cssText = 'display: flex; gap: 5px; align-items: center;';

    // 1. Continuous Start / Pause Button
    toggleBtn = document.createElement('button');
    toggleBtn.id = 'devkatha-ext-toggle';
    toggleBtn.style.cssText = 'background: #2563EB; border: none; color: white; padding: 4px 12px; border-radius: 12px; cursor: pointer; font-weight: 600; font-size: 11px; transition: all 0.2s; white-space: nowrap;';
    toggleBtn.textContent = 'Start';

    // 2. Run 5 Images Test Button
    run5Btn = document.createElement('button');
    run5Btn.id = 'devkatha-ext-run5';
    run5Btn.style.cssText = 'background: #D97706; border: none; color: white; padding: 4px 9px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
    run5Btn.textContent = '▶️ Run 5';
    run5Btn.title = "Generate 5 images sequentially with auto 2K download, then automatically stop";

    // 3. Auto 2K Download Toggle Button
    auto2kBtn = document.createElement('button');
    auto2kBtn.id = 'devkatha-ext-auto2k';
    auto2kBtn.title = "Automatically upscale each image to 2K and download after generation";
    updateAuto2kBtnStyle();

    // 4. Download 5 Cards in 2K
    dl5Btn = document.createElement('button');
    dl5Btn.id = 'devkatha-ext-dl5';
    dl5Btn.style.cssText = 'background: #9333EA; border: none; color: white; padding: 4px 9px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
    dl5Btn.textContent = '📥 2K (5)';
    dl5Btn.title = "Download the first 5 completed cards on canvas in 2K";

    // 5. Batch 2K Download Button (All cards on canvas)
    dlAllBtn = document.createElement('button');
    dlAllBtn.id = 'devkatha-ext-dlall';
    dlAllBtn.style.cssText = 'background: #7C3AED; border: none; color: white; padding: 4px 9px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
    dlAllBtn.textContent = '📥 2K All';
    dlAllBtn.title = "Download all completed cards on the canvas in 2K one by one";

    // 6. Universal Story Switcher Button
    storyBtn = document.createElement('button');
    storyBtn.id = 'devkatha-ext-story';
    storyBtn.style.cssText = 'background: #0284C7; border: none; color: white; padding: 4px 9px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
    storyBtn.textContent = '📁 Story';
    storyBtn.title = "Load ANY story prompts.txt file or paste prompt text directly";

    // 7. Live Action Log Drawer Button
    logBtn = document.createElement('button');
    logBtn.id = 'devkatha-ext-logbtn';
    logBtn.style.cssText = 'background: #047857; border: none; color: white; padding: 4px 8px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
    logBtn.textContent = '📋 Logs';
    logBtn.title = "Toggle live on-screen execution logs";

    // 8. Reset Button
    resetBtn = document.createElement('button');
    resetBtn.id = 'devkatha-ext-reset';
    resetBtn.style.cssText = 'background: #334155; border: none; color: #94A3B8; padding: 4px 7px; border-radius: 12px; cursor: pointer; font-size: 10px; white-space: nowrap;';
    resetBtn.textContent = 'Reset';
    resetBtn.title = `Reset progress back to beginning of ${storyTitle}`;

    btnGroup.appendChild(toggleBtn);
    btnGroup.appendChild(run5Btn);
    btnGroup.appendChild(auto2kBtn);
    btnGroup.appendChild(dl5Btn);
    btnGroup.appendChild(dlAllBtn);
    btnGroup.appendChild(storyBtn);
    btnGroup.appendChild(logBtn);
    btnGroup.appendChild(resetBtn);

    hud.appendChild(titleDiv);
    hud.appendChild(statusDiv);
    hud.appendChild(btnGroup);
    document.body.appendChild(hud);

    initLogDrawer();
    log(`🔱 Initialized DevKathaHQ Auto-Pilot for story "${storyTitle}"`, 'info');

    // Event Handlers
    toggleBtn.onclick = () => {
      if (!isLoopActive) {
        startAutoPilot(null);
      } else if (!state.paused) {
        pauseAutoPilot();
      } else {
        resumeAutoPilot();
      }
    };

    run5Btn.onclick = () => {
      if (!isLoopActive) {
        startAutoPilot(5);
      } else if (!state.paused) {
        pauseAutoPilot();
      } else {
        resumeAutoPilot();
      }
    };

    auto2kBtn.onclick = () => {
      state.autoDownload2k = !state.autoDownload2k;
      updateAuto2kBtnStyle();
      saveState();
      updateHud(`Auto 2K Download: ${state.autoDownload2k ? 'ENABLED (Every card will auto-download in 2K)' : 'DISABLED'}`, state.autoDownload2k ? '#10B981' : '#94A3B8');
    };

    dl5Btn.onclick = () => {
      downloadCardsIn2KBatch(5);
    };

    dlAllBtn.onclick = () => {
      downloadCardsIn2KBatch(null);
    };

    storyBtn.onclick = () => {
      openStoryModal();
    };

    logBtn.onclick = () => {
      toggleLogDrawer();
    };

    resetBtn.onclick = () => {
      state.phase = CHARACTERS.length > 0 ? 'chars' : 'scenes';
      state.charIndex = 0;
      state.sceneIndex = 0;
      state.currentRetry = 0;
      state.running = false;
      state.paused = false;
      isLoopActive = false;
      runLimitRemaining = null;
      toggleBtn.textContent = 'Start';
      toggleBtn.style.background = '#2563EB';
      if (run5Btn) {
        run5Btn.textContent = '▶️ Run 5';
        run5Btn.style.background = '#D97706';
      }
      completedDownloadKeys.clear();
      last2KClickTimestamp = 0;
      saveState();
      updateHUDStoryInfo();
      const firstTarget = state.phase === 'chars' ? `Char 1 (${CHARACTERS[0]?.name || ''})` : 'Scene 1';
      updateHud(`Ready: ${firstTarget} (Reset to beginning of "${storyTitle}")`, "#60A5FA");
      console.log(`[DevKathaHQ Extension] Progress reset to beginning of "${storyTitle}". Ready: ${firstTarget}.`);
    };
  }

  function updateAuto2kBtnStyle() {
    if (!auto2kBtn) return;
    if (state.autoDownload2k) {
      auto2kBtn.style.cssText = 'background: #059669; border: none; color: white; padding: 4px 9px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
      auto2kBtn.textContent = '⚡ 2K: ON';
    } else {
      auto2kBtn.style.cssText = 'background: #475569; border: none; color: #CBD5E1; padding: 4px 9px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
      auto2kBtn.textContent = '⚡ 2K: OFF';
    }
  }

  function startAutoPilot(limit = null) {
    if (isLoopActive) return;

    // If story was already finished or out of bounds, automatically restart from Scene 1
    if (state.phase === 'done' || (state.phase === 'scenes' && state.sceneIndex >= SCENES.length)) {
      console.log(`[DevKathaHQ Extension] Previous run was completed. Restarting from Scene 1 of "${storyTitle}"...`);
      state.charIndex = 0;
      state.sceneIndex = 0;
      state.phase = CHARACTERS.length > 0 ? 'chars' : 'scenes';
      state.currentRetry = 0;
      completedDownloadKeys.clear();
      last2KClickTimestamp = 0;
      saveState();
      updateHUDStoryInfo();
    }

    if (state.sceneIndex === 0 && (state.phase === 'scenes' || state.charIndex === 0)) {
      completedDownloadKeys.clear();
      last2KClickTimestamp = 0;
    }

    runLimitRemaining = limit;
    isLoopActive = true;
    state.running = true;
    state.paused = false;
    toggleBtn.textContent = 'Pause';
    toggleBtn.style.background = '#F59E0B';
    if (run5Btn && limit) {
      run5Btn.textContent = 'Pause';
      run5Btn.style.background = '#F59E0B';
    }
    saveState();

    sendBackgroundMessage({ type: "ATTACH" }).then(() => {
      runLoop().finally(() => {
        isLoopActive = false;
        runLimitRemaining = null;
        if (run5Btn) {
          run5Btn.textContent = '▶️ Run 5';
          run5Btn.style.background = '#D97706';
        }
      });
    });
  }

  function pauseAutoPilot() {
    state.paused = true;
    toggleBtn.textContent = 'Resume';
    toggleBtn.style.background = '#10B981';
    updateHud("Paused", "#F59E0B");
    document.title = "⏸️ Paused - DevKathaHQ Auto-Pilot";
    saveState();
  }

  function resumeAutoPilot() {
    state.paused = false;
    toggleBtn.textContent = 'Pause';
    toggleBtn.style.background = '#F59E0B';
    saveState();
    if (!isLoopActive) {
      startAutoPilot();
    }
  }

  function updateHud(text, color = '#E2E8F0') {
    if (statusDiv) {
      statusDiv.textContent = text;
      statusDiv.style.color = color;
    }
  }

  function updateHUDStoryInfo() {
    if (titleDiv) {
      titleDiv.textContent = `🔱 ${storyTitle}`;
      titleDiv.title = `Active Story: ${storyTitle} (Click to change)`;
    }
    const initCharName = CHARACTERS[state.charIndex]?.name || (CHARACTERS[0]?.name || '');
    updateHud(state.phase === 'chars' ? `Ready: Char ${state.charIndex + 1} (${initCharName})` : `Ready: Scene ${state.sceneIndex + 1}`);
  }

  // -------------------------------------------------------------
  // UNIVERSAL STORY PROMPT PARSER
  // Parses any format: DevKathaHQ prompts.txt, numbered list, or JSON
  // -------------------------------------------------------------
  function parseStoryText(content, defaultName = "New Story") {
    const trimmed = content.trim();

    // 1. JSON Format
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        const data = JSON.parse(trimmed);
        if (Array.isArray(data)) {
          return {
            title: defaultName,
            characters: [],
            scenes: data.map((p, idx) => ({ scene: idx + 1, prompt: typeof p === 'string' ? p : p.prompt || p.text }))
          };
        }
        return {
          title: data.title || defaultName,
          characters: data.characters || [],
          scenes: data.scenes || []
        };
      } catch (e) {}
    }

    // 2. Title detection
    let title = defaultName;
    const titleMatch = content.match(/^TITLE\s*\r?\n\s*([^\r\n]+)/im);
    if (titleMatch && titleMatch[1].trim()) {
      title = titleMatch[1].trim();
    }

    // 3. Characters Parsing
    const characters = [];
    const charRegex = /Character:\s*(.*?)\r?\n(?:Image:\s*)?([\s\S]*?)(?=(?:\r?\nCharacter:)|\r?\nSCENE|\r?\nScene\s+\d+|$)/gi;
    let cm;
    while ((cm = charRegex.exec(content)) !== null) {
      const name = cm[1].trim();
      const prompt = cm[2].replace(/\s+/g, ' ').trim();
      if (name && prompt && prompt.length > 10) {
        characters.push({ name, prompt });
      }
    }

    // 4. Scenes Parsing
    const scenes = [];
    const sceneRegex = /Scene\s+(\d+)\s*(?::|-)?\r?\n(?:Image:\s*)?([\s\S]*?)(?=(?:\r?\nScene\s+\d+)|\r?\nCOMMUNITY|$)/gi;
    let sm;
    while ((sm = sceneRegex.exec(content)) !== null) {
      const num = parseInt(sm[1], 10);
      const prompt = sm[2].replace(/\s+/g, ' ').trim();
      if (num && prompt && prompt.length > 10) {
        scenes.push({ scene: num, prompt });
      }
    }

    // Fallback: Line-based "Scene X: <prompt>"
    if (scenes.length === 0) {
      const sceneLineRegex = /^Scene\s+(\d+)\s*:\s*(.+)$/gim;
      let slm;
      while ((slm = sceneLineRegex.exec(content)) !== null) {
        const num = parseInt(slm[1], 10);
        const prompt = slm[2].trim();
        if (prompt.length > 15) {
          scenes.push({ scene: num, prompt });
        }
      }
    }

    // Fallback: Numbered list "1. <prompt>\n2. <prompt>"
    if (scenes.length === 0 && characters.length === 0) {
      const numRegex = /^(\d+)\.\s+(.+)$/gim;
      let nm;
      while ((nm = numRegex.exec(content)) !== null) {
        const num = parseInt(nm[1], 10);
        const prompt = nm[2].trim();
        if (prompt.length > 15) {
          scenes.push({ scene: num, prompt });
        }
      }
    }

    // Deduplicate scenes by number
    const uniqueScenes = [];
    const seen = new Set();
    for (const s of scenes) {
      if (!seen.has(s.scene)) {
        seen.add(s.scene);
        uniqueScenes.push(s);
      }
    }
    uniqueScenes.sort((a, b) => a.scene - b.scene);

    return { title, characters, scenes: uniqueScenes };
  }

  // -------------------------------------------------------------
  // UNIVERSAL STORY LOADER MODAL
  // Lets user load ANY story from file or paste prompts in 1 click
  // -------------------------------------------------------------
  function openStoryModal() {
    let modal = document.getElementById('devkatha-story-modal');
    if (modal) {
      modal.style.display = 'flex';
      const infoEl = document.getElementById('modal-active-info');
      if (infoEl) {
        infoEl.innerHTML = `
          <div style="color: #94A3B8; margin-bottom: 4px;">Currently Active Story:</div>
          <div style="font-weight: 700; color: #38BDF8; font-size: 14px;">${storyTitle}</div>
          <div style="color: #CBD5E1; margin-top: 4px; display: flex; gap: 12px;">
            <span><strong>${CHARACTERS.length}</strong> Characters</span>
            <span><strong>${SCENES.length}</strong> Scenes</span>
            <span>Progress: ${state.phase === 'chars' ? `Char ${state.charIndex + 1}` : `Scene ${state.sceneIndex + 1}`}</span>
          </div>
        `;
      }
      return;
    }

    modal = document.createElement('div');
    modal.id = 'devkatha-story-modal';
    modal.style.cssText = `
      position: fixed;
      top: 0; left: 0; width: 100vw; height: 100vh;
      background: rgba(0, 0, 0, 0.75);
      backdrop-filter: blur(8px);
      z-index: 10000000;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    `;

    const box = document.createElement('div');
    box.style.cssText = `
      background: #0F172A;
      border: 1px solid #3B82F6;
      border-radius: 16px;
      padding: 22px;
      width: 520px;
      max-width: 90vw;
      box-shadow: 0 20px 50px rgba(0,0,0,0.8);
      color: #F8FAFC;
      display: flex;
      flex-direction: column;
      gap: 14px;
    `;

    // Header
    const header = document.createElement('div');
    header.style.cssText = 'display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1E293B; padding-bottom: 10px;';
    header.innerHTML = `
      <div style="font-weight: 700; font-size: 15px; color: #60A5FA; display: flex; align-items: center; gap: 8px;">
        📖 Load Any Story - DevKathaHQ Auto-Pilot
      </div>
      <button id="modal-close-btn" style="background: none; border: none; color: #94A3B8; font-size: 18px; cursor: pointer; padding: 0 4px;">✕</button>
    `;

    // Active Story Info Box
    const infoBox = document.createElement('div');
    infoBox.id = 'modal-active-info';
    infoBox.style.cssText = 'background: #1E293B; border-radius: 8px; padding: 10px 14px; font-size: 12px; border: 1px solid #334155;';
    infoBox.innerHTML = `
      <div style="color: #94A3B8; margin-bottom: 4px;">Currently Active Story:</div>
      <div style="font-weight: 700; color: #38BDF8; font-size: 14px;">${storyTitle}</div>
      <div style="color: #CBD5E1; margin-top: 4px; display: flex; gap: 12px;">
        <span><strong>${CHARACTERS.length}</strong> Characters</span>
        <span><strong>${SCENES.length}</strong> Scenes</span>
        <span>Progress: ${state.phase === 'chars' ? `Char ${state.charIndex + 1}` : `Scene ${state.sceneIndex + 1}`}</span>
      </div>
    `;

    // File Picker Section
    const fileSection = document.createElement('div');
    fileSection.innerHTML = `
      <label style="display: block; font-size: 12px; font-weight: 600; color: #E2E8F0; margin-bottom: 5px;">
        1. Select prompts.txt or JSON file:
      </label>
      <input type="file" id="story-file-input" accept=".txt,.json" style="width: 100%; font-size: 12px; color: #94A3B8; background: #1E293B; padding: 7px; border-radius: 8px; border: 1px solid #334155; cursor: pointer; box-sizing: border-box;">
    `;

    // Or Paste Section
    const pasteSection = document.createElement('div');
    pasteSection.innerHTML = `
      <label style="display: block; font-size: 12px; font-weight: 600; color: #E2E8F0; margin-bottom: 5px;">
        2. Or paste prompts text directly:
      </label>
      <textarea id="story-paste-input" placeholder="Paste Character:... or Scene 1:... prompts here..." style="width: 100%; height: 85px; background: #1E293B; border: 1px solid #334155; border-radius: 8px; color: #F8FAFC; padding: 8px; font-size: 11px; font-family: monospace; resize: vertical; box-sizing: border-box;"></textarea>
    `;

    // Story Name Input
    const nameSection = document.createElement('div');
    nameSection.innerHTML = `
      <label style="display: block; font-size: 12px; font-weight: 600; color: #E2E8F0; margin-bottom: 5px;">
        Story Name:
      </label>
      <input type="text" id="story-name-input" placeholder="e.g. 02 Krishna Janma" value="${storyTitle}" style="width: 100%; background: #1E293B; border: 1px solid #334155; border-radius: 8px; color: #F8FAFC; padding: 7px 10px; font-size: 12px; box-sizing: border-box;">
    `;

    // Feedback message
    const feedback = document.createElement('div');
    feedback.id = 'story-feedback';
    feedback.style.cssText = 'font-size: 12px; color: #10B981; min-height: 18px;';

    // Action Buttons
    const actionRow = document.createElement('div');
    actionRow.style.cssText = 'display: flex; gap: 8px; justify-content: flex-end; align-items: center; margin-top: 4px;';
    
    const resetDefaultBtn = document.createElement('button');
    resetDefaultBtn.style.cssText = 'background: #334155; border: none; color: #CBD5E1; padding: 7px 12px; border-radius: 8px; cursor: pointer; font-size: 11px; margin-right: auto;';
    resetDefaultBtn.textContent = '↺ Default Story 1';
    resetDefaultBtn.title = "Revert to pre-bundled Story 1 (Shiv Ne Zahar Kyon Piya)";

    const cancelBtn = document.createElement('button');
    cancelBtn.style.cssText = 'background: #1E293B; border: 1px solid #475569; color: #94A3B8; padding: 7px 14px; border-radius: 8px; cursor: pointer; font-size: 12px;';
    cancelBtn.textContent = 'Cancel';

    const activateBtn = document.createElement('button');
    activateBtn.style.cssText = 'background: #2563EB; border: none; color: white; padding: 7px 18px; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 12px; transition: background 0.2s;';
    activateBtn.textContent = '🚀 Activate Story';

    actionRow.appendChild(resetDefaultBtn);
    actionRow.appendChild(cancelBtn);
    actionRow.appendChild(activateBtn);

    box.appendChild(header);
    box.appendChild(infoBox);
    box.appendChild(fileSection);
    box.appendChild(pasteSection);
    box.appendChild(nameSection);
    box.appendChild(feedback);
    box.appendChild(actionRow);
    modal.appendChild(box);
    document.body.appendChild(modal);

    // Event Wire-up
    document.getElementById('modal-close-btn').onclick = () => { modal.style.display = 'none'; };
    cancelBtn.onclick = () => { modal.style.display = 'none'; };

    const fileInput = document.getElementById('story-file-input');
    const pasteInput = document.getElementById('story-paste-input');
    const nameInput = document.getElementById('story-name-input');

    fileInput.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        const text = evt.target.result;
        const parsed = parseStoryText(text, file.name.replace(/\.[^/.]+$/, ""));
        nameInput.value = parsed.title;
        feedback.style.color = '#10B981';
        feedback.textContent = `✓ Parsed "${file.name}": Found ${parsed.characters.length} Characters & ${parsed.scenes.length} Scenes!`;
      };
      reader.readAsText(file);
    };

    pasteInput.oninput = () => {
      const text = pasteInput.value.trim();
      if (text.length > 20) {
        const parsed = parseStoryText(text, nameInput.value || "Custom Story");
        nameInput.value = parsed.title;
        feedback.style.color = '#10B981';
        feedback.textContent = `✓ Detected ${parsed.characters.length} Characters & ${parsed.scenes.length} Scenes!`;
      }
    };

    activateBtn.onclick = () => {
      const file = fileInput.files[0];
      const pasted = pasteInput.value.trim();
      const desiredTitle = nameInput.value.trim() || "Custom Story";

      if (file) {
        const reader = new FileReader();
        reader.onload = (evt) => {
          applyParsedStory(parseStoryText(evt.target.result, desiredTitle));
        };
        reader.readAsText(file);
      } else if (pasted) {
        applyParsedStory(parseStoryText(pasted, desiredTitle));
      } else {
        feedback.style.color = '#EF4444';
        feedback.textContent = '⚠️ Please select a prompts.txt file or paste prompt text first!';
      }
    };

    resetDefaultBtn.onclick = () => {
      if (confirm("Reset to pre-bundled Story 1 (Shiv Ne Zahar Kyon Piya)?")) {
        const resetCb = () => {
          storyTitle = window.DEVKATHA_STORY_TITLE || "01 Shiv Ne Zahar Kyon Piya";
          CHARACTERS = window.DEVKATHA_CHARS || [];
          SCENES = window.DEVKATHA_SCENES || [];
          state.phase = 'chars';
          state.charIndex = 0;
          state.sceneIndex = 0;
          saveState();
          updateHUDStoryInfo();
          modal.style.display = 'none';
          updateHud("Reset to Story 1 (Shiv Ne Zahar Kyon Piya)", "#10B981");
        };
        if (isExtensionValid()) {
          try {
            chrome.storage.local.remove(['devkatha_active_story'], resetCb);
          } catch (e) {
            resetCb();
          }
        } else {
          resetCb();
        }
      }
    };

    function applyParsedStory(parsed) {
      if (parsed.characters.length === 0 && parsed.scenes.length === 0) {
        feedback.style.color = '#EF4444';
        feedback.textContent = '⚠️ Could not find any Characters or Scenes in this text! Check format.';
        return;
      }

      storyTitle = parsed.title;
      CHARACTERS = parsed.characters;
      SCENES = parsed.scenes;
      state.phase = CHARACTERS.length > 0 ? 'chars' : 'scenes';
      state.charIndex = 0;
      state.sceneIndex = 0;
      state.currentRetry = 0;
      state.running = false;
      state.paused = false;
      isLoopActive = false;

      const applyCb = () => {
        saveState();
        updateHUDStoryInfo();
        modal.style.display = 'none';
        updateHud(`Ready: Scene 1 of "${storyTitle}"`, "#10B981");
        log(`📂 Switched active story to "${storyTitle}" (${CHARACTERS.length} Chars, ${SCENES.length} Scenes)`, 'success');
      };

      if (isExtensionValid()) {
        try {
          chrome.storage.local.set({
            devkatha_active_story: {
              title: storyTitle,
              characters: CHARACTERS,
              scenes: SCENES
            }
          }, applyCb);
        } catch (e) {
          applyCb();
        }
      } else {
        applyCb();
      }
    }
  }

  // -------------------------------------------------------------
  // UNIVERSAL PROMPT INPUT LOCATOR (EXPANDS COLLAPSED BARS)
  // -------------------------------------------------------------
  async function findOrOpenChatInput() {
    let input = document.activeElement && (document.activeElement.tagName === 'TEXTAREA' || document.activeElement.isContentEditable)
                ? document.activeElement
                : null;

    if (!input) {
      input = document.querySelector('textarea, [contenteditable="true"], div[role="textbox"]');
    }

    if (!input) {
      const candidates = Array.from(document.querySelectorAll('div, p, span, input, button'));
      const trigger = candidates.find(el => {
        const text = (el.innerText || el.placeholder || el.getAttribute('aria-label') || '').toLowerCase();
        return text.includes('what do you want to create') || text.includes('what would you like to create');
      });

      if (trigger) {
        console.log("[DevKathaHQ Extension] Clicking prompt trigger to expand input box:", trigger);
        trigger.focus();
        trigger.click();
        await new Promise(r => setTimeout(r, 400));
        input = document.querySelector('textarea, [contenteditable="true"], div[role="textbox"], input[type="text"]');
      }
    }

    if (!input) {
      const list = Array.from(document.querySelectorAll('textarea, [contenteditable="true"], input[type="text"], div[role="textbox"]'));
      if (list.length > 0) {
        list.sort((a, b) => b.getBoundingClientRect().bottom - a.getBoundingClientRect().bottom);
        input = list[0];
      }
    }

    return input;
  }

  function hasWhiteBg(el) {
    const s = window.getComputedStyle(el);
    const bg = s.backgroundColor;
    if (bg && (bg.includes('255, 255, 255') || bg === '#ffffff' || bg === 'white')) return true;
    for (const child of el.children) {
      const cs = window.getComputedStyle(child);
      const cbg = cs.backgroundColor;
      if (cbg && (cbg.includes('255, 255, 255') || cbg === '#ffffff' || cbg === 'white')) return true;
    }
    return false;
  }

  // -------------------------------------------------------------
  // FOREIGN OVERLAYS & PROFILE POPUP DEFENDER
  // Dismisses Google Account popover or sign-in overlays so they never block UI
  // -------------------------------------------------------------
  async function dismissForeignOverlays() {
    const accountPopups = Array.from(document.querySelectorAll('.cdk-overlay-pane, [role="dialog"], [role="menu"]')).filter(p => {
      if (p.closest('#devkatha-ext-hud') || p.closest('#devkatha-log-drawer') || p.closest('#devkatha-story-modal')) return false;
      const text = (p.innerText || '').toLowerCase();
      return text.includes('google flow credits') || text.includes('sign out of all accounts') || text.includes('manage subscription') || text.includes('switch account') || text.includes('google account');
    });

    if (accountPopups.length > 0) {
      log("🛡️ Foreign Google Account popover detected! Dismissing with Escape...", 'warn');
      for (const p of accountPopups) {
        const closeBtn = p.querySelector('button[aria-label*="close" i], button[aria-label*="Close"], button:has(svg)');
        if (closeBtn) {
          try { closeBtn.click(); } catch (e) {}
        }
      }
      await sendBackgroundMessage({ type: "NATIVE_ESCAPE" });
      await unthrottledSleep(300);
    }
  }

  function findSendButton(inputEl) {
    const iRect = inputEl ? inputEl.getBoundingClientRect() : null;
    const all = Array.from(document.querySelectorAll('button, [role="button"], md-icon-button, div, span'));
    const candidates = [];

    for (const el of all) {
      // STRICT FILTER: NEVER match anything inside header, Google account popup, or our HUD!
      if (el.closest('header, [role="banner"], [aria-label*="Google Account" i], [aria-label*="Account" i], .cdk-overlay-pane, #devkatha-ext-hud, #devkatha-log-drawer, #devkatha-story-modal')) {
        continue;
      }

      const r = el.getBoundingClientRect();
      // Send button is ALWAYS strictly in the bottom-right chat area!
      if (r.bottom < window.innerHeight * 0.55 || r.left < window.innerWidth * 0.4 || r.top < 80) {
        continue;
      }

      if (r.width >= 14 && r.width <= 75 && r.height >= 14 && r.height <= 75) {
        if (iRect) {
          const isRight = r.left >= iRect.left + (iRect.width * 0.35);
          const isNearBottom = r.top >= iRect.top - 20 && r.bottom <= iRect.bottom + 140;
          if (!isRight || !isNearBottom) continue;
        }

        const isWhite = hasWhiteBg(el);
        const style = window.getComputedStyle(el);
        const isCircle = style.borderRadius.includes('50%') || parseInt(style.borderRadius) >= 10;
        const hasSvg = !!el.querySelector('svg, path');

        let score = 0;
        if (isWhite) score += 400;
        if (isCircle) score += 60;
        if (hasSvg) score += 40;
        if (el.tagName === 'BUTTON' || el.getAttribute('role') === 'button') score += 30;
        score += (r.right / window.innerWidth) * 100;

        if (iRect && r.top < iRect.top + 40 && iRect.height > 100) score -= 300;

        if (score > 50) {
          candidates.push({ el, score, r });
        }
      }
    }

    if (candidates.length > 0) {
      candidates.sort((a, b) => (b.score - a.score) || (b.r.right - a.r.right));
      return candidates[0].el;
    }

    const toolbar = Array.from(document.querySelectorAll('button, [role="button"], svg')).filter(b => {
      if (b.closest('header, [role="banner"], [aria-label*="Google Account" i], [aria-label*="Account" i], .cdk-overlay-pane, #devkatha-ext-hud, #devkatha-log-drawer, #devkatha-story-modal')) {
        return false;
      }
      const r = b.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return false;
      if (r.bottom < window.innerHeight * 0.55 || r.left < window.innerWidth * 0.4 || r.top < 80) return false;
      if (iRect) {
        return r.left >= iRect.left + (iRect.width * 0.4) && r.top >= iRect.top - 20 && r.bottom <= iRect.bottom + 140;
      }
      return r.bottom > window.innerHeight * 0.6;
    });

    if (toolbar.length > 0) {
      toolbar.sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right);
      return toolbar[0].closest('button, [role="button"]') || toolbar[0].parentElement || toolbar[0];
    }

    return null;
  }

  function checkForErrorToast() {
    const alerts = document.querySelectorAll('[role="alert"], .error, .toast-error, [aria-live="assertive"]');
    for (const a of alerts) {
      const text = a.textContent.toLowerCase();
      if (text.includes('error') || text.includes('failed') || text.includes('try again') || text.includes('something went wrong')) {
        return a.textContent.trim();
      }
    }
    return null;
  }

  async function submitPrompt(text) {
    await dismissForeignOverlays();
    const input = await findOrOpenChatInput();
    if (!input) throw new Error("Chat input box not found. Please click into the 'What do you want to create?' box!");

    // Dismiss any residual attached image chip in the chat bar
    const closeBtns = Array.from(document.querySelectorAll('button, [role="button"], span, svg')).filter(el => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || r.width > 40 || r.height > 40) return false;
      if (r.bottom < window.innerHeight * 0.65 || r.left < window.innerWidth * 0.6) return false;
      const label = (el.getAttribute('aria-label') || '').toLowerCase();
      const text = (el.innerText || el.textContent || '').trim();
      return label.includes('remove') || label.includes('close') || label.includes('delete') || text === 'close' || text === '✕' || text === '×';
    });
    for (const btn of closeBtns) {
      try { btn.click(); await unthrottledSleep(150); } catch (e) {}
    }

    input.focus();
    input.click();
    await unthrottledSleep(200);

    // 1. Clear existing text
    document.execCommand('selectAll', false, null);
    document.execCommand('delete', false, null);

    // 2. Type text using native debugger input (or fallback)
    let typed = false;
    try {
      const res = await sendBackgroundMessage({ type: "NATIVE_INSERT_TEXT", text });
      typed = res && res.success;
    } catch (e) {}

    if (!typed || (input.value !== undefined && !input.value) || (input.isContentEditable && !input.innerText)) {
      if (input.tagName === 'TEXTAREA' || input.tagName === 'INPUT') {
        input.value = text;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      } else {
        input.innerText = text;
        input.textContent = text;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }

    await unthrottledSleep(500);

    // 3. Locate and click Send button
    const sendBtn = findSendButton(input);
    const btnEl = sendBtn ? (sendBtn.closest('button, [role="button"]') || sendBtn) : null;

    if (btnEl) {
      btnEl.style.outline = '4px solid #22C55E';
      btnEl.style.boxShadow = '0 0 20px #22C55E';
      setTimeout(() => {
        try {
          btnEl.style.outline = '';
          btnEl.style.boxShadow = '';
        } catch (e) {}
      }, 1500);

      const r = btnEl.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;

      console.log(`[DevKathaHQ Extension] Triggering native hardware click at (${Math.round(cx)}, ${Math.round(cy)}) on send button`);
      await sendBackgroundMessage({ type: "NATIVE_CLICK", x: cx, y: cy });
      await unthrottledSleep(400);
    }

    // Always dispatch native hardware Enter key as well
    console.log("[DevKathaHQ Extension] Dispatching native hardware <Enter> key...");
    await sendBackgroundMessage({ type: "NATIVE_ENTER" });

    await unthrottledSleep(1200);
  }

  // -------------------------------------------------------------
  // 2K UPSCALE & DOWNLOAD ENGINE
  // -------------------------------------------------------------
  function getAllMediaCards() {
    const found = new Set();
    
    // Find chat panel boundary on the right to exclude chat messages/thumbnails
    const chatInput = document.querySelector('textarea, [contenteditable="true"], input[placeholder*="create"], input[placeholder*="prompt"]');
    const chatBox = chatInput ? chatInput.closest('aside, section, div[style*="width"]') : null;
    const maxRight = chatBox && chatBox.getBoundingClientRect().left > 300 
      ? chatBox.getBoundingClientRect().left - 10 
      : window.innerWidth - 60;

    // Find all main gallery media elements (avoiding header at top < 65, left toolbar at x < 70, and chat at x > maxRight)
    const mediaElements = Array.from(document.querySelectorAll('img, canvas, video')).filter(el => {
      // NEVER include anything inside HUD, log drawer, modal, header, or Google account popup!
      if (el.closest('header, [role="banner"], [aria-label*="Google Account" i], [aria-label*="Account" i], .cdk-overlay-pane, #devkatha-ext-hud, #devkatha-log-drawer, #devkatha-story-modal')) {
        return false;
      }
      const r = el.getBoundingClientRect();
      return r.top >= 65 && r.width >= 120 && r.height >= 80 && r.left >= 70 && r.right <= maxRight && r.width < window.innerWidth * 0.65 && r.height < window.innerHeight * 0.85;
    });

    for (const el of mediaElements) {
      let p = el.parentElement;
      let card = el;
      
      // Traverse up to find the outermost container for this specific card
      while (p && p !== document.body) {
        // Never allow card container to climb into header or foreign overlays
        if (p.closest('header, [role="banner"], [aria-label*="Google Account" i], .cdk-overlay-pane')) break;

        const pr = p.getBoundingClientRect();
        
        // Stop before reaching multi-card grid containers or full window
        if (pr.width > window.innerWidth * 0.55 || pr.height > window.innerHeight * 0.75) {
          break;
        }
        
        if (pr.width >= 160 && pr.height >= 100) {
          card = p;
          // If p contains buttons/icons or role="article" or card class, this is the card container
          if (p.querySelector('button, [role="button"], mat-icon, svg') || p.classList.contains('card') || p.getAttribute('role') === 'article') {
            const parentPr = p.parentElement?.getBoundingClientRect();
            if (parentPr && Math.abs(parentPr.width - pr.width) < 15 && Math.abs(parentPr.height - pr.height) < 15 && parentPr.top >= 65) {
              card = p.parentElement;
            }
            break;
          }
        }
        p = p.parentElement;
      }
      
      // Ignore cards currently generating (e.g. showing "45%")
      if (card && !/\b\d{1,2}%\b/.test(card.innerText || '')) {
        found.add(card);
      }
    }

    // Deduplicate: keep only top-level card containers
    const list = Array.from(found).filter(c => {
      return !Array.from(found).some(other => other !== c && other.contains(c));
    });

    // Sort by visual position (row-by-row, top to bottom, left to right)
    list.sort((a, b) => {
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      if (Math.abs(ra.top - rb.top) > 40) return ra.top - rb.top;
      return ra.left - rb.left;
    });

    return list;
  }

  function findCardMoreButton(cardEl) {
    const cardRect = cardEl.getBoundingClientRect();
    const candidates = Array.from(cardEl.querySelectorAll('button, [role="button"], mat-icon, span, svg, div'));
    
    // 1. Text or aria-label match anywhere in card
    for (const el of candidates) {
      if (el.closest('header, [role="banner"], [aria-label*="Google Account" i], [aria-label*="Account" i], .cdk-overlay-pane, #devkatha-ext-hud, #devkatha-log-drawer, #devkatha-story-modal')) {
        continue;
      }
      const r = el.getBoundingClientRect();
      if (r.top < 65 || r.right > window.innerWidth - 65) continue;

      const label = (el.getAttribute('aria-label') || '').toLowerCase();
      const text = (el.innerText || el.textContent || '').trim().toLowerCase();
      if (label.includes('more') || label.includes('option') || label.includes('action') || text === 'more_vert' || text === 'more_horiz') {
        if (r.width > 0 && r.height > 0) return el;
      }
    }
    
    // 2. Buttons in the top-right quadrant of card (Heart, Reuse, 3-dots pill)
    const topButtons = candidates.filter(el => {
      if (el.closest('header, [role="banner"], [aria-label*="Google Account" i], [aria-label*="Account" i], .cdk-overlay-pane, #devkatha-ext-hud, #devkatha-log-drawer, #devkatha-story-modal')) {
        return false;
      }
      const r = el.getBoundingClientRect();
      if (r.top < 65 || r.right > window.innerWidth - 65) return false;
      if (r.width < 14 || r.width > 60 || r.height < 14 || r.height > 60) return false;
      const inTop = r.top >= cardRect.top - 15 && r.bottom <= cardRect.top + 70;
      const inRight = r.left >= cardRect.right - 120 && r.right <= cardRect.right + 15;
      return inTop && inRight;
    });
    
    if (topButtons.length > 0) {
      // Sort right-to-left: the 3-dots icon is the rightmost button in the pill!
      topButtons.sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right);
      return topButtons[0];
    }
    
    return null;
  }

  // -------------------------------------------------------------
  // ACCURATE CARD GENERATION COMPLETION DETECTOR
  // Guarantees:
  // 1. Card must not have any active spinner or loading progress indicator
  // 2. Card must contain an <img> that is newly generated (src not in beforeImgSrcs)
  // 3. Card must have the 3-dots action button visible (Flow only renders this when generation finishes)
  // 4. Returns ONLY the newly finished card; never returns an old card
  // -------------------------------------------------------------
  function findFinishedNewCard(beforeImgSrcs) {
    const cards = getAllMediaCards();
    if (cards.length === 0) return null;

    for (const card of cards) {
      // 1. Spinner / busy indicator check
      const isBusy = card.querySelector('mat-progress-spinner, mat-spinner, [role="progressbar"], .loading, .generating') ||
                     card.getAttribute('aria-busy') === 'true' ||
                     /\b(?:generating|creating)\b/i.test(card.innerText || '');
      if (isBusy) continue;

      // 2. Must contain an <img> that is newly generated
      const imgs = Array.from(card.querySelectorAll('img')).filter(img => {
        return img.src &&
               img.src.length > 10 &&
               !beforeImgSrcs.has(img.src) &&
               img.complete &&
               (img.naturalWidth > 120 || img.width > 120) &&
               (img.naturalHeight > 70 || img.height > 70);
      });

      if (imgs.length === 0) continue;

      // 3. Must have 3-dots action button attached (Google Flow only renders this when generation finishes)
      const moreBtn = findCardMoreButton(card);
      if (!moreBtn) continue;

      // All criteria satisfied: this is genuinely the finished new card!
      return card;
    }

    return null;
  }

  async function waitForElement(finder, timeoutMs = 2000, stepMs = 100) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const el = finder();
      if (el) return el;
      await unthrottledSleep(stepMs);
    }
    return null;
  }

  function findDownloadMenuItem() {
    const overlays = Array.from(document.querySelectorAll('.cdk-overlay-pane, [role="menu"], mat-menu-panel, .mat-mdc-menu-panel'));
    if (overlays.length === 0) return null;

    for (const root of overlays) {
      if (root.closest('#devkatha-ext-hud') || root.closest('#devkatha-log-drawer') || root.closest('#devkatha-story-modal')) continue;

      // IGNORE Google Account popup overlays completely!
      const rootText = (root.innerText || '').toLowerCase();
      if (rootText.includes('google flow credits') || rootText.includes('sign out of all accounts') || rootText.includes('manage subscription') || rootText.includes('switch account')) {
        continue;
      }

      const items = Array.from(root.querySelectorAll('[role="menuitem"], [role="option"], button, div, span, p'));
      for (const el of items) {
        if (el.closest('#devkatha-ext-hud') || el.closest('#devkatha-log-drawer') || el.closest('#devkatha-story-modal')) continue;

        const r = el.getBoundingClientRect();
        if (r.width < 30 || r.width > 450 || r.height < 15 || r.height > 90) continue;
        if (r.bottom < 50 || r.right < 50) continue;
        if (r.left < 150) continue; // Exclude left sidebar navigation!

        const text = (el.innerText || el.textContent || '').trim().toLowerCase();
        if (!text.includes('download')) continue;

        // Negative matches
        if (text.includes('prompt') || text.includes('favourite') || text.includes('animate') || 
            text.includes('copy') || text.includes('rename') || text.includes('share') || 
            text.includes('cover') || text.includes('bin') || text.includes('flag')) {
          continue;
        }
        if (text.includes('1k') || text.includes('2k') || text.includes('4k') || text.includes('upscaled') || text.includes('original')) {
          continue;
        }

        return el.closest('[role="menuitem"], button') || el;
      }
    }
    return null;
  }

  function find2KMenuItem() {
    // ONLY search within CDK overlay panes or menus, and NEVER match our own extension HUD!
    const overlays = Array.from(document.querySelectorAll('.cdk-overlay-pane, [role="menu"], mat-menu-panel, .mat-mdc-menu-panel'));
    if (overlays.length === 0) return null;

    for (const root of overlays) {
      if (root.closest('#devkatha-ext-hud') || root.closest('#devkatha-log-drawer') || root.closest('#devkatha-story-modal')) continue;

      // IGNORE Google Account popup overlays completely!
      const rootText = (root.innerText || '').toLowerCase();
      if (rootText.includes('google flow credits') || rootText.includes('sign out of all accounts') || rootText.includes('manage subscription') || rootText.includes('switch account')) {
        continue;
      }

      const items = Array.from(root.querySelectorAll('[role="menuitem"], [role="option"], button, div, span, p'));
      for (const el of items) {
        if (el.closest('#devkatha-ext-hud') || el.closest('#devkatha-log-drawer') || el.closest('#devkatha-story-modal')) continue;

        const r = el.getBoundingClientRect();
        if (r.width < 25 || r.width > 450 || r.height < 15 || r.height > 90) continue;
        if (r.bottom < 50 || r.right < 50) continue;
        if (r.left < 150) continue; // Exclude left sidebar navigation!

        const text = (el.innerText || el.textContent || '').trim().toLowerCase();

        // 2K Upscaled option match: must contain '2k', and must NOT contain '4k' or '1k'
        if (text.includes('2k') && !text.includes('4k') && !text.includes('1k')) {
          return el.closest('[role="menuitem"], button, [role="option"]') || el;
        }
      }
    }

    return null;
  }

  const completedDownloadKeys = new Set();
  let last2KClickTimestamp = 0;

  async function downloadCardIn2K(cardEl, cardName = 'card', uniqueKey = null) {
    if (uniqueKey && completedDownloadKeys.has(uniqueKey)) {
      log(`ℹ️ [2K] "${cardName}" (${uniqueKey}) was already upscaled and downloaded. Skipping duplicate.`, 'info');
      return true;
    }

    // Cooldown check: prevent triggering another download within 8 seconds
    const now = Date.now();
    if (now - last2KClickTimestamp < 8000) {
      log(`⏳ [2K] Cooldown active (${Math.round((8000 - (now - last2KClickTimestamp))/1000)}s). Skipping potential duplicate trigger for "${cardName}".`, 'warn');
      return true;
    }

    log(`🎯 [2K] Starting upscale & download for: "${cardName}"`, 'info');

    // CRITICAL: Temporarily hide log drawer so it NEVER obstructs cards, context menus, or CDP clicks
    const drawerWasOpen = isLogDrawerOpen;
    if (logDrawer) logDrawer.style.display = 'none';

    try {
      await dismissForeignOverlays();
      // Close any prior leftover menus
      await sendBackgroundMessage({ type: "NATIVE_ESCAPE" });
      await unthrottledSleep(100);

      // 1. Scroll card into center view
      cardEl.scrollIntoView({ behavior: 'auto', block: 'center', inline: 'nearest' });
      await unthrottledSleep(150);

      const cardRect = cardEl.getBoundingClientRect();
      const centerX = Math.round(cardRect.left + cardRect.width / 2);
      const centerY = Math.round(cardRect.top + cardRect.height / 2);
      log(`📍 [2K] Card rect: x=${Math.round(cardRect.left)}, y=${Math.round(cardRect.top)}, w=${Math.round(cardRect.width)}, h=${Math.round(cardRect.height)}`, 'info');

      // 2. Hover over center of card to trigger hover state
      await sendBackgroundMessage({ type: "NATIVE_MOVE", x: centerX, y: centerY });
      cardEl.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
      cardEl.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
      await unthrottledSleep(200);

      // 3. Move cursor to top-right where action pill is located
      const pillX = Math.round(cardRect.right - 22);
      const pillY = Math.round(cardRect.top + 24);
      await sendBackgroundMessage({ type: "NATIVE_MOVE", x: pillX, y: pillY });
      await unthrottledSleep(250);

      // 4. Locate 3-dots button inside card
      let moreBtn = findCardMoreButton(cardEl);
      if (!moreBtn && cardEl.parentElement) {
        const pr = cardEl.parentElement.getBoundingClientRect();
        // ONLY check parent if it is a specific card wrapper, never the entire grid container or body!
        if (pr.width < window.innerWidth * 0.6 && pr.height < window.innerHeight * 0.8 && pr.top >= 65) {
          moreBtn = findCardMoreButton(cardEl.parentElement);
        }
      }

      if (!moreBtn) {
        // Try hovering over card center to trigger action pill visibility
        await sendBackgroundMessage({ type: "NATIVE_MOVE", x: centerX, y: centerY });
        await unthrottledSleep(300);
        moreBtn = findCardMoreButton(cardEl);
      }

      if (!moreBtn) {
        log(`⚠️ [2K] Could not locate 3-dots action button inside card for "${cardName}". Aborting click to avoid misclicks.`, 'warn');
        return false;
      }

      const mr = moreBtn.getBoundingClientRect();
      let clickX = Math.round(mr.left + mr.width / 2);
      let clickY = Math.round(mr.top + mr.height / 2);

      // STRICT SAFETY CLAMP: Never allow clicks into top header or Google account profile
      if (clickY < 70 || clickX > window.innerWidth - 70) {
        log(`🛡️ [2K] Prevented accidental header click at (${clickX}, ${clickY})! Aborting click.`, 'warn');
        return false;
      }

      log(`🔘 [2K] 3-dots button: ${moreBtn.tagName} at (${clickX}, ${clickY})`, 'info');

      // 5. Click 3-dots button (Single Native Click only)
      await sendBackgroundMessage({ type: "NATIVE_CLICK", x: clickX, y: clickY });

      // Wait for "Download" menu item to appear
      log(`⏳ [2K] Waiting for card context menu...`, 'info');
      let downloadItem = await waitForElement(findDownloadMenuItem, 2500, 100);

      if (!downloadItem) {
        log(`⚠️ [2K] Menu did not open on first click. Retrying at (${clickX}, ${clickY})...`, 'warn');
        await sendBackgroundMessage({ type: "NATIVE_MOVE", x: clickX, y: clickY });
        await unthrottledSleep(150);
        await sendBackgroundMessage({ type: "NATIVE_CLICK", x: clickX, y: clickY });
        downloadItem = await waitForElement(findDownloadMenuItem, 2000, 100);
      }

      if (!downloadItem) {
        const openOverlays = Array.from(document.querySelectorAll('.cdk-overlay-pane, [role="menu"]'))
          .filter(el => !el.closest('#devkatha-ext-hud') && !el.closest('#devkatha-log-drawer'))
          .map(p => (p.innerText || '').trim().replace(/\s+/g, ' ')).filter(Boolean);
        log(`❌ [2K] Could not open card menu for "${cardName}"! Overlays seen: [${openOverlays.join(' | ')}]`, 'error');
        await sendBackgroundMessage({ type: "NATIVE_ESCAPE" });
        return false;
      }

      // 6. Open submenu on "Download >" with retry logic
      let upscale2kItem = null;

      for (let submenuAttempt = 0; submenuAttempt < 3 && !upscale2kItem; submenuAttempt++) {
        // Re-locate "Download" item on retries (menu may have been re-opened)
        if (submenuAttempt > 0) {
          log(`🔄 [2K] Retry ${submenuAttempt}/2: Re-opening 3-dots menu for "${cardName}"...`, 'info');
          await sendBackgroundMessage({ type: "NATIVE_ESCAPE" });
          await unthrottledSleep(400);
          await sendBackgroundMessage({ type: "NATIVE_CLICK", x: clickX, y: clickY });
          downloadItem = await waitForElement(findDownloadMenuItem, 2500, 100);
          if (!downloadItem) {
            log(`⚠️ [2K] Retry ${submenuAttempt}: Could not re-open card menu.`, 'warn');
            continue;
          }
        }

        const dRect = downloadItem.getBoundingClientRect();
        const dCenterX = Math.round(dRect.left + dRect.width / 2);
        const dCenterY = Math.round(dRect.top + dRect.height / 2);
        const chevronX = Math.round(dRect.right - 10);

        log(`📋 [2K] Card menu open! Found 'Download >' at (${dCenterX}, ${dCenterY}). Opening flyout submenu...`, 'info');

        // Strategy A: Hover from center to right edge to trigger Angular CDK submenu
        downloadItem.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true, cancelable: true }));
        downloadItem.dispatchEvent(new MouseEvent('mouseover', { bubbles: true, cancelable: true }));
        await sendBackgroundMessage({ type: "NATIVE_MOVE", x: dCenterX, y: dCenterY });
        await unthrottledSleep(400);

        // Slowly sweep to chevron area to trigger CDK's hasSubmenu hover detection
        await sendBackgroundMessage({ type: "NATIVE_MOVE", x: dCenterX + 20, y: dCenterY });
        await unthrottledSleep(150);
        await sendBackgroundMessage({ type: "NATIVE_MOVE", x: chevronX, y: dCenterY });
        await unthrottledSleep(500);

        // Check if submenu opened via hover
        upscale2kItem = await waitForElement(find2KMenuItem, 1500, 100);

        if (!upscale2kItem) {
          // Strategy B: Click the CENTER of "Download" item (not chevron edge which can miss)
          log(`🖱️ [2K] Hovering didn't open flyout. Clicking 'Download >' center at (${dCenterX}, ${dCenterY})...`, 'info');
          await sendBackgroundMessage({ type: "NATIVE_CLICK", x: dCenterX, y: dCenterY });
          upscale2kItem = await waitForElement(find2KMenuItem, 2500, 100);
        }

        if (!upscale2kItem) {
          // Strategy C: Click the chevron edge as last resort before retry
          log(`🖱️ [2K] Center click didn't work. Trying chevron at (${chevronX}, ${dCenterY})...`, 'info');
          // First check if menu is still open
          const menuStillOpen = findDownloadMenuItem();
          if (menuStillOpen) {
            await sendBackgroundMessage({ type: "NATIVE_CLICK", x: chevronX, y: dCenterY });
            upscale2kItem = await waitForElement(find2KMenuItem, 2500, 100);
          } else {
            log(`⚠️ [2K] Menu was dismissed by click. Will retry from 3-dots button...`, 'warn');
          }
        }
      }

      if (!upscale2kItem) {
        const visibleMenuItems = Array.from(document.querySelectorAll('.cdk-overlay-pane [role="menuitem"], .cdk-overlay-pane button, [role="menu"] [role="menuitem"]'))
          .filter(el => !el.closest('#devkatha-ext-hud') && !el.closest('#devkatha-log-drawer'))
          .map(el => (el.innerText || el.textContent || '').trim().replace(/\s+/g, ' ')).filter(Boolean);
        log(`❌ [2K] '2K Upscaled' submenu not found after 3 attempts! Visible menu items: [${visibleMenuItems.join(' | ')}]`, 'error');
        await sendBackgroundMessage({ type: "NATIVE_ESCAPE" });
        return false;
      }

      // 7. Click "2K Upscaled" (Single Native Click only - prevents duplicate downloads)
      const uRect = upscale2kItem.getBoundingClientRect();
      const uX = Math.round(uRect.left + uRect.width / 2);
      const uY = Math.round(uRect.top + uRect.height / 2);
      const targetText = (upscale2kItem.innerText || upscale2kItem.textContent || '').trim().replace(/\s+/g, ' ');

      log(`✨ [2K] Submenu detected! Target: "${targetText}" at (${uX}, ${uY})`, 'success');
      log(`⚡ [2K] Clicking "${targetText}" once... Waiting 15s for Flow upscale & download...`, 'success');

      // Register download BEFORE clicking to prevent ANY race or re-entry
      last2KClickTimestamp = Date.now();
      if (uniqueKey) completedDownloadKeys.add(uniqueKey);

      await sendBackgroundMessage({ type: "NATIVE_MOVE", x: uX, y: uY });
      await unthrottledSleep(150);
      // SINGLE NATIVE CLICK ONLY: Do not dispatch synthetic .click() to avoid double download
      await sendBackgroundMessage({ type: "NATIVE_CLICK", x: uX, y: uY });
      await unthrottledSleep(600);

      // Close any leftover open menus
      await sendBackgroundMessage({ type: "NATIVE_ESCAPE" });

      return true;
    } finally {
      // Restore log drawer so the user can see updated status
      if (logDrawer && drawerWasOpen) {
        logDrawer.style.display = 'flex';
        renderLogs();
      }
    }
  }

  // -------------------------------------------------------------
  // BATCH 2K DOWNLOAD ENGINE
  // -------------------------------------------------------------
  function resetBatchButtons() {
    if (dl5Btn) {
      dl5Btn.textContent = '📥 2K (5)';
      dl5Btn.style.background = '#9333EA';
    }
    if (dlAllBtn) {
      dlAllBtn.textContent = '📥 2K All';
      dlAllBtn.style.background = '#7C3AED';
    }
  }

  async function downloadCardsIn2KBatch(maxCount = null) {
    if (isBatchDownloading) {
      isBatchDownloading = false;
      updateHud("⏸️ 2K Batch Download Stopped", "#F59E0B");
      resetBatchButtons();
      return;
    }

    const allCards = getAllMediaCards();
    if (allCards.length === 0) {
      updateHud("⚠️ No completed cards found on canvas to download!", "#EF4444");
      setTimeout(() => {
        const initCharName = CHARACTERS[state.charIndex]?.name || 'भगवान शिव';
        updateHud(state.phase === 'chars' ? `Ready: Char ${state.charIndex + 1} (${initCharName})` : `Ready: Scene ${state.sceneIndex + 1}`);
      }, 4000);
      return;
    }

    const count = maxCount ? Math.min(maxCount, allCards.length) : allCards.length;
    const cards = allCards.slice(0, count);

    isBatchDownloading = true;
    if (maxCount === 5 && dl5Btn) {
      dl5Btn.textContent = '⏹️ Stop';
      dl5Btn.style.background = '#EF4444';
    } else if (dlAllBtn) {
      dlAllBtn.textContent = '⏹️ Stop';
      dlAllBtn.style.background = '#EF4444';
    }

    log(`📥 Starting batch 2K download of ${cards.length} cards on canvas...`, 'info');
    completedDownloadKeys.clear();
    last2KClickTimestamp = 0;
    toggleLogDrawer(true);
    await sendBackgroundMessage({ type: "ATTACH" });

    for (let i = 0; i < cards.length; i++) {
      if (!isBatchDownloading) {
        log("[2K Batch] Batch download stopped by user.", 'warn');
        break;
      }

      const card = cards[i];
      const label = `Card ${i + 1}/${cards.length}`;
      updateHud(`[2K ${i + 1}/${cards.length}] Upscaling & Downloading...`, "#38BDF8");
      document.title = `[2K ${i + 1}/${cards.length}] Downloading...`;
      log(`🔄 [2K ${i + 1}/${cards.length}] Processing ${label}...`, 'info');

      try {
        const ok = await downloadCardIn2K(card, label, `batch_card_${i}_${Date.now()}`);
        if (ok) {
          updateHud(`[2K ${i + 1}/${cards.length}] 2K Upscaling & Downloading (waiting 15s)...`, "#10B981");
          log(`⏳ [2K ${i + 1}/${cards.length}] Waiting 15s for Flow upscale & Chrome download...`, 'info');
          await unthrottledSleep(15000);
        } else {
          updateHud(`[2K ${i + 1}/${cards.length}] Menu not found, skipping...`, "#F59E0B");
          log(`⚠️ [2K ${i + 1}/${cards.length}] 2K option not triggered for ${label}`, 'warn');
          await unthrottledSleep(2000);
        }
      } catch (err) {
        log(`❌ [2K ${i + 1}/${cards.length}] Error on ${label}: ${err.message}`, 'error');
        await unthrottledSleep(2000);
      }
    }

    isBatchDownloading = false;
    resetBatchButtons();
    updateHud(`🎉 Completed 2K download of ${cards.length} images!`, "#10B981");
    log(`🎉 Completed batch 2K download sequence for ${cards.length} cards!`, 'success');
    document.title = "🎉 2K Downloads Complete - DevKathaHQ";
  }

  async function downloadLatestCardIn2K() {
    await dismissForeignOverlays();
    const cards = getAllMediaCards();
    if (cards.length === 0) {
      updateHud("⚠️ No completed cards found on canvas!", "#EF4444");
      return;
    }

    await sendBackgroundMessage({ type: "ATTACH" });
    updateHud("Upscaling Latest Card in 2K...", "#38BDF8");
    // In Google Flow gallery, the latest card is always prepended to index 0!
    const latestCard = cards[0];
    const ok = await downloadCardIn2K(latestCard, "Latest Card", `latest_${Date.now()}`);
    if (ok) {
      updateHud("✨ 2K Download Initiated for Latest Card!", "#10B981");
    } else {
      updateHud("⚠️ Could not trigger 2K download", "#EF4444");
    }
  }

  // -------------------------------------------------------------
  // SEQUENTIAL EXECUTION LOOP (RUNS INDEFINITELY IN BACKGROUND)
  // -------------------------------------------------------------
  async function runLoop() {
    while (state.running) {
      await dismissForeignOverlays();

      if (state.paused) {
        updateHud("Paused", "#F59E0B");
        document.title = "⏸️ Paused - DevKathaHQ Auto-Pilot";
        await unthrottledSleep(1000);
        continue;
      }

      // PHASE 1: CHARACTERS (12 Cards)
      if (state.phase === 'chars') {
        if (state.charIndex >= CHARACTERS.length) {
          state.phase = 'scenes';
          state.currentRetry = 0;
          saveState();
          continue;
        }

        const charItem = CHARACTERS[state.charIndex];
        const progressStr = `[Characters ${state.charIndex + 1}/${CHARACTERS.length}] ${charItem.name}`;
        updateHud(`${progressStr} - Generating (Attempt ${state.currentRetry + 1}/${MAX_RETRIES})...`, "#60A5FA");
        document.title = `⏳ ${charItem.name} - DevKathaHQ`;
        console.log(`%c🔱 ${progressStr} (Attempt ${state.currentRetry + 1}/${MAX_RETRIES})`, "color: #3B82F6; font-weight: bold;");

        const prompt = charItem.prompt;
        let success = false;

        // Snapshot current canvas state before submission
        completedDownloadKeys.delete(`char_${state.charIndex}`);
        const beforeCards = new Set(getAllMediaCards());
        const beforeCardsCount = beforeCards.size;
        const beforeImgSrcs = new Set(Array.from(document.querySelectorAll('img')).map(i => i.src).filter(src => src && src.length > 5));

        try {
          log(`🚀 Submitting ${progressStr}...`, 'info');
          await submitPrompt(prompt);

          // Verify submission without false-positive aborts
          await unthrottledSleep(1500);
          const inputEl = await findOrOpenChatInput();
          const rem = inputEl ? ((inputEl.value !== undefined ? inputEl.value : inputEl.innerText) || '').trim() : '';

          if (rem.length > 50) {
            log(`🔄 Text still in box for "${charItem.name}", sending Enter key retry...`, 'warn');
            await sendBackgroundMessage({ type: "NATIVE_ENTER" });
            await unthrottledSleep(1500);
          }

          log(`✨ Successfully submitted ${progressStr}! Waiting for card to generate on canvas...`, 'info');

          // Countdown wait with accurate live completion detection (up to 120s)
          const MAX_GEN_WAIT_SEC = 120;
          const MIN_GEN_WAIT_SEC = 15; // Imagen 3 takes 25-45s: NEVER check before 15s!
          let newCardFound = null;

          for (let sec = MAX_GEN_WAIT_SEC; sec > 0; sec--) {
            if (!state.running || state.paused) break;
            const elapsed = MAX_GEN_WAIT_SEC - sec;
            updateHud(`${progressStr} - Generating (${sec}s)...`, "#93C5FD");
            document.title = `[${sec}s] ${charItem.name} - DevKathaHQ`;
            await unthrottledSleep(1000);

            const errMsg = checkForErrorToast();
            if (errMsg) throw new Error(errMsg);

            // ONLY check for completion after at least MIN_GEN_WAIT_SEC (15s)
            if (elapsed >= MIN_GEN_WAIT_SEC) {
              const finishedCard = findFinishedNewCard(beforeImgSrcs);
              if (finishedCard) {
                newCardFound = finishedCard;
                log(`✨ [${charItem.name}] Card finished generating on canvas in ${elapsed}s!`, 'success');
                await unthrottledSleep(2500); // Allow render & 3-dots button to fully settle
                break;
              }
            }
          }

          // STRICT GUARD: Never download an old card if generation failed/timed out!
          if (!newCardFound) {
            throw new Error(`Generation timed out: No new card appeared on canvas for "${charItem.name}" after ${MAX_GEN_WAIT_SEC}s!`);
          }

          // AUTOMATICALLY UPSCALE TO 2K AND DOWNLOAD AS SOON AS GENERATION FINISHES!
          if (state.autoDownload2k && state.running && !state.paused) {
            updateHud(`⚡ [${charItem.name}] Generation complete! Initiating 2K Upscale & Download...`, "#A78BFA");
            document.title = `⚡ 2K: ${charItem.name}`;
            await unthrottledSleep(1500);

            try {
              log(`[DevKathaHQ 2K] Auto-upscaling newly generated card for "${charItem.name}"...`, 'info');
              const ok = await downloadCardIn2K(newCardFound, charItem.name, `char_${state.charIndex}`);
              if (ok) {
                updateHud(`📥 [${charItem.name}] 2K Upscaling & Downloading (waiting 15s)...`, "#10B981");
                log(`⏳ [${charItem.name}] 2K Upscaling initiated! Waiting 15s for Flow upscale & download...`, 'info');
                await unthrottledSleep(15000); // Wait 15s for Flow upscale & download to complete
              } else {
                log(`⚠️ [${charItem.name}] 2K menu not triggered. Continuing without retry.`, 'warn');
                updateHud(`⚠️ [${charItem.name}] 2K menu not opened. Continuing...`, "#EF4444");
                await unthrottledSleep(2000);
              }
            } catch (dlErr) {
              log(`❌ [DevKathaHQ 2K] Auto-download error on "${charItem.name}": ${dlErr.message}`, 'error');
            }
          }

          success = true;
        } catch (err) {
          log(`❌ Error on "${charItem.name}": ${err.message}`, 'error');
          state.currentRetry++;
          if (state.currentRetry >= MAX_RETRIES) {
            log(`⚠️ Max retries reached for "${charItem.name}". Skipping to next character.`, 'warn');
            state.charIndex++;
            state.currentRetry = 0;
          } else {
            updateHud(`Retrying ${charItem.name} in 6s...`, "#EF4444");
            document.title = `⚠️ Retrying ${charItem.name}...`;
            await unthrottledSleep(6000);
          }
          saveState();
          continue;
        }

        if (success) {
          state.charIndex++;
          state.currentRetry = 0;
          saveState();

          if (runLimitRemaining !== null) {
            runLimitRemaining--;
            log(`[DevKathaHQ] 5-image test run: ${runLimitRemaining} remaining`, 'info');
            if (runLimitRemaining <= 0) {
              state.running = false;
              state.paused = false;
              isLoopActive = false;
              runLimitRemaining = null;
              toggleBtn.textContent = 'Start';
              toggleBtn.style.background = '#2563EB';
              if (run5Btn) {
                run5Btn.textContent = '▶️ Run 5';
                run5Btn.style.background = '#D97706';
              }
              updateHud("🎉 Completed 5 images test run! (Auto-paused)", "#10B981");
              document.title = "🎉 5 Images Complete - DevKathaHQ";
              saveState();
              break;
            }
          }
        }
        continue;
      }

      // PHASE 2: SCENES (112 Scenes)
      if (state.phase === 'scenes') {
        if (state.sceneIndex >= SCENES.length) {
          state.phase = 'done';
          state.running = false;
          updateHud(`🎉 Completed All ${SCENES.length} Scenes!`, "#10B981");
          document.title = `🎉 Completed All ${SCENES.length} Scenes - DevKathaHQ`;
          log(`🎉 [DevKathaHQ] All ${SCENES.length} scenes generated successfully!`, 'success');
          saveState();
          break;
        }

        const sceneItem = SCENES[state.sceneIndex];
        const progressStr = `[Scene ${sceneItem.scene}/${SCENES.length}]`;
        updateHud(`${progressStr} - Generating (Attempt ${state.currentRetry + 1}/${MAX_RETRIES})...`, "#38BDF8");
        document.title = `⏳ Scene ${sceneItem.scene}/${SCENES.length} - DevKathaHQ`;
        console.log(`%c🎬 ${progressStr} Generating (Attempt ${state.currentRetry + 1}/${MAX_RETRIES})`, "color: #0284C7; font-weight: bold;");

        const prompt = sceneItem.prompt;
        let success = false;

        // Snapshot current canvas state before submission
        completedDownloadKeys.delete(`scene_${sceneItem.scene}`);
        const beforeImgSrcs = new Set(Array.from(document.querySelectorAll('img')).map(i => i.src).filter(src => src && src.length > 5));

        try {
          log(`🚀 Submitting Scene ${sceneItem.scene}...`, 'info');
          await submitPrompt(prompt);

          await unthrottledSleep(1500);
          const inputEl = await findOrOpenChatInput();
          const rem = inputEl ? ((inputEl.value !== undefined ? inputEl.value : inputEl.innerText) || '').trim() : '';

          if (rem.length > 50) {
            log(`🔄 Text still in box for Scene ${sceneItem.scene}, sending Enter key retry...`, 'warn');
            await sendBackgroundMessage({ type: "NATIVE_ENTER" });
            await unthrottledSleep(1500);
          }

          log(`✨ Successfully submitted Scene ${sceneItem.scene}! Waiting for generation...`, 'info');

          // Countdown wait with accurate live completion detection (up to 120s)
          const MAX_GEN_WAIT_SEC = 120;
          const MIN_GEN_WAIT_SEC = 15; // Imagen 3 takes 25-45s: NEVER check before 15s!
          let newCardFound = null;

          for (let sec = MAX_GEN_WAIT_SEC; sec > 0; sec--) {
            if (!state.running || state.paused) break;
            const elapsed = MAX_GEN_WAIT_SEC - sec;
            updateHud(`${progressStr} - Generating (${sec}s)...`, "#BAE6FD");
            document.title = `[${sec}s] Scene ${sceneItem.scene}/${SCENES.length} - DevKathaHQ`;
            await unthrottledSleep(1000);

            const errMsg = checkForErrorToast();
            if (errMsg) throw new Error(errMsg);

            // ONLY check for completion after at least MIN_GEN_WAIT_SEC (15s)
            if (elapsed >= MIN_GEN_WAIT_SEC) {
              const finishedCard = findFinishedNewCard(beforeImgSrcs);
              if (finishedCard) {
                newCardFound = finishedCard;
                log(`✨ Scene ${sceneItem.scene} finished generating on canvas in ${elapsed}s!`, 'success');
                await unthrottledSleep(2500); // Allow render & 3-dots button to fully settle
                break;
              }
            }
          }

          // STRICT GUARD: Never download an old card if generation failed/timed out!
          if (!newCardFound) {
            throw new Error(`Generation timed out: No new card appeared on canvas for Scene ${sceneItem.scene} after ${MAX_GEN_WAIT_SEC}s!`);
          }

          // AUTOMATICALLY UPSCALE TO 2K AND DOWNLOAD AS SOON AS GENERATION FINISHES!
          if (state.autoDownload2k && state.running && !state.paused) {
            updateHud(`⚡ Scene ${sceneItem.scene} Generated! Initiating 2K Upscale & Download...`, "#A78BFA");
            document.title = `⚡ 2K: Scene ${sceneItem.scene}`;
            log(`⚡ Scene ${sceneItem.scene} Generated! Initiating 2K Upscale & Download...`, 'info');
            await unthrottledSleep(1500);

            try {
              log(`[DevKathaHQ 2K] Auto-upscaling newly generated card for Scene ${sceneItem.scene}...`, 'info');
              const ok = await downloadCardIn2K(newCardFound, `Scene ${sceneItem.scene}`, `scene_${sceneItem.scene}`);
              if (ok) {
                updateHud(`📥 Scene ${sceneItem.scene} - 2K Upscaling & Downloading (waiting 15s)...`, "#10B981");
                log(`⏳ [Scene ${sceneItem.scene}] 2K Upscaling initiated! Waiting 15s for Flow upscale & download...`, 'info');
                await unthrottledSleep(15000); // Wait 15s for Flow upscale & download to complete
              } else {
                log(`⚠️ [Scene ${sceneItem.scene}] 2K menu not triggered. Continuing without retry to prevent duplicate downloads.`, 'warn');
                updateHud(`⚠️ Scene ${sceneItem.scene} 2K menu not opened. Continuing...`, "#EF4444");
                await unthrottledSleep(2000);
              }
            } catch (dlErr) {
              log(`❌ Auto-download error on Scene ${sceneItem.scene}: ${dlErr.message}`, 'error');
            }
          }

          success = true;
        } catch (err) {
          log(`❌ Error on Scene ${sceneItem.scene}: ${err.message}`, 'error');
          state.currentRetry++;
          if (state.currentRetry >= MAX_RETRIES) {
            log(`⚠️ Max retries reached for Scene ${sceneItem.scene}. Skipping.`, 'warn');
            state.sceneIndex++;
            state.currentRetry = 0;
          } else {
            updateHud(`Error on Scene ${sceneItem.scene}: Retrying in 6s...`, "#EF4444");
            document.title = `⚠️ Retrying Scene ${sceneItem.scene}...`;
            await unthrottledSleep(6000);
          }
          saveState();
          continue;
        }

        if (success) {
          state.sceneIndex++;
          state.currentRetry = 0;
          saveState();

          if (runLimitRemaining !== null) {
            runLimitRemaining--;
            console.log(`[DevKathaHQ] 5-image test: ${runLimitRemaining} remaining`);
            if (runLimitRemaining <= 0) {
              state.running = false;
              state.paused = false;
              isLoopActive = false;
              runLimitRemaining = null;
              toggleBtn.textContent = 'Start';
              toggleBtn.style.background = '#2563EB';
              if (run5Btn) {
                run5Btn.textContent = '▶️ Run 5';
                run5Btn.style.background = '#D97706';
              }
              updateHud("🎉 Completed 5 images test run! (Auto-paused)", "#10B981");
              document.title = "🎉 5 Images Complete - DevKathaHQ";
              saveState();
              break;
            }
          }
        }
      }
    }
  }
})();
