import axios from 'axios';

/** Task object */
export interface Task {
  id: string;
  label: string;
  done: boolean;
}

/** Axios instance */
const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: { 'Content-Type': 'application/json' },
});

/** Tasks API using REST */
export const tasksApi = {
  /** GET /tasks */
  getTasks: async (): Promise<Task[]> => {
    const res = await api.get<Task[]>('/tasks');
    return res.data;
  },
};
