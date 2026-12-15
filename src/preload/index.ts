import { contextBridge, ipcRenderer } from 'electron';

// Sandboxed preloads can only require('electron'): keep this file self-contained, no relative imports.
// Page-side half of the transport; counterpart of OHOS registerJavaScriptProxy('__native_webnat__', ['postMessage']).
// Webnat.of registers it on the session of the WebContents it is called with (once per session); nobody else needs to.
// isMainFrame keeps the bridge off iframes (they relay through the top frame) even when the host enables nodeIntegrationInSubFrames.
if (process.isMainFrame) {
  const bridge = {
    postMessage(message: string): void {
      // The page is untrusted: forward strings only.
      if (typeof message !== 'string') return;
      ipcRenderer.send('__native_webnat__.postMessage', message);
    },
  };

  if (process.contextIsolated) {
    contextBridge.exposeInMainWorld('__native_webnat__', bridge);
  } else {
    // Legacy Electron hosts may disable context isolation. Keep the transport working there,
    // but prefer contextIsolation=true so this bridge stays isolated from page code.
    (globalThis as typeof globalThis & { __native_webnat__?: typeof bridge }).__native_webnat__ = bridge;
  }
}
