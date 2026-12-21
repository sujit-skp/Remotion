// ============================================================================
// DevKathaHQ Flow Auto-Pilot - Content Script
// Runs automatically on flow.google.com across all project layouts
// Bypasses page CSP and uses background timers for unthrottled execution
// Features:
// 1. Sequential Generation (12 Character Cards, 112 Scenes) with 3 retries
// 2. 100% Native Trusted Hardware Clicks & Keystrokes via Chrome DevTools Protocol
// 3. Automated 2K Image Download (Card Menu -> Download -> "2K Original size"; older UI: "2K Upscaled")
// 4. Batch 2K Downloader for all existing cards on canvas
// 5. Automatic Download Routing to Downloads/DevKathaHQ/ without prompts
// 6. Scene animation: a scene with a "Video:" prompt gets a second step after its image:
//    image card -> right-click -> "Add to prompt", send the Video: prompt (Veo 3.1 Lite, 8 s),
//    wait for the video card, then right-click -> Download -> "1080p Upscaled" (verified).
//    Downloads are named Downloads/DevKathaHQ/<story>/scene007__… / scene007-video__…
// ============================================================================

(function() {
  let storyTitle = window.DEVKATHA_STORY_TITLE || "(no story loaded: run tools/flow-load.mjs)";
  let CHARACTERS = window.DEVKATHA_CHARS || [];
  let SCENES = window.DEVKATHA_SCENES || [];
  const MAX_RETRIES = 3;
  const WAIT_SEC = 70;

  // How the video step hands the scene's image to Flow before the Video: prompt is sent.
  // 'add to prompt' = right-click the image card -> "Add to prompt" (the agent animates exactly that image).
  // 'animate'       = right-click -> "Animate" (Flow's own image-to-video entry), if Add to prompt doesn't work.
  // 'none'          = text only (the prompt says "the image you just created").
  const VIDEO_ATTACH = 'add to prompt';
  const VIDEO_MIN_WAIT_SEC = 30;   // Veo never finishes faster than this
  const VIDEO_MAX_WAIT_SEC = 600;  // after this, stop for the user (no blind re-submit: each video costs credits)

  let state = {
    running: false,
    paused: false,
    phase: 'scenes',
    charIndex: 12,
    sceneIndex: 17,
    sceneStep: 'image',   // 'image' | 'video' (the video step of the current scene)
    animImgSrc: null,     // src of the current scene's image card, to find it again for the video step
    currentRetry: 0,
    autoDownload2k: true,
    autoAnimate: true     // run the video step for scenes that have a Video: prompt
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

        // If story_data.js defines a story and it differs from cached storage (other title, or the same title
        // re-synced with different prompts), adopt story_data.js and start it from the beginning
        const storyChanged = !!window.DEVKATHA_STORY_TITLE && (!res.devkatha_active_story ||
          res.devkatha_active_story.title !== window.DEVKATHA_STORY_TITLE ||
          JSON.stringify(res.devkatha_active_story.scenes || []) !== JSON.stringify(window.DEVKATHA_SCENES || []) ||
          JSON.stringify(res.devkatha_active_story.characters || []) !== JSON.stringify(window.DEVKATHA_CHARS || []));
        const defaultStart = (typeof window.DEVKATHA_START_SCENE === 'number' && window.DEVKATHA_START_SCENE >= 1) ? Math.min(window.DEVKATHA_START_SCENE - 1, Math.max(0, (window.DEVKATHA_SCENES?.length || 1) - 1)) : 0;
        if (storyChanged) {
          storyTitle = window.DEVKATHA_STORY_TITLE;
          CHARACTERS = window.DEVKATHA_CHARS || [];
          SCENES = window.DEVKATHA_SCENES || [];
          state.charIndex = 0;
          state.sceneIndex = defaultStart;
          state.sceneStep = 'image';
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

        if (res.devkatha_flow_state && !storyChanged) {
          state = Object.assign(state, res.devkatha_flow_state);
          console.log(`[DevKathaHQ Extension] Active Story: "${storyTitle}", Phase ${state.phase}, Char ${state.charIndex}, Scene ${state.sceneIndex}`);
        }

        if (typeof window.DEVKATHA_START_SCENE === 'number' && window.DEVKATHA_START_SCENE >= 1) {
          const reqIndex = Math.min(window.DEVKATHA_START_SCENE - 1, Math.max(0, SCENES.length - 1));
          if (state.sceneIndex < reqIndex) {
            state.sceneIndex = reqIndex;
            state.sceneStep = 'image';
            saveState();
          }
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
          state.sceneStep = 'image';
          state.phase = CHARACTERS.length > 0 ? 'chars' : 'scenes';
          state.currentRetry = 0;
          saveState();
        }

        if (state.autoDownload2k === undefined) {
          state.autoDownload2k = true;
        }
        if (state.autoAnimate === undefined) state.autoAnimate = true;
        if (state.sceneStep !== 'video') state.sceneStep = 'image';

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
          sceneStep: state.sceneStep,
          animImgSrc: state.animImgSrc,
          autoDownload2k: state.autoDownload2k,
          autoAnimate: state.autoAnimate
        }
      });
    } catch (e) {}
  }

  // -------------------------------------------------------------
  // VISUAL FLOATING HUD & LIVE ACTION LOGGER (ON-DISPLAY)
  // -------------------------------------------------------------
  let hud, titleDiv, statusDiv, toggleBtn, run5Btn, jumpBtn, auto2kBtn, animBtn, dl5Btn, dlAllBtn, storyBtn, resetBtn, logBtn;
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
        <span style="font-size: 10px; color: #94A3B8; font-weight: normal; margin-left: 6px;">(Auto-logging to DevKathaHQ/logs/extension_live.log, fresh each Start)</span>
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

  // Chrome hides/occludes the tab when another window (VS Code) covers it or it's not the active tab.
  // Logged so a failure can be matched to it; start Chrome with tools/start-flow-chrome.cmd to prevent it.
  document.addEventListener('visibilitychange', () => {
    if (isLoopActive) {
      log(document.hidden
        ? '👁️ Flow tab became hidden (covered/minimised/other tab). Keep-awake is on; if steps stall, use start-flow-chrome.cmd.'
        : '👁️ Flow tab visible again.', document.hidden ? 'warn' : 'info');
    }
  });

  window.addEventListener('unhandledrejection', (e) => {
    const reason = e.reason?.message || e.reason || 'Unknown error';
    if (typeof reason === 'string' && reason.includes('Extension context invalidated')) return;
    log(`💥 Unhandled Promise: ${reason}`, 'error');
  });

  // Download events from the background worker, used to VERIFY each 2K download really landed on disk
  const downloadEvents = []; // { type: 'created' | 'complete' | 'failed', filename, t }

  async function waitForDownloadComplete(sinceTs, timeoutMs = 60000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const ev = downloadEvents.find(e => e.t >= sinceTs && (e.type === 'complete' || e.type === 'failed'));
      if (ev) return ev;
      await unthrottledSleep(500);
    }
    return null;
  }

  // Listen for download notifications from background service worker
  try {
    if (isExtensionValid()) {
      chrome.runtime.onMessage.addListener((msg) => {
        if (msg.type === "DOWNLOAD_CREATED" || msg.type === "DOWNLOAD_COMPLETE" || msg.type === "DOWNLOAD_FAILED") {
          const type = msg.type === "DOWNLOAD_CREATED" ? 'created' : msg.type === "DOWNLOAD_COMPLETE" ? 'complete' : 'failed';
          downloadEvents.push({ type, filename: msg.filename || '', t: Date.now() });
          if (downloadEvents.length > 50) downloadEvents.shift();
        }
        if (msg.type === "DOWNLOAD_FAILED") {
          log(`❌ [Chrome Download Interrupted] ${msg.filename || ''} (${msg.reason || 'unknown'})`, 'error');
        } else if (msg.type === "DOWNLOAD_CREATED") {
          log(`📥 [Chrome Download Started] File: ${msg.item?.filename || msg.item?.url || 'Flow image'}`, 'success');
          updateHud(`📥 Download Started: ${msg.item?.filename || 'Image'}`, '#10B981');
        } else if (msg.type === "DOWNLOAD_COMPLETE") {
          const fn = msg.filename ? ` "${msg.filename}"` : ` (ID: ${msg.id})`;
          log(`✨ [Chrome Download Complete]${fn} saved in your Downloads folder`, 'success');
          updateHud(`✨ Saved: ${msg.filename || 'in Downloads!'}`, '#10B981');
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
    statusDiv.style.cssText = 'color: #E2E8F0; font-weight: 500; min-width: 170px; max-width: 280px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer;';
    statusDiv.title = 'Click to jump directly to any scene';
    const initCharName = CHARACTERS[state.charIndex]?.name || (CHARACTERS[0]?.name || '');
    const curSceneNum = SCENES[state.sceneIndex]?.scene || (state.sceneIndex + 1);
    statusDiv.textContent = state.phase === 'chars' ? `Ready: Char ${state.charIndex + 1} (${initCharName})` : `Ready: Scene ${curSceneNum}${state.sceneStep === 'video' ? ' video' : ''}`;
    statusDiv.onclick = () => {
      if (jumpBtn) jumpBtn.click();
    };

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

    // 3. Jump to Scene Button
    jumpBtn = document.createElement('button');
    jumpBtn.id = 'devkatha-ext-jump';
    jumpBtn.style.cssText = 'background: #0D9488; border: none; color: white; padding: 4px 9px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
    jumpBtn.textContent = '🎯 Jump';
    jumpBtn.title = "Jump directly to any Scene number (e.g. Scene 15)";

    // 4. Auto 2K Download Toggle Button
    auto2kBtn = document.createElement('button');
    auto2kBtn.id = 'devkatha-ext-auto2k';
    auto2kBtn.title = "Automatically upscale each image to 2K and download after generation";
    updateAuto2kBtnStyle();

    // 4b. Scene animation toggle (Video: prompts -> Veo 8 s video -> 1080p download)
    animBtn = document.createElement('button');
    animBtn.id = 'devkatha-ext-anim';
    animBtn.title = "After the image of a scene that has a Video: prompt, animate it (Veo 3.1 Lite, 8 s) and download the video in 1080p";
    updateAnimBtnStyle();

    // 5. Download 5 Cards in 2K
    dl5Btn = document.createElement('button');
    dl5Btn.id = 'devkatha-ext-dl5';
    dl5Btn.style.cssText = 'background: #9333EA; border: none; color: white; padding: 4px 9px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
    dl5Btn.textContent = '📥 2K (5)';
    dl5Btn.title = "Download the first 5 completed cards on canvas in 2K";

    // 6. Batch 2K Download Button (All cards on canvas)
    dlAllBtn = document.createElement('button');
    dlAllBtn.id = 'devkatha-ext-dlall';
    dlAllBtn.style.cssText = 'background: #7C3AED; border: none; color: white; padding: 4px 9px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
    dlAllBtn.textContent = '📥 2K All';
    dlAllBtn.title = "Download all completed cards on the canvas in 2K one by one";

    // 7. Universal Story Switcher Button
    storyBtn = document.createElement('button');
    storyBtn.id = 'devkatha-ext-story';
    storyBtn.style.cssText = 'background: #0284C7; border: none; color: white; padding: 4px 9px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
    storyBtn.textContent = '📁 Story';
    storyBtn.title = "Load ANY story prompts.txt file or paste prompt text directly";

    // 8. Live Action Log Drawer Button
    logBtn = document.createElement('button');
    logBtn.id = 'devkatha-ext-logbtn';
    logBtn.style.cssText = 'background: #047857; border: none; color: white; padding: 4px 8px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
    logBtn.textContent = '📋 Logs';
    logBtn.title = "Toggle live on-screen execution logs";

    // 9. Reset Button
    resetBtn = document.createElement('button');
    resetBtn.id = 'devkatha-ext-reset';
    resetBtn.style.cssText = 'background: #334155; border: none; color: #94A3B8; padding: 4px 7px; border-radius: 12px; cursor: pointer; font-size: 10px; white-space: nowrap;';
    resetBtn.textContent = 'Reset';
    resetBtn.title = `Reset progress back to beginning of ${storyTitle}`;

    btnGroup.appendChild(toggleBtn);
    btnGroup.appendChild(run5Btn);
    btnGroup.appendChild(jumpBtn);
    btnGroup.appendChild(auto2kBtn);
    btnGroup.appendChild(animBtn);
    const dlLatestBtn = document.createElement('button');
    dlLatestBtn.id = 'devkatha-ext-dllatest';
    dlLatestBtn.style.cssText = 'background: #A21CAF; border: none; color: white; padding: 4px 9px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;';
    dlLatestBtn.textContent = '⬇ Latest';
    dlLatestBtn.title = "Upscale + download the newest card (top-left), verified: 2K for an image, 1080p for a video";
    dlLatestBtn.onclick = () => {
      if (isLoopActive) { updateHud("Pause the auto-pilot first", "#F59E0B"); return; }
      downloadLatestCardIn2K().catch(e => log(`❌ [2K Latest] ${e.message}`, 'error'));
    };
    btnGroup.appendChild(dlLatestBtn);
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

    jumpBtn.onclick = () => {
      const defaultVal = state.phase === 'chars' ? (state.charIndex + 1) : (state.sceneIndex + 1);
      const input = prompt(`Jump directly to Scene Number (1 to ${SCENES.length}).\nAdd "v" (e.g. 12v) to start at that scene's VIDEO step: it animates the newest image card on the canvas.`, defaultVal >= 1 ? defaultVal : 15);
      if (!input) return;
      const num = parseInt(input.trim(), 10);
      const toVideo = /v\s*$/i.test(input.trim());
      if (isNaN(num) || num < 1 || num > SCENES.length) {
        alert(`Invalid scene number! Please enter a number between 1 and ${SCENES.length}.`);
        return;
      }
      if (toVideo && !SCENES[num - 1].video) {
        alert(`Scene ${num} has no Video: prompt (it stays a still image).`);
        return;
      }
      state.phase = 'scenes';
      state.sceneIndex = num - 1;
      state.sceneStep = toVideo ? 'video' : 'image';
      state.animImgSrc = null;
      animSourceCard = null;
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
      saveState();
      updateHud(`Ready: Scene ${num}${toVideo ? ' video' : ''} (Jumped)`, '#10B981');
      log(`🎯 Jumped directly to Scene ${num}${toVideo ? ' (video step)' : ''} of ${SCENES.length}`, 'success');
    };

    animBtn.onclick = () => {
      state.autoAnimate = !state.autoAnimate;
      updateAnimBtnStyle();
      saveState();
      const n = SCENES.filter(s => s.video).length;
      updateHud(`Scene animation: ${state.autoAnimate ? `ON (${n}/${SCENES.length} scenes get an 8 s Veo video)` : 'OFF (stills only)'}`, state.autoAnimate ? '#10B981' : '#94A3B8');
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
      const defaultStart = (typeof window.DEVKATHA_START_SCENE === 'number' && window.DEVKATHA_START_SCENE >= 1) ? Math.min(window.DEVKATHA_START_SCENE - 1, Math.max(0, SCENES.length - 1)) : 0;
      state.sceneIndex = defaultStart;
      state.sceneStep = 'image';
      state.animImgSrc = null;
      animSourceCard = null;
      pendingDownload = null;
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
      const firstTarget = state.phase === 'chars' ? `Char 1 (${CHARACTERS[0]?.name || ''})` : `Scene ${state.sceneIndex + 1}`;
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

  function updateAnimBtnStyle() {
    if (!animBtn) return;
    const on = state.autoAnimate;
    animBtn.style.cssText = `background: ${on ? '#DB2777' : '#475569'}; border: none; color: ${on ? 'white' : '#CBD5E1'}; padding: 4px 9px; border-radius: 12px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap; transition: all 0.2s;`;
    animBtn.textContent = `🎬 Anim: ${on ? 'ON' : 'OFF'}`;
  }

  function startAutoPilot(limit = null) {
    if (isLoopActive) return;

    // If story was already finished or out of bounds, automatically restart from Scene 1
    if (state.phase === 'done' || (state.phase === 'scenes' && state.sceneIndex >= SCENES.length)) {
      console.log(`[DevKathaHQ Extension] Previous run was completed. Restarting from Scene 1 of "${storyTitle}"...`);
      state.charIndex = 0;
      state.sceneIndex = 0;
      state.sceneStep = 'image';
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

    // Each Start / Run 5 begins a fresh log file (the server keeps the previous run as extension_live.prev.log)
    sendBackgroundMessage({ type: "LOG_RESET", story: storyTitle });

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
    const curSceneNum = SCENES[state.sceneIndex]?.scene || (state.sceneIndex + 1);
    updateHud(state.phase === 'chars' ? `Ready: Char ${state.charIndex + 1} (${initCharName})` : `Ready: Scene ${curSceneNum}${state.sceneStep === 'video' ? ' video' : ''}`);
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
      // An optional "Video:" line after the image prompt = this scene is animated (Veo, 8 s)
      const [imgPart, ...vidParts] = sm[2].split(/\r?\n\s*Video:\s*/i);
      const prompt = imgPart.replace(/\s+/g, ' ').trim();
      const video = vidParts.join(' ').replace(/\s+/g, ' ').trim();
      if (num && prompt && prompt.length > 10) {
        scenes.push(video.length > 10 ? { scene: num, prompt, video } : { scene: num, prompt });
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
            <span><strong>${SCENES.length}</strong> Scenes (${SCENES.filter(s => s.video).length} animated)</span>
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
        <span><strong>${SCENES.length}</strong> Scenes (${SCENES.filter(s => s.video).length} animated)</span>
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
    resetDefaultBtn.textContent = '↺ Reload story';
    resetDefaultBtn.title = "Reload the story from story_data.js (set by tools/flow-load.mjs)";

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
        feedback.textContent = `✓ Parsed "${file.name}": Found ${parsed.characters.length} Characters & ${parsed.scenes.length} Scenes (${parsed.scenes.filter(s => s.video).length} animated)!`;
      };
      reader.readAsText(file);
    };

    pasteInput.oninput = () => {
      const text = pasteInput.value.trim();
      if (text.length > 20) {
        const parsed = parseStoryText(text, nameInput.value || "Custom Story");
        nameInput.value = parsed.title;
        feedback.style.color = '#10B981';
        feedback.textContent = `✓ Detected ${parsed.characters.length} Characters & ${parsed.scenes.length} Scenes (${parsed.scenes.filter(s => s.video).length} animated)!`;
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
      if (confirm("Reload the story from story_data.js?")) {
        const resetCb = () => {
          storyTitle = window.DEVKATHA_STORY_TITLE || "(no story loaded)";
          CHARACTERS = window.DEVKATHA_CHARS || [];
          SCENES = window.DEVKATHA_SCENES || [];
          state.phase = 'chars';
          state.charIndex = 0;
          state.sceneIndex = 0;
          state.sceneStep = 'image';
          saveState();
          updateHUDStoryInfo();
          modal.style.display = 'none';
          updateHud(`Reloaded: ${storyTitle}`, "#10B981");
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
      state.sceneStep = 'image';
      state.animImgSrc = null;
      animSourceCard = null;
      pendingDownload = null;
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

  // Flow's agent answers in the chat (not a toast) when the daily quota is used up:
  // "You've reached your Flow Agent quota limit... come back tomorrow". Count occurrences so an old
  // message already in the chat doesn't trigger; a NEW one after our submit means stop (no retries).
  function quotaHits() {
    const t = (document.body.textContent || '').toLowerCase();
    return (t.match(/quota limit|reached your flow agent quota|come back tomorrow to chat/g) || []).length;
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

  async function submitPrompt(text, { keepAttachments = false } = {}) {
    await dismissForeignOverlays();
    const input = await findOrOpenChatInput();
    if (!input) throw new Error("Chat input box not found. Please click into the 'What do you want to create?' box!");

    // Dismiss any residual attached image chip in the chat bar (not for a video step: its image was just attached)
    const closeBtns = keepAttachments ? [] : Array.from(document.querySelectorAll('button, [role="button"], span, svg')).filter(el => {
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
      await mustSend({ type: "NATIVE_CLICK", x: cx, y: cy });
      await unthrottledSleep(400);
    }

    // Always dispatch native hardware Enter key as well
    console.log("[DevKathaHQ Extension] Dispatching native hardware <Enter> key...");
    await mustSend({ type: "NATIVE_ENTER" });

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
    const cb = chatBox ? chatBox.getBoundingClientRect() : null;
    // Only treat it as a boundary when it's the Agent side panel (tall, docked to the right edge).
    // In manual mode the prompt bar floats at the bottom centre over the grid and must not cut it.
    const isSidePanel = cb && cb.left > 300 && cb.right > window.innerWidth - 80 && cb.height > window.innerHeight * 0.5;
    const maxRight = isSidePanel ? cb.left - 10 : window.innerWidth - 60;

    // Find all main gallery media elements (avoiding header at top < 65, left toolbar at x < 70, and chat at x > maxRight)
    const mediaElements = Array.from(document.querySelectorAll('img, canvas, video')).filter(el => {
      // NEVER include anything inside HUD, log drawer, modal, header, or Google account popup!
      if (el.closest('header, [role="banner"], [aria-label*="Google Account" i], [aria-label*="Account" i], .cdk-overlay-pane, #devkatha-ext-hud, #devkatha-log-drawer, #devkatha-story-modal')) {
        return false;
      }
      const r = el.getBoundingClientRect();
      // landscape cards (>= 120x80) and portrait 9:16 cards, which Flow's grid shows narrow (~110 px wide)
      const bigEnough = (r.width >= 120 && r.height >= 80) || (r.width >= 70 && r.height >= 120);
      return r.top >= 65 && bigEnough && r.left >= 70 && r.right <= maxRight && r.width < window.innerWidth * 0.65 && r.height < window.innerHeight * 0.85;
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
        
        if ((pr.width >= 160 && pr.height >= 100) || (pr.width >= 80 && pr.height >= 140)) {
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
      // A finished video card (its poster may load late) is never the new IMAGE
      if (isVideoCard(card)) continue;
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

  // -------------------------------------------------------------
  // VIDEO CARDS (Veo scene animation)
  // -------------------------------------------------------------
  function videoSrcsIn(root) {
    return Array.from(root.querySelectorAll('video')).flatMap(v =>
      [v.currentSrc, v.src, v.poster, ...Array.from(v.querySelectorAll('source')).map(s => s.src)]).filter(s => s && s.length > 5);
  }

  function imgSrcsIn(root) {
    return Array.from(root.querySelectorAll('img')).map(i => i.src).filter(s => s && s.length > 5);
  }

  // Flow video cards hold a <video> (or show a play icon on the thumbnail until hovered)
  function isVideoCard(card) {
    if (card.querySelector('video')) return true;
    // whole words only: an image card's aria-label is its prompt, and "playground" must not make it a video (2026-12-20)
    if (Array.from(card.querySelectorAll('[aria-label]')).some(el => /\b(play|video)\b/i.test(el.getAttribute('aria-label') || ''))) return true;
    // icon ligature runs straight into the prompt text ("play_circleAnimate the…"), so no trailing \b
    return /\b(play_circle|play_arrow|videocam)/.test(card.textContent || '');
  }

  function cardIsBusy(card) {
    return !!(card.querySelector('mat-progress-spinner, mat-spinner, [role="progressbar"], .loading, .generating') ||
              card.getAttribute('aria-busy') === 'true' ||
              /\b(?:generating|creating)\b/i.test(card.innerText || '') ||
              /^\s*\d{1,3}\s*%/m.test(card.innerText || '')); // Veo progress shows as "45%"
  }

  // Every src (thumbnail, poster, video) of the cards that were ALREADY video cards before a video prompt
  // was sent. An old video card's <video> gets a fresh src when Flow renders/hovers it, which made the
  // previous scene's clip look "new" and got it downloaded under the next scene number (2026-11-06:
  // scene002-video = scene001's clip). A card holding any of these srcs is never the new video.
  function oldVideoCardSrcs() {
    const s = new Set();
    for (const card of getAllMediaCards()) {
      if (!isVideoCard(card)) continue;
      for (const x of [...imgSrcsIn(card), ...videoSrcsIn(card)]) s.add(x);
    }
    return s;
  }

  // The new, finished video card. Flow's finished video card often has no <video> until hovered (just a
  // thumbnail <img>), so "is it a video card" can't be required: in the video step the only new media
  // on the canvas IS the video. New = a video/poster src or a thumbnail src that wasn't there before.
  // (The download then proves it: only a video's Download flyout has "1080p Upscaled".)
  function findFinishedNewVideoCard(beforeVidSrcs, beforeImgSrcs, oldVidCardSrcs = new Set()) {
    // newest cards are top-left; only look there so a lazy-loading old thumbnail further down never matches
    for (const card of getAllMediaCards().slice(0, 4)) {
      if (cardIsBusy(card)) continue;
      if ([...imgSrcsIn(card), ...videoSrcsIn(card)].some(s => oldVidCardSrcs.has(s))) continue; // an earlier video
      const newVid = videoSrcsIn(card).some(s => !beforeVidSrcs.has(s));
      const newImg = imgSrcsIn(card).some(s => !beforeImgSrcs.has(s));
      if (newVid || (newImg && findCardMoreButton(card))) return card;
    }
    return null;
  }

  // One log line per card (first 3 on the canvas), so a missed video can be diagnosed from the log
  function describeCards(beforeVidSrcs, beforeImgSrcs) {
    const cards = getAllMediaCards().slice(0, 3);
    const parts = cards.map((c, i) => {
      const r = c.getBoundingClientRect();
      const vids = videoSrcsIn(c), imgs = imgSrcsIn(c);
      const txt = (c.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 40);
      return `#${i + 1} @${Math.round(r.left)},${Math.round(r.top)} img:${imgs.length}${imgs.some(s => !beforeImgSrcs.has(s)) ? '(new)' : ''}` +
             ` video:${c.querySelectorAll('video').length}${vids.some(s => !beforeVidSrcs.has(s)) ? '(new)' : ''}` +
             ` canvas:${c.querySelectorAll('canvas').length} busy:${cardIsBusy(c) ? 'y' : 'n'} more:${findCardMoreButton(c) ? 'y' : 'n'}` +
             ` videoCard:${isVideoCard(c) ? 'y' : 'n'} text:"${txt}"`;
    });
    const loose = videoSrcsIn(document).filter(s => !beforeVidSrcs.has(s)).length;
    return `${getAllMediaCards().length} cards; new <video> srcs on page: ${loose} | ${parts.join(' | ')}`;
  }

  function findCardMenuItem(re) {
    const items = Array.from(document.querySelectorAll('.cdk-overlay-pane [role="menuitem"], [role="menu"] [role="menuitem"]'));
    return items.find(el => {
      if (el.closest('#devkatha-ext-hud, #devkatha-log-drawer, #devkatha-story-modal')) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && re.test((el.textContent || '').replace(/\s+/g, ' '));
    }) || null;
  }

  // Hand the scene's image to Flow before the Video: prompt: right-click the image card -> "Add to prompt"
  // (or "Animate", see VIDEO_ATTACH). Throws if the menu item can't be clicked, so nothing is sent blind.
  async function attachSceneImage(sceneItem) {
    if (VIDEO_ATTACH === 'none') return;
    const label = `Scene ${sceneItem.scene} image`;
    let card = (animSourceCard && animSourceCard.isConnected) ? animSourceCard : findCardByImgSrc(state.animImgSrc);
    if (!card) {
      card = getAllMediaCards().find(c => !isVideoCard(c)) || null;
      if (card) log(`⚠️ [🎬] Scene ${sceneItem.scene}'s own image card isn't known (reload or 🎯 Jump). Using the NEWEST image card on the canvas.`, 'warn');
    }
    if (!card) throw new Error(`No image card on the canvas to animate for Scene ${sceneItem.scene}`);

    const re = VIDEO_ATTACH === 'animate' ? /\banimate\b/i : /add to prompt/i;
    const drawerWasOpen = isLogDrawerOpen;
    if (logDrawer) logDrawer.style.display = 'none';
    try {
      for (let attempt = 1; attempt <= 3; attempt++) {
        const menuReady = await openCardMenu(card, label); // resolves once the card's menu is open
        const item = menuReady ? findCardMenuItem(re) : null;
        if (!item) {
          log(`⚠️ [🎬] "${VIDEO_ATTACH}" not in the card menu (attempt ${attempt}/3).`, 'warn');
          await closeAllMenus();
          await unthrottledSleep(800);
          continue;
        }
        const r = (await waitForStableRect(item)) || item.getBoundingClientRect();
        if (!rectOnScreen(r)) {
          log(`⚠️ [🎬] "${VIDEO_ATTACH}" is off-screen at (${Math.round(r.left)}, ${Math.round(r.top)}) (attempt ${attempt}/3).`, 'warn');
          await closeAllMenus();
          await unthrottledSleep(800);
          continue;
        }
        const x = r.left + Math.min(60, r.width / 2), y = r.top + r.height / 2;
        await nativeMoveTo(x, y, 4);
        await unthrottledSleep(150);
        await nativeClickAt(x, y);
        await unthrottledSleep(900);
        if (isMenuOpen()) await closeAllMenus();
        log(`📎 [🎬] ${label} attached with "${(item.textContent || '').replace(/\s+/g, ' ').trim()}".`, 'success');
        return;
      }
      throw new Error(`Could not "${VIDEO_ATTACH}" the ${label} after 3 attempts`);
    } finally {
      if (logDrawer && drawerWasOpen) { logDrawer.style.display = 'flex'; renderLogs(); }
    }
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
        if (text.includes('1k') || text.includes('2k') || text.includes('4k') || text.includes('upscaled') || text.includes('original') ||
            text.includes('270p') || text.includes('720p') || text.includes('1080p') || text.includes('gif')) {
          continue;
        }

        return el.closest('[role="menuitem"], button') || el;
      }
    }
    return null;
  }

  // Download qualities. Images (Flow UI since 2026-12-09, Nano Banana 3: "2K Original size (2K)" /
  // 4K Upscaled [Upgrade] / 8K Upscaled [Upgrade]): the 2K row, an instant PNG (2720x1530) whose name has
  // no "2K" in it. The older UI had "2K Upscaled" and saved "..._2K_....jpg"; both are accepted.
  // Videos (Download flyout: 270p GIF / 720p Original / 1080p Upscaled / 4K Upgrade): "1080p Upscaled",
  // which takes ~1 min to upscale before the file arrives.
  const Q_IMAGE = { tag: '2K', label: '2K', match: '2k', others: ['1k', '4k', '8k'], timeoutMs: 120000,
                    fileOk: (f) => /2k/i.test(f) || /\.(png|jpe?g|webp)$/i.test(f), prefix: (n) => `scene${String(n).padStart(3, '0')}` };
  const Q_VIDEO = { tag: '1080p', label: '1080p Upscaled', match: '1080p', others: ['270p', '720p', '4k'], timeoutMs: 300000,
                    fileOk: (f) => /\.(mp4|webm|mov)$/i.test(f), prefix: (n) => `scene${String(n).padStart(3, '0')}-video` };

  function find2KMenuItem(q = Q_IMAGE) {
    // Only search open overlay panes (the flyout lives in the CDK overlay container).
    // Scanning the whole page with innerText every 100ms forces layout on 50+ cards and makes menus sluggish.
    const panes = Array.from(document.querySelectorAll('.cdk-overlay-container .cdk-overlay-pane, [role="menu"]')).filter(p => {
      if (p.closest('#devkatha-ext-hud, #devkatha-log-drawer, #devkatha-story-modal')) return false;
      const t = (p.textContent || '').toLowerCase();
      return !(t.includes('google flow credits') || t.includes('sign out') || t.includes('manage subscription') || t.includes('switch account'));
    });
    if (panes.length === 0) return null;

    const candidateNodes = panes.flatMap(root => Array.from(root.querySelectorAll('*')));

    for (const el of candidateNodes) {
      const text = (el.textContent || '').trim().toLowerCase();
      // Must contain the wanted quality (e.g. '2k'), and none of the other options (e.g. '1k', '4k')
      if (!text.includes(q.match) || q.others.some(o => text.includes(o))) continue;

      const r = el.getBoundingClientRect();
      if (r.width < 10 || r.height < 10 || r.width > 500 || r.height > 120) continue;
      if (r.bottom < 50 || r.right < 50 || r.left < 150) continue;

      // Find the specific option container (must NOT encompass the other options!)
      let target = el;
      let curr = el;
      while (curr && curr !== document.body && !curr.classList.contains('cdk-overlay-pane')) {
        const cText = (curr.textContent || '').trim().toLowerCase();
        if (q.others.some(o => cText.includes(o))) {
          break;
        }
        target = curr;
        curr = curr.parentElement;
      }
      return target;
    }

    return null;
  }

  const completedDownloadKeys = new Set();
  let last2KClickTimestamp = 0;

  // Last known native cursor position, so moves can be stepped along a path (like a real mouse)
  // instead of teleporting. CDK menus watch the pointer path to decide whether to keep a flyout open.
  let cursorPos = null; // unknown until our first move

  const SAFE_MIN_Y = 95; // below the browser-header / profile guard zones (see sendBackgroundMessage)

  // Native input that THROWS if Chrome didn't perform it (debugger detached, blocked zone, ...),
  // so the loop stops on the same scene instead of carrying on with a click that never happened.
  async function mustSend(msg) {
    const res = await sendBackgroundMessage(msg);
    if (!res || res.error) throw new Error(`Native ${msg.type} failed: ${res?.error || 'no response'}`);
    return res;
  }

  async function nativeMoveTo(x, y, steps = 1) {
    x = Math.round(x); y = Math.round(y);
    // No known start point (or it's in the guarded header strip): jump straight to the target.
    // Interpolating from (0,0) put the first steps into the header and the guard blocked them.
    const from = (cursorPos && cursorPos.y >= SAFE_MIN_Y) ? { ...cursorPos } : null;
    if (!from) steps = 1;
    for (let i = 1; i <= steps; i++) {
      const px = from ? from.x + ((x - from.x) * i) / steps : x;
      let py = from ? from.y + ((y - from.y) * i) / steps : y;
      if (i < steps) py = Math.max(py, SAFE_MIN_Y); // intermediate points never enter the header
      await mustSend({ type: "NATIVE_MOVE", x: Math.round(px), y: Math.round(py) });
      cursorPos = { x: Math.round(px), y: Math.round(py) };
      if (steps > 1) await unthrottledSleep(30);
    }
  }

  async function nativeClickAt(x, y) {
    await mustSend({ type: "NATIVE_CLICK", x, y });
    cursorPos = { x: Math.round(x), y: Math.round(y) };
  }

  function isMenuOpen() {
    return !!document.querySelector('.cdk-overlay-container .cdk-overlay-pane [role="menuitem"], [role="menu"] [role="menuitem"]');
  }

  // Flow's menus and flyouts animate open (they grow out from the cursor). Measuring mid-animation
  // gave "Download" at y=276 instead of its final y=319, i.e. the hover landed on "+ Add to prompt".
  // Wait until the element's rect is identical across consecutive reads before using it.
  // A menu item we may aim the native mouse at: visible and fully below the guarded header strip.
  // (2026-11-06: a hidden "Download >" item measured at y≈-20 sent the mouse to (12, -10); the guard
  // blocked it and the step failed. Now such a rect means "menu not ready": close it and retry.)
  // Only the point we aim at matters (the guard in sendBackgroundMessage blocks y < 65): the item's
  // centre must be on screen and below the header, and its left edge (where moves enter) must not be
  // above the header either. A flyout sticking slightly out of the window is fine.
  function rectOnScreen(r) {
    if (!r || r.width <= 0 || r.height <= 0) return false;
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    return cy >= 70 && cy <= window.innerHeight - 2 && cx >= 2 && cx <= window.innerWidth - 2;
  }

  async function waitForStableRect(el, timeoutMs = 2000) {
    const start = Date.now();
    let prev = null, stableCount = 0;
    while (Date.now() - start < timeoutMs) {
      if (!el.isConnected) return null;
      const r = el.getBoundingClientRect();
      const key = `${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.width)},${Math.round(r.height)}`;
      if (key === prev && r.width > 0) {
        if (++stableCount >= 3) return r;
      } else {
        stableCount = 0;
      }
      prev = key;
      await unthrottledSleep(80);
    }
    return el.isConnected ? el.getBoundingClientRect() : null;
  }

  async function closeAllMenus() {
    for (let i = 0; i < 3 && isMenuOpen(); i++) {
      await mustSend({ type: "NATIVE_ESCAPE" });
      await unthrottledSleep(300);
    }
  }

  // Hover the card fresh (center -> top-right pill) so the 3-dots button is rendered, then click it.
  // Done on EVERY attempt: after Escape the card loses hover and the old click point may hit the image.
  async function openCardMenu(cardEl, cardName) {
    await closeAllMenus();

    cardEl.scrollIntoView({ behavior: 'auto', block: 'center', inline: 'nearest' });
    await unthrottledSleep(250);

    const cardRect = cardEl.getBoundingClientRect();
    if (!cardEl.isConnected || cardRect.width === 0 || cardRect.height === 0) {
      log(`⚠️ [2K] Card for "${cardName}" is no longer on the canvas.`, 'warn');
      return null;
    }
    log(`📍 [2K] Card rect: x=${Math.round(cardRect.left)}, y=${Math.round(cardRect.top)}, w=${Math.round(cardRect.width)}, h=${Math.round(cardRect.height)}`, 'info');

    const centerX = cardRect.left + cardRect.width / 2;
    const centerY = cardRect.top + cardRect.height / 2;
    await nativeMoveTo(centerX, centerY, 4);
    await unthrottledSleep(300);

    // 1st choice: right-click the card itself. Flow opens the same menu (Favourite ... Download >)
    // at the cursor, with no need to reveal the hover-only 3-dots button.
    log(`🖱️ [2K] Right-clicking card at (${Math.round(centerX)}, ${Math.round(centerY)})...`, 'info');
    await mustSend({ type: "NATIVE_RIGHT_CLICK", x: centerX, y: centerY });
    cursorPos = { x: Math.round(centerX), y: Math.round(centerY) };
    let rcItem = await waitForElement(findDownloadMenuItem, 2000, 100);
    if (rcItem) return rcItem;
    log(`⚠️ [2K] Right-click menu didn't open. Falling back to the 3-dots button...`, 'warn');
    await closeAllMenus();

    await nativeMoveTo(cardRect.right - 22, cardRect.top + 24, 4);
    await unthrottledSleep(300);

    let moreBtn = findCardMoreButton(cardEl);
    if (!moreBtn && cardEl.parentElement) {
      const pr = cardEl.parentElement.getBoundingClientRect();
      if (pr.width < window.innerWidth * 0.6 && pr.height < window.innerHeight * 0.8 && pr.top >= 65) {
        moreBtn = findCardMoreButton(cardEl.parentElement);
      }
    }
    if (!moreBtn) {
      await nativeMoveTo(centerX, centerY, 3);
      await unthrottledSleep(400);
      moreBtn = findCardMoreButton(cardEl);
    }
    if (!moreBtn) {
      log(`⚠️ [2K] Could not locate 3-dots button on card for "${cardName}".`, 'warn');
      return null;
    }

    const mr = moreBtn.getBoundingClientRect();
    const clickX = Math.round(mr.left + mr.width / 2);
    const clickY = Math.round(mr.top + mr.height / 2);
    if (clickY < 70 || clickX > window.innerWidth - 70) {
      log(`🛡️ [2K] Prevented accidental header click at (${clickX}, ${clickY}).`, 'warn');
      return null;
    }

    log(`🔘 [2K] 3-dots button: ${moreBtn.tagName} at (${clickX}, ${clickY})`, 'info');
    await nativeMoveTo(clickX, clickY, 2);
    await unthrottledSleep(150);
    await nativeClickAt(clickX, clickY);

    const downloadItem = await waitForElement(findDownloadMenuItem, 3000, 100);
    if (!downloadItem) log(`⚠️ [2K] Card menu did not open for "${cardName}".`, 'warn');
    return downloadItem;
  }

  // Open the "Download >" flyout. Hover first; click ONCE only if hover didn't open it.
  // (The old code did a native click AND element.click() back to back. The flyout trigger toggles,
  //  so the second click often closed it again -> intermittent "2K Upscaled not found".)
  async function openDownloadFlyout(downloadItem, q = Q_IMAGE) {
    const dRect = await waitForStableRect(downloadItem);
    if (!dRect) return null;
    if (!rectOnScreen(dRect)) {
      log(`⚠️ [${q.tag}] 'Download >' is off-screen at (${Math.round(dRect.left)}, ${Math.round(dRect.top)}); re-opening the menu.`, 'warn');
      await closeAllMenus();
      return null;
    }
    const dX = dRect.left + dRect.width / 2;
    const dY = dRect.top + dRect.height / 2;
    const findQ = () => find2KMenuItem(q);
    log(`📋 [${q.tag}] Found 'Download >' at (${Math.round(dX)}, ${Math.round(dY)}). Opening flyout...`, 'info');

    // Enter the item from its left edge and glide to the centre / chevron (stays inside the item)
    await nativeMoveTo(dRect.left + 12, dY, 4);
    await nativeMoveTo(dX, dY, 3);
    let item = await waitForElement(findQ, 1500, 100);
    if (!item) {
      await nativeMoveTo(dRect.right - 14, dY, 3);
      item = await waitForElement(findQ, 1500, 100);
    }
    if (!item && !findQ()) {
      log(`🖱️ [${q.tag}] Hover didn't open flyout. Clicking 'Download >' once...`, 'info');
      await nativeClickAt(dX, dY);
      item = await waitForElement(findQ, 3500, 100);
    }
    return item ? { item, dY } : null;
  }

  // Returns true ONLY when Chrome confirms the file finished downloading after our click:
  // a "*2K*" image (Q_IMAGE) or a video file (Q_VIDEO). fileTag (e.g. "scene007-video") names the download.
  async function downloadCardIn2K(cardEl, cardName = 'card', uniqueKey = null, q = Q_IMAGE, fileTag = null) {
    if (uniqueKey && completedDownloadKeys.has(uniqueKey)) {
      log(`ℹ️ [${q.tag}] "${cardName}" (${uniqueKey}) already downloaded in 2K. Skipping duplicate.`, 'info');
      return true;
    }

    // Cooldown: wait it out (the old code returned "success" here, which could silently lose a scene)
    const wait = 8000 - (Date.now() - last2KClickTimestamp);
    if (wait > 0) {
      log(`⏳ [${q.tag}] Cooldown ${Math.ceil(wait / 1000)}s before "${cardName}"...`, 'info');
      await unthrottledSleep(wait);
    }

    log(`🎯 [${q.tag}] Starting upscale & download for: "${cardName}"`, 'info');

    // Hide log drawer so it never obstructs cards, menus or CDP clicks
    const drawerWasOpen = isLogDrawerOpen;
    if (logDrawer) logDrawer.style.display = 'none';

    try {
      await dismissForeignOverlays();

      for (let attempt = 1; attempt <= 3; attempt++) {
        if (attempt > 1) log(`🔄 [${q.tag}] Attempt ${attempt}/3 for "${cardName}" (re-hovering card, re-opening menu)...`, 'info');

        const downloadItem = await openCardMenu(cardEl, cardName);
        if (!downloadItem) { await unthrottledSleep(800); continue; }

        const flyout = await openDownloadFlyout(downloadItem, q);
        if (!flyout) {
          log(`⚠️ [${q.tag}] '${q.label}' flyout did not appear (attempt ${attempt}/3).`, 'warn');
          continue;
        }

        // Move into the flyout: across to the flyout column at the Download row (clamped inside the
        // flyout pane so the pointer never crosses a sibling item), then down to 2K.
        let target = flyout.item;
        let uRect = (await waitForStableRect(target)) || target.getBoundingClientRect();
        if (!rectOnScreen(uRect)) {
          log(`⚠️ [${q.tag}] '${q.label}' is off-screen at (${Math.round(uRect.left)}, ${Math.round(uRect.top)}) (attempt ${attempt}/3).`, 'warn');
          await closeAllMenus();
          continue;
        }
        const pane = target.closest('.cdk-overlay-pane, [role="menu"]');
        const pRect = pane ? pane.getBoundingClientRect() : uRect;
        const uX = uRect.left + uRect.width / 2;
        const crossY = Math.min(Math.max(flyout.dY, pRect.top + 10), pRect.bottom - 10);
        await nativeMoveTo(Math.max(pRect.left + 12, Math.min(uX, pRect.right - 12)), crossY, 4);
        await nativeMoveTo(uX, uRect.top + uRect.height / 2, 3);
        await unthrottledSleep(300);

        // Re-find in case the flyout re-rendered while moving
        if (!target.isConnected || target.getBoundingClientRect().width === 0) target = find2KMenuItem(q);
        if (!target) {
          log(`⚠️ [${q.tag}] Flyout closed while moving into it (attempt ${attempt}/3).`, 'warn');
          continue;
        }
        uRect = (await waitForStableRect(target, 1000)) || target.getBoundingClientRect();
        if (!rectOnScreen(uRect)) {
          log(`⚠️ [${q.tag}] '${q.label}' moved off-screen before the click (attempt ${attempt}/3).`, 'warn');
          await closeAllMenus();
          continue;
        }
        const clickX = uRect.left + uRect.width / 2;
        const clickY = uRect.top + uRect.height / 2;
        const targetText = (target.textContent || '').trim().replace(/\s+/g, ' ');

        log(`⚡ [${q.tag}] Clicking "${targetText}" at (${Math.round(clickX)}, ${Math.round(clickY)}). Waiting for download...`, 'success');
        if (fileTag) await sendBackgroundMessage({ type: "NAME_NEXT_DOWNLOAD", folder: storyTitle, prefix: fileTag, ttlMs: q.timeoutMs + 30000 });
        const clickTs = Date.now();
        last2KClickTimestamp = clickTs;
        await nativeClickAt(clickX, clickY);
        await unthrottledSleep(600);
        await closeAllMenus();

        // Verify with Chrome that the file actually downloaded
        const ev = await waitForDownloadComplete(clickTs, q.timeoutMs); // Flow upscales can take 60s+
        if (ev && ev.type === 'complete' && q.fileOk(ev.filename)) {
          log(`✅ [${q.tag}] "${cardName}" saved as "${ev.filename}"`, 'success');
          if (uniqueKey) completedDownloadKeys.add(uniqueKey);
          return true;
        }
        if (ev && ev.type === 'complete') {
          log(`❌ [${q.tag}] Download for "${cardName}" finished but is not ${q.tag}: "${ev.filename}". Not accepting it.`, 'error');
          return false; // a file was saved; don't click again blindly, let the user decide
        }
        if (ev && ev.type === 'failed') {
          log(`⚠️ [${q.tag}] Chrome download interrupted for "${cardName}". Retrying...`, 'warn');
          continue;
        }
        log(`❌ [${q.tag}] No download arrived within ${Math.round(q.timeoutMs / 1000)}s for "${cardName}".`, 'error');
        return false; // the upscale may still be running in Flow; clicking again could duplicate it
      }

      const visibleMenuItems = Array.from(document.querySelectorAll('.cdk-overlay-pane [role="menuitem"], [role="menu"] [role="menuitem"]'))
        .map(el => (el.textContent || '').trim().replace(/\s+/g, ' ')).filter(Boolean);
      log(`❌ [${q.tag}] Could not reach '${q.label}' for "${cardName}" after 3 attempts. Visible menu items: [${visibleMenuItems.join(' | ')}]`, 'error');
      await closeAllMenus();
      return false;
    } finally {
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
        const curSceneNum = SCENES[state.sceneIndex]?.scene || (state.sceneIndex + 1);
        updateHud(state.phase === 'chars' ? `Ready: Char ${state.charIndex + 1} (${initCharName})` : `Ready: Scene ${curSceneNum}`);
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
          updateHud(`[2K ${i + 1}/${cards.length}] Saved in 2K`, "#10B981");
          await unthrottledSleep(1000);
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
    // In Google Flow gallery, the latest card is always prepended to index 0!
    const latestCard = cards[0];
    // A video card can look like an image card until hovered: try the likely quality, then the other one
    let q = isVideoCard(latestCard) ? Q_VIDEO : Q_IMAGE;
    updateHud(`Upscaling Latest Card in ${q.tag}...`, "#38BDF8");
    let ok = await downloadCardIn2K(latestCard, "Latest Card", `latest_${Date.now()}`, q);
    if (!ok) {
      q = q === Q_VIDEO ? Q_IMAGE : Q_VIDEO;
      log(`🔁 [Latest] Trying ${q.tag} instead...`, 'info');
      ok = await downloadCardIn2K(latestCard, "Latest Card", `latest_${Date.now()}`, q);
    }
    if (ok) {
      updateHud(`✅ Latest card saved in ${q.tag}`, "#10B981");
    } else {
      updateHud(`⚠️ ${q.tag} download of latest card failed (see log)`, "#EF4444");
    }
  }

  // -------------------------------------------------------------
  // SEQUENTIAL EXECUTION LOOP (RUNS INDEFINITELY IN BACKGROUND)
  // -------------------------------------------------------------
  // A generated card whose 2K download failed. The index is NOT advanced; on Resume the loop
  // retries the 2K download of this same card first, so no scene is ever lost or regenerated.
  let pendingDownload = null; // { phase, step, index, name, key, imgSrc, card, q, fileTag }
  let animSourceCard = null;   // the current scene's image card (for its video step)

  function newImgSrcOf(card, beforeImgSrcs) {
    const img = Array.from(card.querySelectorAll('img')).find(i => i.src && !beforeImgSrcs.has(i.src));
    return img ? img.src : null;
  }

  function findCardByImgSrc(src) {
    if (!src) return null;
    const img = Array.from(document.querySelectorAll('img')).find(i => i.src === src) ||
                Array.from(document.querySelectorAll('video')).find(v => videoSrcsIn(v.parentElement || v).includes(src));
    if (!img) return null;
    img.scrollIntoView({ behavior: 'auto', block: 'center', inline: 'nearest' });
    return getAllMediaCards().find(c => c.contains(img)) || null;
  }

  // Stop on screen without advancing. User presses Resume to retry (or Jump after a manual download).
  function haltForUser(hudMsg) {
    updateHud(hudMsg, "#EF4444");
    document.title = "⚠️ Needs attention - DevKathaHQ";
    state.currentRetry = 0;
    state.running = false;
    state.paused = true;
    toggleBtn.textContent = 'Resume';
    toggleBtn.style.background = '#F59E0B';
    if (run5Btn) {
      run5Btn.textContent = 'Resume';
      run5Btn.style.background = '#F59E0B';
    }
    saveState();
  }

  // Move on after a successful step. A scene with a Video: prompt goes image -> video -> next scene.
  // Returns true when the item is fully done (counts toward "Run 5"), false when its video step is next.
  function advanceAfterSuccess(phase, sourceCard = null, imgSrc = null) {
    state.currentRetry = 0;
    if (phase === 'chars') {
      state.charIndex++;
    } else if (state.sceneStep !== 'video' && state.autoAnimate && SCENES[state.sceneIndex]?.video) {
      state.sceneStep = 'video';
      state.animImgSrc = imgSrc;
      animSourceCard = sourceCard;
      saveState();
      log(`🎬 Scene ${SCENES[state.sceneIndex].scene} image done. Next: its 8 s video.`, 'info');
      return false;
    } else {
      state.sceneIndex++;
      state.sceneStep = 'image';
      state.animImgSrc = null;
      animSourceCard = null;
    }
    saveState();
    return true;
  }

  // "Run 5": count one finished item; true = the test run is over (UI reset, loop must stop)
  function countRunLimit() {
    if (runLimitRemaining === null) return false;
    runLimitRemaining--;
    log(`[DevKathaHQ] 5-scene test run: ${runLimitRemaining} remaining`, 'info');
    if (runLimitRemaining > 0) return false;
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
    updateHud("🎉 Completed 5 items test run! (Auto-paused)", "#10B981");
    document.title = "🎉 5 Items Complete - DevKathaHQ";
    saveState();
    return true;
  }

  async function retryPendingDownload() {
    const p = pendingDownload;
    const curIndex = p.phase === 'chars' ? state.charIndex : state.sceneIndex;
    if (p.phase !== state.phase || p.index !== curIndex || (p.step || 'image') !== (state.phase === 'scenes' ? state.sceneStep : 'image')) { pendingDownload = null; return true; } // user jumped away

    const card = (p.card && p.card.isConnected) ? p.card : findCardByImgSrc(p.imgSrc);
    if (!card) {
      log(`❌ [2K] Can't find the card for "${p.name}" on the canvas any more. Download it in 2K by hand, then use 🎯 Jump to continue at the next one.`, 'error');
      haltForUser(`⚠️ ${p.name}: card not found. Download 2K manually, then Jump.`);
      return false;
    }
    const qTag = (p.q || Q_IMAGE).tag;
    log(`🔁 [${qTag}] Resuming: retrying ${qTag} download for "${p.name}" (no regeneration)...`, 'info');
    updateHud(`🔁 Retrying ${qTag} for ${p.name}...`, "#A78BFA");
    let ok = false;
    try {
      ok = await downloadCardIn2K(card, p.name, p.key, p.q || Q_IMAGE, p.fileTag || null);
    } catch (e) {
      log(`❌ [2K] Error retrying "${p.name}": ${e.message}`, 'error');
    }
    if (!ok) {
      p.tries = (p.tries || 1) + 1;
      if (p.tries >= MAX_RETRIES) {
        p.tries = 0; // Resume starts a fresh round of retries
        log(`⏹️ [2K] "${p.name}" failed ${MAX_RETRIES} times. Stopped here (not skipped). Press Resume to retry, or download it by hand and 🎯 Jump.`, 'warn');
        haltForUser(`⏹️ ${p.name}: 2K failed ${MAX_RETRIES}x. Resume = retry`);
        return false;
      }
      log(`🔁 [2K] Will retry "${p.name}" in 5s (try ${p.tries + 1}/${MAX_RETRIES})...`, 'warn');
      await unthrottledSleep(5000);
      return true; // loop comes back here, still on the same scene
    }
    pendingDownload = null;
    // Count toward a "Run 5" test like a normal success
    if (advanceAfterSuccess(p.phase, card, p.imgSrc) && countRunLimit()) return false;
    return true;
  }

  async function runLoop() {
    while (state.running) {
      await dismissForeignOverlays();

      if (state.paused) {
        updateHud("Paused", "#F59E0B");
        document.title = "⏸️ Paused - DevKathaHQ Auto-Pilot";
        await unthrottledSleep(1000);
        continue;
      }

      if (pendingDownload) {
        if (!(await retryPendingDownload())) return;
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
        const quotaBefore = quotaHits();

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
            if (!state.running) break;
            if (state.paused) {
              updateHud("Paused", "#F59E0B");
              document.title = "⏸️ Paused - DevKathaHQ";
              await unthrottledSleep(1000);
              sec++; // Don't count down while paused!
              continue;
            }
            const elapsed = MAX_GEN_WAIT_SEC - sec;
            updateHud(`${progressStr} - Generating (${sec}s)...`, "#93C5FD");
            document.title = `[${sec}s] ${charItem.name} - DevKathaHQ`;
            await unthrottledSleep(1000);

            const errMsg = checkForErrorToast();
            if (errMsg) throw new Error(errMsg);

            if (quotaHits() > quotaBefore) {
              log(`⏹️ Flow Agent quota limit reached. Stopped on this item (not skipped, not retried). Resume when quota is back.`, 'error');
              haltForUser(`⏹️ Flow quota limit reached. Resume later`);
              return;
            }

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

          if (!state.running) {
            log(`⏸️ Auto-pilot stopped.`, 'info');
            return;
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

            let ok = false;
            try {
              log(`[DevKathaHQ 2K] Auto-upscaling newly generated card for "${charItem.name}"...`, 'info');
              ok = await downloadCardIn2K(newCardFound, charItem.name, `char_${state.charIndex}`, Q_IMAGE, `char${String(state.charIndex + 1).padStart(2, '0')}`);
            } catch (dlErr) {
              log(`❌ [DevKathaHQ 2K] Auto-download error on "${charItem.name}": ${dlErr.message}`, 'error');
            }
            if (!ok) {
              pendingDownload = { phase: 'chars', step: 'image', index: state.charIndex, name: charItem.name, key: `char_${state.charIndex}`, imgSrc: newImgSrcOf(newCardFound, beforeImgSrcs), card: newCardFound, tries: 1, q: Q_IMAGE, fileTag: `char${String(state.charIndex + 1).padStart(2, '0')}` };
              log(`🔁 [${charItem.name}] 2K not confirmed. Retrying the 2K download of this same card in 5s (no skip, no regeneration)...`, 'warn');
              await unthrottledSleep(5000);
              continue;
            }
          }

          success = true;
        } catch (err) {
          log(`❌ Error on "${charItem.name}": ${err.message}`, 'error');
          // Retry the SAME character; never skip. After MAX_RETRIES, stop on screen.
          state.currentRetry++;
          if (state.currentRetry >= MAX_RETRIES) {
            log(`⏹️ "${charItem.name}" failed ${MAX_RETRIES} times. Stopped here (not skipped). Fix it on screen, then press Resume.`, 'warn');
            haltForUser(`⏹️ ${charItem.name}: failed ${MAX_RETRIES}x, stopped. Resume = retry`);
            return;
          }
          updateHud(`Retrying ${charItem.name} in 6s (${state.currentRetry + 1}/${MAX_RETRIES})...`, "#EF4444");
          document.title = `⚠️ Retrying ${charItem.name}...`;
          await unthrottledSleep(6000);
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

        // VIDEO STEP of this scene (its image is already done and downloaded)
        if (state.sceneStep === 'video') {
          const r = await runVideoStep(sceneItem);
          if (r === 'halt' || r === 'stopped' || r === 'limit') return;
          continue;
        }

        const progressStr = `[Scene ${sceneItem.scene}/${SCENES.length}]`;
        updateHud(`${progressStr} - Generating (Attempt ${state.currentRetry + 1}/${MAX_RETRIES})...`, "#38BDF8");
        document.title = `⏳ Scene ${sceneItem.scene}/${SCENES.length} - DevKathaHQ`;
        console.log(`%c🎬 ${progressStr} Generating (Attempt ${state.currentRetry + 1}/${MAX_RETRIES})`, "color: #0284C7; font-weight: bold;");

        const prompt = sceneItem.prompt;
        let success = false;
        let doneCard = null, doneImgSrc = null;

        // Snapshot current canvas state before submission
        completedDownloadKeys.delete(`scene_${sceneItem.scene}`);
        const beforeImgSrcs = new Set(Array.from(document.querySelectorAll('img')).map(i => i.src).filter(src => src && src.length > 5));
        const quotaBefore = quotaHits();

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
            if (!state.running) break;
            if (state.paused) {
              updateHud("Paused", "#F59E0B");
              document.title = "⏸️ Paused - DevKathaHQ";
              await unthrottledSleep(1000);
              sec++; // Don't count down while paused!
              continue;
            }
            const elapsed = MAX_GEN_WAIT_SEC - sec;
            updateHud(`${progressStr} - Generating (${sec}s)...`, "#BAE6FD");
            document.title = `[${sec}s] Scene ${sceneItem.scene}/${SCENES.length} - DevKathaHQ`;
            await unthrottledSleep(1000);

            const errMsg = checkForErrorToast();
            if (errMsg) throw new Error(errMsg);

            if (quotaHits() > quotaBefore) {
              log(`⏹️ Flow Agent quota limit reached. Stopped on this item (not skipped, not retried). Resume when quota is back.`, 'error');
              haltForUser(`⏹️ Flow quota limit reached. Resume later`);
              return;
            }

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

          if (!state.running) {
            log(`⏸️ Auto-pilot stopped.`, 'info');
            return;
          }

          // STRICT GUARD: Never download an old card if generation failed/timed out!
          if (!newCardFound) {
            // Debug: what images does the page have, and why weren't they accepted as a finished card?
            try {
              const dump = Array.from(document.querySelectorAll('img')).map(im => { const r = im.getBoundingClientRect(); return { r, im }; })
                .filter(o => o.r.width >= 40 && o.r.height >= 40).slice(0, 12)
                .map(o => `${Math.round(o.r.left)},${Math.round(o.r.top)} ${Math.round(o.r.width)}x${Math.round(o.r.height)} nat ${o.im.naturalWidth}x${o.im.naturalHeight} new=${!beforeImgSrcs.has(o.im.src)}`);
              log(`🔎 [debug] cards found: ${getAllMediaCards().length}; imgs: ${dump.join(' | ')}`, 'warn');
            } catch (e) { log(`🔎 [debug] dump failed: ${e.message}`, 'warn'); }
            throw new Error(`Generation timed out: No new card appeared on canvas for Scene ${sceneItem.scene} after ${MAX_GEN_WAIT_SEC}s!`);
          }

          // AUTOMATICALLY UPSCALE TO 2K AND DOWNLOAD AS SOON AS GENERATION FINISHES!
          if (state.autoDownload2k && state.running && !state.paused) {
            updateHud(`⚡ Scene ${sceneItem.scene} Generated! Initiating 2K Upscale & Download...`, "#A78BFA");
            document.title = `⚡ 2K: Scene ${sceneItem.scene}`;
            log(`⚡ Scene ${sceneItem.scene} Generated! Initiating 2K Upscale & Download...`, 'info');
            await unthrottledSleep(1500);

            let ok = false;
            try {
              log(`[DevKathaHQ 2K] Auto-upscaling newly generated card for Scene ${sceneItem.scene}...`, 'info');
              ok = await downloadCardIn2K(newCardFound, `Scene ${sceneItem.scene}`, `scene_${sceneItem.scene}`, Q_IMAGE, Q_IMAGE.prefix(sceneItem.scene));
            } catch (dlErr) {
              log(`❌ Auto-download error on Scene ${sceneItem.scene}: ${dlErr.message}`, 'error');
            }
            if (!ok) {
              pendingDownload = { phase: 'scenes', step: 'image', index: state.sceneIndex, name: `Scene ${sceneItem.scene}`, key: `scene_${sceneItem.scene}`, imgSrc: newImgSrcOf(newCardFound, beforeImgSrcs), card: newCardFound, tries: 1, q: Q_IMAGE, fileTag: Q_IMAGE.prefix(sceneItem.scene) };
              log(`🔁 [Scene ${sceneItem.scene}] 2K not confirmed. Retrying the 2K download of this same card in 5s (no skip, no regeneration)...`, 'warn');
              await unthrottledSleep(5000);
              continue;
            }
          }

          doneCard = newCardFound;
          doneImgSrc = newImgSrcOf(newCardFound, beforeImgSrcs);
          success = true;
        } catch (err) {
          log(`❌ Error on Scene ${sceneItem.scene}: ${err.message}`, 'error');
          // Retry the SAME scene; never skip. After MAX_RETRIES, stop on screen.
          state.currentRetry++;
          if (state.currentRetry >= MAX_RETRIES) {
            log(`⏹️ Scene ${sceneItem.scene} failed ${MAX_RETRIES} times. Stopped here (not skipped). Fix it on screen, then press Resume.`, 'warn');
            haltForUser(`⏹️ Scene ${sceneItem.scene}: failed ${MAX_RETRIES}x, stopped. Resume = retry`);
            return;
          }
          updateHud(`Retrying Scene ${sceneItem.scene} in 6s (${state.currentRetry + 1}/${MAX_RETRIES})...`, "#EF4444");
          document.title = `⚠️ Retrying Scene ${sceneItem.scene}...`;
          await unthrottledSleep(6000);
          continue;
        }

        if (success && advanceAfterSuccess('scenes', doneCard, doneImgSrc) && countRunLimit()) break;
      }
    }
  }

  // The video step of one scene: attach its image, send the Video: prompt (Veo 3.1 Lite, 8 s), wait for the
  // video card, download it in 1080p. Returns 'done' | 'retry' | 'halt' | 'stopped' | 'limit'.
  // A timeout STOPS instead of re-sending (each video costs ~10 credits and may still be rendering).
  async function runVideoStep(sceneItem) {
    const n = sceneItem.scene;
    const name = `Scene ${n} video`;
    const progressStr = `[Scene ${n}/${SCENES.length} 🎬]`;
    if (!state.autoAnimate || !sceneItem.video) {
      return advanceAfterSuccess('scenes') && countRunLimit() ? 'limit' : 'done';
    }
    updateHud(`${progressStr} Animating (Attempt ${state.currentRetry + 1}/${MAX_RETRIES})...`, "#F472B6");
    document.title = `🎬 Scene ${n}/${SCENES.length} video - DevKathaHQ`;

    completedDownloadKeys.delete(`video_${n}`);
    const beforeVidSrcs = new Set(videoSrcsIn(document));
    const beforeImgSrcs = new Set(imgSrcsIn(document));
    const oldVidCardSrcs = oldVideoCardSrcs();
    const quotaBefore = quotaHits();

    try {
      await attachSceneImage(sceneItem);
      log(`🚀 Submitting ${name} (Veo 3.1 Lite, 8 s)...`, 'info');
      await submitPrompt(sceneItem.video, { keepAttachments: VIDEO_ATTACH !== 'none' });

      await unthrottledSleep(1500);
      const inputEl = await findOrOpenChatInput();
      const rem = inputEl ? ((inputEl.value !== undefined ? inputEl.value : inputEl.innerText) || '').trim() : '';
      if (rem.length > 50) {
        log(`🔄 Text still in box for ${name}, sending Enter key retry...`, 'warn');
        await sendBackgroundMessage({ type: "NATIVE_ENTER" });
        await unthrottledSleep(1500);
      }
      log(`✨ Submitted ${name}. Waiting for Veo (usually 1–3 min)...`, 'info');

      let card = null;
      for (let elapsed = 0; elapsed < VIDEO_MAX_WAIT_SEC; elapsed++) {
        if (!state.running) { log(`⏸️ Auto-pilot stopped.`, 'info'); return 'stopped'; }
        if (state.paused) {
          updateHud("Paused", "#F59E0B");
          await unthrottledSleep(1000);
          elapsed--; // don't count while paused
          continue;
        }
        updateHud(`${progressStr} Generating video (${elapsed}s)...`, "#F9A8D4");
        document.title = `[🎬 ${elapsed}s] Scene ${n}/${SCENES.length} - DevKathaHQ`;
        await unthrottledSleep(1000);

        const errMsg = checkForErrorToast();
        if (errMsg) throw new Error(errMsg);
        if (quotaHits() > quotaBefore) {
          log(`⏹️ Flow quota limit reached on ${name}. Stopped here (not skipped). Resume when quota is back.`, 'error');
          haltForUser(`⏹️ Flow quota limit reached. Resume later`);
          return 'halt';
        }
        if (elapsed % 20 === 0) log(`🔎 [🎬 ${elapsed}s] ${describeCards(beforeVidSrcs, beforeImgSrcs)}`, 'info');
        if (elapsed >= VIDEO_MIN_WAIT_SEC) {
          card = findFinishedNewVideoCard(beforeVidSrcs, beforeImgSrcs, oldVidCardSrcs);
          if (card) {
            log(`✨ ${name} finished generating in ${elapsed}s! (${describeCards(beforeVidSrcs, beforeImgSrcs)})`, 'success');
            await unthrottledSleep(2500);
            break;
          }
        }
      }

      if (!card) {
        log(`⏹️ No finished video card for ${name} after ${VIDEO_MAX_WAIT_SEC}s. NOT re-sending (credits). If the video is on the canvas: ⬇ Latest, then 🎯 Jump to scene ${n + 1}. If it failed: press Resume to send it again.`, 'error');
        haltForUser(`⏹️ ${name}: no video after ${Math.round(VIDEO_MAX_WAIT_SEC / 60)} min. See log`);
        return 'halt';
      }

      if (state.autoDownload2k) {
        updateHud(`⚡ ${name} ready! Upscaling to 1080p & downloading (~1 min)...`, "#A78BFA");
        document.title = `⚡ 1080p: Scene ${n}`;
        let ok = false;
        try {
          ok = await downloadCardIn2K(card, name, `video_${n}`, Q_VIDEO, Q_VIDEO.prefix(n));
        } catch (dlErr) {
          log(`❌ [1080p] Download error on ${name}: ${dlErr.message}`, 'error');
        }
        if (!ok) {
          pendingDownload = { phase: 'scenes', step: 'video', index: state.sceneIndex, name, key: `video_${n}`,
                              imgSrc: videoSrcsIn(card)[0] || imgSrcsIn(card)[0] || null, card, tries: 1, q: Q_VIDEO, fileTag: Q_VIDEO.prefix(n) };
          log(`🔁 [${name}] 1080p not confirmed. Retrying the download of this same video in 5s (no regeneration)...`, 'warn');
          await unthrottledSleep(5000);
          return 'retry';
        }
      }
      return advanceAfterSuccess('scenes') && countRunLimit() ? 'limit' : 'done';
    } catch (err) {
      log(`❌ Error on ${name}: ${err.message}`, 'error');
      try { await closeAllMenus(); } catch (e) {}
      state.currentRetry++;
      if (state.currentRetry >= MAX_RETRIES) {
        log(`⏹️ ${name} failed ${MAX_RETRIES} times. Stopped here (not skipped). Fix it on screen, then press Resume.`, 'warn');
        haltForUser(`⏹️ ${name}: failed ${MAX_RETRIES}x, stopped. Resume = retry`);
        return 'halt';
      }
      updateHud(`Retrying ${name} in 6s (${state.currentRetry + 1}/${MAX_RETRIES})...`, "#EF4444");
      await unthrottledSleep(6000);
      return 'retry';
    }
  }
})();
