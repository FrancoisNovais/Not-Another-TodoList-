const { contextBridge, ipcRenderer } = require('electron');

/**
 * Exposes a safe Electron API in the renderer process.
 * Allows communication between the frontend and the main process.
 */
contextBridge.exposeInMainWorld('electron', {
  /**
   * Invokes an IPC method in the main process.
   * @param {string} channel - The IPC channel name.
   * @param {any} [data] - Optional data to send.
   * @returns {Promise<any>} Resolves with the result from the main process.
   */
  invoke: (channel, data) => ipcRenderer.invoke(channel, data),

  /**
   * Listens for messages from the main process.
   * @param {string} channel - The IPC channel name.
   * @param {(...args: any[]) => void} callback - Callback called with the event arguments.
   */
  on: (channel, callback) =>
    ipcRenderer.on(channel, (_event, ...args) => callback(...args)),

  /**
   * Sends a message to the main process without expecting a response.
   * @param {string} channel - The IPC channel name.
   * @param {any} [data] - Optional data to send.
   */
  send: (channel, data) => ipcRenderer.send(channel, data),
});
