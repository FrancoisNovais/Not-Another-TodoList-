export {};

declare global {
  /**
   * Extends the Window interface with a safe Electron API.
   * Allows communication between the renderer (frontend) and main process.
   */
  interface Window {
    electron: {
      /**
       * Sends a message to the main process without expecting a response.
       * @param channel - The IPC channel name.
       * @param data - Optional data to send.
       */
      send: (channel: string, data?: any) => void;

      /**
       * Invokes a method in the main process and returns a Promise with the result.
       * @param channel - The IPC channel name.
       * @param data - Optional data to send.
       * @returns Promise resolving with the response from the main process.
       */
      invoke: (channel: string, data?: any) => Promise<any>;

      /**
       * Listens for messages from the main process.
       * @param channel - The IPC channel name.
       * @param callback - Function called with the event arguments when a message arrives.
       */
      on: (channel: string, callback: (...args: any[]) => void) => void;
    };
  }
}
