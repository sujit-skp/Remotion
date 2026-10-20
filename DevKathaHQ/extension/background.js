// ============================================================================
// DevKathaHQ Flow Auto-Pilot - Background Service Worker
// Provides 100% Trusted Native Clicks and Inputs via Chrome DevTools Protocol
// Handles unthrottled sleep timers bypassing page CSP
// ============================================================================

const attachedTabs = new Set();

// 1. Keep-Alive Alarm: Prevents Chrome from terminating the service worker
chrome.alarms.create("devkatha_keepalive", { periodInMinutes: 0.5 });
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "devkatha_keepalive") {
    // Keep-alive tick
  }
});

// 2. Persistent Port Connection
chrome.runtime.onConnect.addListener((port) => {
  if (port.name === "devkatha-keepalive") {
    port.onMessage.addListener((msg) => {
      if (msg === "PING") {
        try { port.postMessage("PONG"); } catch (e) {}
      }
    });
  }
});

chrome.debugger.onDetach.addListener((source, reason) => {
  if (source.tabId) {
    attachedTabs.delete(source.tabId);
    console.log(`[DevKathaHQ BG] Debugger detached from tab ${source.tabId}: ${reason}`);
  }
});

// Make the Flow tab behave as focused + active even when Chrome is behind VS Code, minimised
// or on another tab: hover/menus/animations then keep working instead of stalling.
function keepPageAwake(tabId) {
  chrome.debugger.sendCommand({ tabId }, "Page.enable", {}, () => { void chrome.runtime.lastError; });
  chrome.debugger.sendCommand({ tabId }, "Emulation.setFocusEmulationEnabled", { enabled: true }, () => { void chrome.runtime.lastError; });
  chrome.debugger.sendCommand({ tabId }, "Page.setWebLifecycleState", { state: "active" }, () => { void chrome.runtime.lastError; });
}

function ensureAttached(tabId) {
  return new Promise((resolve) => {
    if (attachedTabs.has(tabId)) {
      return resolve(true);
    }
    chrome.debugger.attach({ tabId }, "1.3", () => {
      const err = chrome.runtime.lastError;
      // After a service-worker restart attachedTabs is empty but the debugger is still attached
      if (err && !/already attached/i.test(err.message || '')) {
        console.warn("[DevKathaHQ BG] Attach error:", err.message);
        resolve(false);
        return;
      }
      attachedTabs.add(tabId);
      keepPageAwake(tabId);
      console.log(`[DevKathaHQ BG] Debugger attached to tab ${tabId}`);
      resolve(true);
    });
  });
}

// Run CDP commands; report the first failure so the content script can STOP instead of
// believing a click happened.
// The content script measures in page CSS pixels, but CDP mouse coordinates ignore the tab's
// browser zoom (Ctrl +/-). At 110% zoom an aim at "Download" landed on "Add to prompt".
// So scale every mouse coordinate by the tab's current zoom factor.
function getZoom(tabId) {
  return new Promise((resolve) => {
    try {
      chrome.tabs.getZoom(tabId, (z) => {
        void chrome.runtime.lastError;
        resolve(typeof z === "number" && z > 0 ? z : 1);
      });
    } catch (e) { resolve(1); }
  });
}

let lastZoomLogged = 1;

async function runCDP(tabId, steps) {
  if (!(await ensureAttached(tabId))) return { error: "Debugger not attached (was the debugging bar cancelled?)" };
  const zoom = steps.some(s => s.method === "Input.dispatchMouseEvent") ? await getZoom(tabId) : 1;
  if (zoom !== 1 && zoom !== lastZoomLogged) {
    sendLogToServer({ time: new Date().toLocaleTimeString(), level: "warn", msg: `🔍 Flow tab zoom is ${Math.round(zoom * 100)}%: scaling mouse coordinates to match.` });
  }
  if (steps.some(s => s.method === "Input.dispatchMouseEvent")) lastZoomLogged = zoom;
  for (const s of steps) {
    if (s.wait) { await new Promise(r => setTimeout(r, s.wait)); continue; }
    let params = s.params;
    if (s.method === "Input.dispatchMouseEvent" && zoom !== 1) {
      params = { ...params, x: Math.round(params.x * zoom), y: Math.round(params.y * zoom) };
    }
    const res = await sendCDP(tabId, s.method, params);
    if (res && res.error) {
      if (/not attached|detached/i.test(res.error)) attachedTabs.delete(tabId);
      return { error: `${s.method}: ${res.error}` };
    }
  }
  return { success: true };
}

function keySteps(key, code, vk) {
  return [
    { method: "Input.dispatchKeyEvent", params: { type: "rawKeyDown", windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, key, code } },
    { wait: 50 },
    { method: "Input.dispatchKeyEvent", params: { type: "keyUp", windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, key, code } }
  ];
}

function clickSteps(x, y, button) {
  return [
    { method: "Input.dispatchMouseEvent", params: { type: "mouseMoved", x, y } },
    { method: "Input.dispatchMouseEvent", params: { type: "mousePressed", x, y, button, clickCount: 1 } },
    { wait: 60 },
    { method: "Input.dispatchMouseEvent", params: { type: "mouseReleased", x, y, button, clickCount: 1 } }
  ];
}

function sendCDP(tabId, method, params = {}) {
  return new Promise((resolve) => {
    chrome.debugger.sendCommand({ tabId }, method, params, (result) => {
      if (chrome.runtime.lastError) {
        console.warn(`[DevKathaHQ BG] CDP ${method} error:`, chrome.runtime.lastError.message);
        resolve({ error: chrome.runtime.lastError.message });
      } else {
        resolve(result || {});
      }
    });
  });
}

function sendLogToServer(logData) {
  try {
    fetch("http://127.0.0.1:7890/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(logData)
    }).catch(() => {});
  } catch (e) {}
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  const tabId = msg.tabId || sender?.tab?.id;

  // Real-time log streaming from content scripts to local disk logger
  if (msg.type === "LOG_RESET") {
    sendLogToServer({ reset: true, story: msg.story || "" });
    sendResponse({ success: true });
    return true;
  }

  if (msg.type === "LOG") {
    sendLogToServer(msg.data || msg);
    sendResponse({ success: true });
    return true;
  }

  // Unthrottled sleep timer in background (exempt from page CSP)
  if (msg.type === "SLEEP") {
    setTimeout(() => {
      sendResponse({ success: true });
    }, msg.ms || 1000);
    return true;
  }

  if (msg.type === "NAME_NEXT_DOWNLOAD") {
    nextDownloadName = msg.prefix ? { folder: msg.folder, prefix: msg.prefix, until: Date.now() + (msg.ttlMs || 300000) } : null;
    sendResponse({ success: true });
    return true;
  }

  if (!tabId) {
    sendResponse({ error: "No tabId provided" });
    return false;
  }

  (async () => {
    try {
      if (msg.type === "ATTACH") {
        const ok = await ensureAttached(tabId);
        if (ok) keepPageAwake(tabId);
        sendResponse(ok ? { success: true } : { error: "Could not attach debugger to the Flow tab" });
        return;
      }

      if (msg.type === "DETACH") {
        if (attachedTabs.has(tabId)) {
          chrome.debugger.detach({ tabId }, () => {
            attachedTabs.delete(tabId);
            sendResponse({ success: true });
          });
        } else {
          sendResponse({ success: true });
        }
        return;
      }

      const x = Number(msg.x);
      const y = Number(msg.y);
      let steps = null;
      if (msg.type === "NATIVE_INSERT_TEXT") steps = [{ method: "Input.insertText", params: { text: msg.text } }];
      else if (msg.type === "NATIVE_CLICK") steps = clickSteps(x, y, "left");
      else if (msg.type === "NATIVE_RIGHT_CLICK") steps = clickSteps(x, y, "right");
      else if (msg.type === "NATIVE_MOVE") steps = [{ method: "Input.dispatchMouseEvent", params: { type: "mouseMoved", x, y } }];
      else if (msg.type === "NATIVE_ESCAPE") steps = keySteps("Escape", "Escape", 27);
      else if (msg.type === "NATIVE_ENTER") steps = keySteps("Enter", "Enter", 13);
      else if (msg.type === "NATIVE_ARROW_RIGHT") steps = keySteps("ArrowRight", "ArrowRight", 39);

      if (steps) {
        sendResponse(await runCDP(tabId, steps));
        return;
      }
      sendResponse({ error: `Unknown message type ${msg.type}` });
    } catch (err) {
      console.error("[DevKathaHQ BG] Message handling error:", err);
      sendResponse({ error: err.message });
    }
  })();

  return true;
});

// -------------------------------------------------------------
// CHROME DOWNLOADS MANAGEMENT
// Let Chrome download to its default downloads folder
// Log progress and forward events to content script for live HUD logs
// -------------------------------------------------------------
// Notify EVERY Flow tab (not just the active one): the auto-pilot tab is often in the background,
// and the content script relies on these events to confirm each 2K download really happened.
function notifyFlowTabs(msg) {
  try {
    chrome.tabs.query({ url: "https://flow.google.com/*" }, (tabs) => {
      for (const t of tabs || []) {
        if (t.id) chrome.tabs.sendMessage(t.id, msg).catch(() => {});
      }
    });
  } catch (e) {}
}

// The content script announces what the NEXT download is (e.g. scene 12's video) right before it
// clicks the upscale option. That download is saved as Downloads/DevKathaHQ/<story>/scene012-video__<Flow name>,
// so images and videos can be matched to their scenes later without guessing from file times.
// Flow's own name stays in the file name (the 2K check looks for "_2K_").
let nextDownloadName = null; // { folder, prefix, until }

function safePathPart(s) {
  return String(s || '').replace(/[<>:"/\\|?*\u0000-\u001f]/g, '_').replace(/[. ]+$/, '').trim() || 'story';
}

chrome.downloads.onDeterminingFilename.addListener((item, suggest) => {
  const n = nextDownloadName;
  if (!n || Date.now() > n.until || !/flow\.google\.com|^blob:|^data:/i.test(item.url || item.finalUrl || '')) {
    suggest();
    return;
  }
  nextDownloadName = null;
  const base = (item.filename || 'flow').split(/[\/\\]/).pop();
  suggest({ filename: `DevKathaHQ/${safePathPart(n.folder)}/${n.prefix}__${base}`, conflictAction: 'uniquify' });
});

chrome.downloads.onCreated.addListener((downloadItem) => {
  const info = `📥 [Chrome Download Started] ID: ${downloadItem.id}, File: ${downloadItem.filename || downloadItem.url || 'Flow image'}`;
  console.log("[DevKathaHQ BG]", info);
  sendLogToServer({ time: new Date().toLocaleTimeString(), level: "success", msg: info });
  notifyFlowTabs({ type: "DOWNLOAD_CREATED", item: downloadItem });
});

chrome.downloads.onChanged.addListener((delta) => {
  const st = delta.state && delta.state.current;
  if (st !== "complete" && st !== "interrupted") return;
  chrome.downloads.search({ id: delta.id }, (items) => {
    const filename = (items && items[0] && items[0].filename) ? items[0].filename.split(/[\/\\]/).pop() : `ID: ${delta.id}`;
    if (st === "complete") {
      const info = `✨ [Chrome Download Complete] "${filename}" saved in Downloads folder`;
      console.log("[DevKathaHQ BG]", info);
      sendLogToServer({ time: new Date().toLocaleTimeString(), level: "success", msg: info });
      notifyFlowTabs({ type: "DOWNLOAD_COMPLETE", id: delta.id, filename });
      // The local server (tools/log_server.js) moves DevKathaHQ downloads into their story's media/ folder
      const full = items && items[0] && items[0].filename;
      if (full && /[\/\\]DevKathaHQ[\/\\]/.test(full)) {
        fetch("http://127.0.0.1:7890/file", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path: full }) })
          .catch(() => {}); // server not running: the file stays in Downloads/DevKathaHQ/<story>/
      }
    } else {
      const reason = (items && items[0] && items[0].error) || 'unknown';
      const info = `❌ [Chrome Download Interrupted] "${filename}" (${reason})`;
      console.warn("[DevKathaHQ BG]", info);
      sendLogToServer({ time: new Date().toLocaleTimeString(), level: "error", msg: info });
      notifyFlowTabs({ type: "DOWNLOAD_FAILED", id: delta.id, filename, reason });
    }
  });
});

