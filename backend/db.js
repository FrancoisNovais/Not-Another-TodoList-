import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * SQLite database instance
 * @type {sqlite3.Database}
 */
const db = new sqlite3.Database(path.join(__dirname, 'tasks.db'));

/**
 * Initialize the database.
 * Creates the `tasks` table if it does not exist.
 * - id: auto-increment primary key
 * - label: task label text
 * - done: 0 or 1 indicating completion
 */
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    label TEXT,
    done INTEGER
  )`);
});

export default db;
