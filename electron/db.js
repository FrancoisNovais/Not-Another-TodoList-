const { app } = require('electron');
const sqlite3 = require('sqlite3');
const path = require('path');
const fs = require('fs');

/**
 * -------------------
 * Database setup
 * -------------------
 */

/** 
 * Path where Electron stores user data (platform-specific)
 * e.g., ~/Library/Application Support/NotAnotherTodoList on macOS
 */
const userDataPath = app.getPath('userData');

/** Ensure the userData directory exists */
if (!fs.existsSync(userDataPath)) {
  fs.mkdirSync(userDataPath, { recursive: true });
}

/** Database file name */
const dbFileName = 'tasks.db';

/** Full path to the database used by the Electron app */
const dbPath = path.join(userDataPath, dbFileName);

/** Path to the initial DB from backend */
const initialDb = path.join(__dirname, '../backend/tasks.db');

/** Copy the backend DB to userData if it doesn't exist yet */
if (!fs.existsSync(dbPath) && fs.existsSync(initialDb)) {
  fs.copyFileSync(initialDb, dbPath);
}

/**
 * -------------------
 * SQLite instance
 * -------------------
 */

/** 
 * SQLite database connection.
 * Opens the DB at `dbPath`. If it doesn't exist, it will be created.
 */
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Failed to open database:', err.message);
  } else {
    console.log('Database opened at', dbPath);
  }
});

/** Ensure the "tasks" table exists */
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    label TEXT,
    done INTEGER
  )`);
});

/**
 * -------------------
 * Promisified CRUD methods
 * -------------------
 */

module.exports = {
  /**
   * Fetch all tasks
   * @returns {Promise<Array<{id: number, label: string, done: boolean}>>}
   */
  getTasks: () => {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM tasks', [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows.map(r => ({ ...r, done: !!r.done })));
      });
    });
  },

  /**
   * Add a new task
   * @param {{ label: string, done?: boolean }} task
   * @returns {Promise<{id: number, label: string, done: boolean}>}
   */
  addTask: ({ label, done = false }) => {
    return new Promise((resolve, reject) => {
      db.run('INSERT INTO tasks (label, done) VALUES (?, ?)', [label, done ? 1 : 0], function(err) {
        if (err) return reject(err);
        db.get('SELECT * FROM tasks WHERE id = ?', [this.lastID], (err, row) => {
          if (err) reject(err);
          else resolve({ ...row, done: !!row.done });
        });
      });
    });
  },

  /**
   * Update an existing task (label + done)
   * @param {number} id
   * @param {{ label: string, done: boolean }} updated
   * @returns {Promise<{id: number, label: string, done: boolean}>}
   */
  updateTask: (id, { label, done }) => {
    return new Promise((resolve, reject) => {
      db.run('UPDATE tasks SET label = ?, done = ? WHERE id = ?', [label, done ? 1 : 0, id], function(err) {
        if (err) return reject(err);
        if (this.changes === 0) return reject(new Error('Task not found'));
        db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
          if (err) reject(err);
          else resolve({ ...row, done: !!row.done });
        });
      });
    });
  },

  /**
   * Update only the label of a task
   * @param {number} id
   * @param {{ label: string }} updated
   * @returns {Promise<{id: number, label: string, done: boolean}>}
   */
  updateLabel: (id, { label }) => {
    return new Promise((resolve, reject) => {
      db.run('UPDATE tasks SET label = ? WHERE id = ?', [label, id], function(err) {
        if (err) return reject(err);
        if (this.changes === 0) return reject(new Error('Task not found'));
        db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
          if (err) reject(err);
          else resolve({ ...row, done: !!row.done });
        });
      });
    });
  },

  /**
   * Delete a task
   * @param {number} id
   * @returns {Promise<void>}
   */
  deleteTask: (id) => {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM tasks WHERE id = ?', [id], function(err) {
        if (err) return reject(err);
        if (this.changes === 0) return reject(new Error('Task not found'));
        resolve();
      });
    });
  },
};
