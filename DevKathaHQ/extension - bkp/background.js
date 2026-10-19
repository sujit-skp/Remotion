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

function ensureAttached(tabId) {
  return new Promise((resolve) => {
    if (attachedTabs.has(tabId)) {
      return resolve(true);
    }
    chrome.debugger.attach({ tabId }, "1.3", () => {
      if (chrome.runtime.lastError) {
        console.warn("[DevKathaHQ BG] Attach error:", chrome.runtime.lastError.message);
        resolve(false);
      } else {
        attachedTabs.add(tabId);
        chrome.debugger.sendCommand({ tabId }, "Page.enable", {}, () => {});
        console.log(`[DevKathaHQ BG] Debugger attached to tab ${tabId}`);
        resolve(true);
      }
    });
  });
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

  if (!tabId) {
    sendResponse({ error: "No tabId provided" });
    return false;
  }

  (async () => {
    try {
      if (msg.type === "ATTACH") {
        const ok = await ensureAttached(tabId);
        sendResponse({ success: ok });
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

      if (msg.type === "NATIVE_INSERT_TEXT") {
        await ensureAttached(tabId);
        await sendCDP(tabId, "Input.insertText", { text: msg.text });
        sendResponse({ success: true });
        return;
      }

      if (msg.type === "NATIVE_CLICK") {
        await ensureAttached(tabId);
        const x = Math.round(msg.x);
        const y = Math.round(msg.y);

        await sendCDP(tabId, "Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
        await sendCDP(tabId, "Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount: 1 });
        await new Promise(r => setTimeout(r, 60));
        await sendCDP(tabId, "Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: 1 });

        sendResponse({ success: true });
        return;
      }

      if (msg.type === "NATIVE_RIGHT_CLICK") {
        await ensureAttached(tabId);
        const x = Math.round(msg.x);
        const y = Math.round(msg.y);

        await sendCDP(tabId, "Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
        await sendCDP(tabId, "Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "right", clickCount: 1 });
        await new Promise(r => setTimeout(r, 60));
        await sendCDP(tabId, "Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "right", clickCount: 1 });

        sendResponse({ success: true });
        return;
      }

      if (msg.type === "NATIVE_MOVE") {
        await ensureAttached(tabId);
        const x = Math.round(msg.x);
        const y = Math.round(msg.y);
        await sendCDP(tabId, "Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
        sendResponse({ success: true });
        return;
      }

      if (msg.type === "NATIVE_ESCAPE") {
        await ensureAttached(tabId);
        await sendCDP(tabId, "Input.dispatchKeyEvent", {
          type: "rawKeyDown",
          windowsVirtualKeyCode: 27,
          nativeVirtualKeyCode: 27,
          key: "Escape",
          code: "Escape"
        });
        await new Promise(r => setTimeout(r, 50));
        await sendCDP(tabId, "Input.dispatchKeyEvent", {
          type: "keyUp",
          windowsVirtualKeyCode: 27,
          nativeVirtualKeyCode: 27,
          key: "Escape",
          code: "Escape"
        });
        sendResponse({ success: true });
        return;
      }

      if (msg.type === "NATIVE_ENTER") {
        await ensureAttached(tabId);
        await sendCDP(tabId, "Input.dispatchKeyEvent", {
          type: "rawKeyDown",
          windowsVirtualKeyCode: 13,
          nativeVirtualKeyCode: 13,
          key: "Enter",
          code: "Enter"
        });
        await new Promise(r => setTimeout(r, 50));
        await sendCDP(tabId, "Input.dispatchKeyEvent", {
          type: "keyUp",
          windowsVirtualKeyCode: 13,
          nativeVirtualKeyCode: 13,
          key: "Enter",
          code: "Enter"
        });

        sendResponse({ success: true });
        return;
      }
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
chrome.downloads.onCreated.addListener((downloadItem) => {
  const info = `📥 [Chrome Download Started] ID: ${downloadItem.id}, File: ${downloadItem.filename || downloadItem.url || 'Flow image'}`;
  console.log("[DevKathaHQ BG]", info);
  sendLogToServer({ time: new Date().toLocaleTimeString(), level: "success", msg: info });
  try {
    chrome.tabs.query({ active: true }, (tabs) => {
      for (const t of tabs) {
        if (t.id) chrome.tabs.sendMessage(t.id, { type: "DOWNLOAD_CREATED", item: downloadItem }).catch(() => {});
      }
    });
  } catch (e) {}
});

chrome.downloads.onChanged.addListener((delta) => {
  if (delta.state && delta.state.current === "complete") {
    chrome.downloads.search({ id: delta.id }, (items) => {
      const filename = (items && items[0] && items[0].filename) ? items[0].filename.split(/[\/\\]/).pop() : `ID: ${delta.id}`;
      const info = `✨ [Chrome Download Complete] 2K Image "${filename}" successfully saved in Downloads folder!`;
      console.log("[DevKathaHQ BG]", info);
      sendLogToServer({ time: new Date().toLocaleTimeString(), level: "success", msg: info });
      try {
        chrome.tabs.query({ active: true }, (tabs) => {
          for (const t of tabs) {
            if (t.id) chrome.tabs.sendMessage(t.id, { type: "DOWNLOAD_COMPLETE", id: delta.id, filename }).catch(() => {});
          }
        });
      } catch (e) {}
    });
  }
});

