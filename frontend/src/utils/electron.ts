/** Wrapper for Electron IPC */
export const electron = typeof window !== 'undefined' ? window.electron : undefined;
