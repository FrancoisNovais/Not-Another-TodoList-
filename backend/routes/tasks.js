import express from 'express';
import db from '../db.js';
import { z } from 'zod';

const router = express.Router();

// Zod schema for task validation
const taskSchema = z.object({
  label: z.string().min(1, "Label is required"),
  done: z.boolean().optional(),
}).strict(); // Reject extra fields

/**
 * @route GET /tasks
 * @desc Retrieve all tasks
 * @returns {Array} List of task objects
 */
router.get('/', (req, res) => {
  db.all('SELECT * FROM tasks', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(rows);
  });
});

/**
 * @route GET /tasks/:id
 * @desc Retrieve a single task by ID
 * @param {string} id - Task ID
 * @returns {Object} Task object or 404 if not found
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Task not found' });
    res.status(200).json(row);
  });
});

/**
 * @route POST /tasks
 * @desc Create a new task
 * @body {Object} Task data (label required, done optional)
 * @returns {Object} Created task object
 */
router.post('/', (req, res) => {
  try {
    const data = taskSchema.parse(req.body);
    const { label, done = false } = data;

    db.run('INSERT INTO tasks (label, done) VALUES (?, ?)', [label, done ? 1 : 0], function(err) {
      if (err) return res.status(500).json({ error: err.message });

      db.get('SELECT * FROM tasks WHERE id = ?', [this.lastID], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json(row);
      });
    });

  } catch (err) {
    return res.status(400).json({ error: err.errors });
  }
});

/**
 * @route PUT /tasks/:id
 * @desc Update an existing task by ID
 * @param {string} id - Task ID
 * @body {Object} Task data (label required, done optional)
 * @returns {Object} Updated task object or 404 if not found
 */
router.put('/:id', (req, res) => {
  const parse = taskSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.errors });

  const { id } = req.params;
  const { label, done } = parse.data;

  db.run('UPDATE tasks SET label = ?, done = ? WHERE id = ?', [label, done ? 1 : 0, id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });

    db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(200).json(row);
    });
  });
});

/**
 * @route DELETE /tasks/:id
 * @desc Remove a task by ID
 * @param {string} id - Task ID
 * @returns {204} No content or 404 if not found
 */
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM tasks WHERE id = ?', [id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });

    res.status(204).send();
  });
});

export default router;
