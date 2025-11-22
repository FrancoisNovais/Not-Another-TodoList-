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
 * This component centralizes all business logic:
 * - Fetch tasks from the API on mount.
 * - Manage local state for tasks.
 * - Handle task creation.
 *
 * It then passes data and callbacks to child components:
 * - `TodoInput` (for adding tasks)
 * - `Stats` (displaying number of remaining tasks)
 * - `TodoList` (displaying tasks)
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
   */
  const handleAddTask = async (formData: FormData) => {
    const label = formData.get('task') as string;
    if (!label?.trim()) return;

    try {
      await tasksApi.addTask({ label, done: false });
      getTasks();
    } catch (err) {
      console.error('Erreur POST /tasks', err);
    }
  };

  /**
   * Update the "done" status of an existing task.
   */
  const updateTask = useCallback(
    async (id: string, done: boolean) => {
      try {
        const task = tasks.find((t) => t.id === id);
        if (!task) return;

        await tasksApi.updateTask(id, { label: task.label, done });
        getTasks();
      } catch (err) {
        console.error('Erreur PUT /tasks', err);
      }
    },
    [tasks, getTasks],
  );
  /**
   * Deletes a task via the API and then refreshes the list.
   */
  const deleteTask = useCallback(
    async (id: string) => {
      try {
        await tasksApi.deleteTask(id);
        getTasks();
      } catch (err) {
        console.error('Erreur DELETE /tasks', err);
      }
    },
    [getTasks],
  );

  return (
    <div className="app">
      <div className="app__container">
        <h1 className="app__title">TodoList</h1>
        <TodoInput onAddTask={handleAddTask} />
        <Stats count={remaining} />
        <TodoList tasks={tasks} onToggle={updateTask} onDelete={deleteTask} />
      </div>
    </div>
  );
}

export default App;
