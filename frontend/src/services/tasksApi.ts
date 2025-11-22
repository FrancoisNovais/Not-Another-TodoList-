import axios from 'axios';

/** Task object */
export interface Task {
  id: string;
  label: string;
  done: boolean;
}

/** Data needed to create a task */
export interface CreateTaskDTO {
  label: string;
  done: boolean;
}

/** Data to update a task */
export interface UpdateTaskDTO {
  label: string;
  done: boolean;
}

/** Axios instance */
const api = axios.create({
  baseURL: 'http://localhost:3000', // <-- later switch to IPC in Electron
  headers: { 'Content-Type': 'application/json' },
});

/** Tasks API using REST */
export const tasksApi = {
  /** GET /tasks */
  getTasks: async (): Promise<Task[]> => {
    const res = await api.get<Task[]>('/tasks');
    return res.data;
  },

  /** POST /tasks */
  addTask: async (task: CreateTaskDTO): Promise<Task> => {
    const res = await api.post<Task>('/tasks', task);
    return res.data;
  },

  /** PUT /tasks/:id */
  updateTask: async (id: string, updated: UpdateTaskDTO): Promise<Task> => {
    const res = await api.put<Task>(`/tasks/${id}`, updated);
    return res.data;
  },

  /** DELETE /tasks/:id */
  deleteTask: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },
};
