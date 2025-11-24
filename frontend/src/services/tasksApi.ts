import axios from 'axios';
import { electron } from '../utils/electron';

/**
 * Task object
 */
export interface Task {
  /** Unique identifier of the task */
  id: string;
  /** Label or title of the task */
  label: string;
  /** Completion status */
  done: boolean;
}

/**
 * Data required to create a task
 */
export interface CreateTaskDTO {
  /** Label of the task */
  label: string;
  /** Completion status (optional, default: false) */
  done: boolean;
}

/**
 * Data to update a task
 */
export interface UpdateTaskDTO {
  /** Label of the task */
  label: string;
  /** Completion status */
  done: boolean;
}

/** Data to update only the label */
export interface UpdateLabelDTO {
  /** New label */
  label: string;
}

/** Axios instance for REST API calls */
const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Universal Tasks API
 * Automatically uses Electron IPC when running in the desktop app,
 * or Axios REST API when running in React + Express.
 */
export const tasksApi = {
  /**
   * Fetch all tasks
   * @returns Array of Task objects
   */
  getTasks: async (): Promise<Task[]> => {
    if (electron) return electron.invoke('tasks:get');
    const res = await api.get<Task[]>('/tasks');
    return res.data;
  },

  /**
   * Create a new task
   * @param task - Task data
   * @returns Created Task object
   */
  addTask: async (task: CreateTaskDTO): Promise<Task> => {
    if (electron) return electron.invoke('tasks:add', task);
    const res = await api.post<Task>('/tasks', task);
    return res.data;
  },

  /**
   * Update an existing task
   * @param id - Task ID
   * @param updated - Updated task data
   * @returns Updated Task object
   */
  updateTask: async (id: string, updated: UpdateTaskDTO): Promise<Task> => {
    if (electron) return electron.invoke('tasks:update', { id, updated });
    const res = await api.put<Task>(`/tasks/${id}`, updated);
    return res.data;
  },

  /**
   * Update only the label of a task
   * @param id - Task ID
   * @param updated - Label update data
   * @returns Updated Task object
   */
  updateLabel: async (id: string, updated: UpdateLabelDTO): Promise<Task> => {
    if (electron) return electron.invoke('tasks:updateLabel', { id, updated });
    const res = await api.put<Task>(`/tasks/${id}`, updated);
    return res.data;
  },

  /**
   * Delete a task
   * @param id - Task ID
   */
  deleteTask: async (id: string): Promise<void> => {
    if (electron) return electron.invoke('tasks:delete', id);
    await api.delete(`/tasks/${id}`);
  },
};
