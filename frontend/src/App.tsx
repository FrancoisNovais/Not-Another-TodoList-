import { useCallback, useEffect, useState } from 'react';
import { tasksApi } from './services/tasksApi';
import type { Task } from './services/tasksApi';
import Stats from './components/Stats/Stats';
import TodoInput from './components/TodoInput/TodoInput';
import TodoList from './components/TodoList/TodoList';
import './App.css';

/**
 * Main TodoList application component.
 *
 * Centralizes all business logic:
 * - Fetches tasks from the API on mount.
 * - Manages local task state.
 * - Computes the number of remaining tasks.
 * - Adds, updates, and deletes tasks via the API.
 * - Handles light/dark theme persistence in localStorage.
 *
 * Passes props to child components:
 * - `TodoInput` for adding tasks
 * - `Stats` for showing remaining task count
 * - `TodoList` for displaying tasks and handling interactions
 */
function App() {
  /** State for tasks fetched from the API */
  const [tasks, setTasks] = useState<Task[]>([]);

  /**
   * Fetch tasks from the API and update the state.
   */
  const getTasks = useCallback(async () => {
    try {
      const data = await tasksApi.getTasks();
      setTasks(data);
    } catch (err) {
      console.error('Error GET /tasks', err);
    }
  }, []);

  // Initial load of tasks
  useEffect(() => {
    getTasks();
  }, [getTasks]);

  /** Number of remaining (not done) tasks */
  const remaining = tasks.filter((t) => !t.done).length;

  /**
   * Adds a new task using FormData.
   * @param {FormData} formData - Form data containing the task label
   */
  const handleAddTask = async (formData: FormData) => {
    const label = formData.get('task') as string;
    if (!label?.trim()) return;

    try {
      await tasksApi.addTask({ label, done: false });
      getTasks();
    } catch (err) {
      console.error('Error POST /tasks', err);
    }
  };

  /**
   * Updates the "done" status of an existing task.
   * @param {string} id - Task ID
   * @param {boolean} done - New completion status
   */
  const updateTask = useCallback(
    async (id: string, done: boolean) => {
      try {
        const task = tasks.find((t) => t.id === id);
        if (!task) return;

        await tasksApi.updateTask(id, { label: task.label, done });
        getTasks();
      } catch (err) {
        console.error('Error PUT /tasks', err);
      }
    },
    [tasks, getTasks],
  );

  /**
   * Deletes a task via the API and refreshes the list.
   * @param {string} id - Task ID
   */
  const deleteTask = useCallback(
    async (id: string) => {
      try {
        await tasksApi.deleteTask(id);
        getTasks();
      } catch (err) {
        console.error('Error DELETE /tasks', err);
      }
    },
    [getTasks],
  );

  /**
   * Updates the label of an existing task.
   * @param {string} id - Task ID
   * @param {FormData} formData - Form data containing the new label
   */
  const handleUpdateLabel = useCallback(
    async (id: string, formData: FormData) => {
      const label = formData.get('label') as string;
      if (!label?.trim()) return;

      try {
        const task = tasks.find((t) => t.id === id);
        if (!task) return;

        await tasksApi.updateLabel(id, { label });
        getTasks();
      } catch (err) {
        console.error('Erreur PUT /tasks (label)', err);
      }
    },
    [tasks, getTasks],
  );

  return (
    <div className="app">
      <div className="app__container">
        <h1 className="app__title">TodoList</h1>
        <TodoInput onAddTask={handleAddTask} />
        <Stats count={remaining} />
        <TodoList
          tasks={tasks}
          onToggle={updateTask}
          onDelete={deleteTask}
          onUpdateLabel={handleUpdateLabel}
        />
      </div>
    </div>
  );
}

export default App;
