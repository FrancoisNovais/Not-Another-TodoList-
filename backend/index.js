import express from 'express';
import cors from 'cors';
import tasksRouter from './routes/tasks.js';

const app = express();

/**
 * Enable CORS for all origins
 */
app.use(cors());

/**
 * Enable JSON request parsing
 */
app.use(express.json());

/**
 * Tasks API routes
 * Base path: /tasks
 */
app.use('/tasks', tasksRouter);

/**
 * Start the Express server
 * @constant {number} PORT - Server port
 */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
