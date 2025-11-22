import axios from 'axios';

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
 * Tasks API using REST endpoints
 */
export const tasksApi = {
  /**
   * Fetch all tasks
   * @returns {Promise<Task[]>} Array of task objects
   */
  getTasks: async (): Promise<Task[]> => {
    const res = await api.get<Task[]>('/tasks');
    return res.data;
  },

  /**
   * Create a new task
   * @param {CreateTaskDTO} task - Task data
   * @returns {Promise<Task>} Created task object
   */
  addTask: async (task: CreateTaskDTO): Promise<Task> => {
    const res = await api.post<Task>('/tasks', task);
    return res.data;
  },

  /**
   * Update an existing task
   * @param {string} id - Task ID
   * @param {UpdateTaskDTO} updated - Updated task data
   * @returns {Promise<Task>} Updated task object
   */
  updateTask: async (id: string, updated: UpdateTaskDTO): Promise<Task> => {
    const res = await api.put<Task>(`/tasks/${id}`, updated);
    return res.data;
  },

  /**
   * Update only the label of a task
   * @param {string} id - Task ID
   * @param {string} label - New label
   * @returns {Promise<Task>} Updated task object with new label
   */
  updateLabel: async (id: string, updated: UpdateLabelDTO): Promise<Task> => {
    const res = await api.put<Task>(`/tasks/${id}`, updated);
    return res.data;
  },

  /**
   * Delete a task
   * @param {string} id - Task ID
   * @returns {Promise<void>}
   */
  deleteTask: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },
};
