const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const db = require('./db');

/**
 * Creates the main application window.
 */
function createWindow() {
  /**
   * @type {Electron.BrowserWindow}
   */
  const win = new BrowserWindow({
    width: 620,
    height: 860,
    resizable: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  if (process.env.NODE_ENV === 'development') {
    win.loadURL('http://localhost:5173');
    win.webContents.openDevTools();
  } else {
    win.loadFile(path.join(__dirname, '../frontend/dist/index.html'));
  }
}

/**
 * IPC handlers for task operations.
 */
ipcMain.handle('tasks:get', () => db.getTasks());
ipcMain.handle('tasks:add', (_, task) => db.addTask(task));
ipcMain.handle('tasks:update', (_, { id, updated }) => db.updateTask(id, updated));
ipcMain.handle('tasks:updateLabel', (_, { id, updated }) => db.updateLabel(id, updated));
ipcMain.handle('tasks:delete', (_, id) => db.deleteTask(id));

/**
 * App lifecycle events.
 */
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
