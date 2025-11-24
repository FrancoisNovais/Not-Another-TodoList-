# Electron TodoList ™

## Description

Desktop Todo List application using **Electron + SQLite**.
Standalone desktop app with full CRUD operations via Electron IPC.
Initial SQLite database is copied from the backend if not present.
Stores user data in a platform-specific location.

> Tested on Mac M4, behavior may vary on other platforms.

## Project Structure

```
electron/
├── db.js        # SQLite database setup & promisified CRUD methods
├── main.js      # Electron main process: window creation & IPC handlers
└── preload.js   # Context bridge exposing Electron API to renderer
```

## db.js

* Initializes SQLite database in Electron `userData` folder.
* Copies initial database from `../backend/tasks.db` if it does not exist.
* Ensures `tasks` table exists (`id`, `label`, `done`).
* Promisified CRUD methods:

  * `getTasks(): Promise<Task[]>` - fetch all tasks.
  * `addTask({ label, done }): Promise<Task>` - add a new task.
  * `updateTask(id, { label, done }): Promise<Task>` - update task.
  * `updateLabel(id, { label }): Promise<Task>` - update only label.
  * `deleteTask(id): Promise<void>` - delete a task.

## main.js

* Creates the main application window (`BrowserWindow`) with fixed size `620x860`.
* Loads React frontend:

  * Dev mode: `http://localhost:5173`
  * Prod mode: `../frontend/dist/index.html`
* IPC handlers for tasks:

  * `'tasks:get'`, `'tasks:add'`, `'tasks:update'`, `'tasks:updateLabel'`, `'tasks:delete'`
* Handles app lifecycle events:

  * `app.whenReady()`
  * `window-all-closed`
  * `activate`

## preload.js

* Exposes safe API to renderer via `contextBridge`.
* Available on `window.electron`:

  * `invoke(channel: string, data?: any): Promise<any>` - call main process.
  * `on(channel: string, callback: (...args: any[]) => void)` - listen for events.
  * `send(channel: string, data?: any)` - send without expecting response.

## Installation & Scripts

```bash
npm install         # install dependencies in electron folder or root
npm run dev:electron # start Electron app in dev mode
npm run build:electron # build production Electron app
```

## Notes

* Works standalone, no backend required.
* User data persisted in platform-specific folder.
* Tested on Mac M4; behavior may differ on Windows/Linux.
