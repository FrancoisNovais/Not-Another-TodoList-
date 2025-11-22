import express from 'express';
import db from '../db.js';

const router = express.Router();

// GET all tasks
router.get('/', (req, res) => {
  db.all('SELECT * FROM tasks', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST a task
router.post('/', (req, res) => {
  const { label } = req.body;
  db.run('INSERT INTO tasks (label, done) VALUES (?, ?)', [label, 0], function(err){
    if(err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM tasks WHERE id = ?', [this.lastID], (err,row) => res.json(row));
  });
});

// PUT a task
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { label, done } = req.body;
  db.run('UPDATE tasks SET label = ?, done = ? WHERE id = ?', [label, done ? 1 : 0, id], err => {
    if(err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM tasks WHERE id = ?', [id], (err,row) => res.json(row));
  });
});

// DELETE a task
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM tasks WHERE id = ?', [id], err => {
    if(err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

export default router;
