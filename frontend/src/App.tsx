import { useCallback, useEffect, useMemo, useState } from 'react';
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
 * - Sorts tasks (incomplete first, then completed).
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

  /** Current UI theme (`light` or `dark`), persisted in localStorage */
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  });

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

  /** Persist theme on each change */
  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  /**
   * Sorted tasks: incomplete tasks first, then completed tasks
   * This will trigger animations when tasks change status
   */
  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      if (a.done === b.done) return 0;
      return a.done ? 1 : -1;
    });
  }, [tasks]);

  /** Number of remaining (not done) tasks */
  const remaining = tasks.filter((t) => !t.done).length;

  /** Toggle light/dark theme */
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  /**
   * Updates the document title based on the number of remaining and total tasks.
   * - If no tasks exist, title shows: "No tasks – Not Another TodoList™"
   * - If all tasks are completed, title shows: "All done! – Not Another TodoList™"
   * - If all tasks are still pending, title shows: "X task(s) in progress – Not Another TodoList™"
   * - If there is a mix of completed and pending tasks, title shows: "X / Y tasks in progress – Not Another TodoList™"
   */
  useEffect(() => {
    const total = tasks.length;

    if (total === 0) {
      document.title = 'Aucune tâche – Not Another TodoList™';
      return;
    }

    if (remaining === 0) {
      document.title = 'Tout complet ! – Not Another TodoList™';
      return;
    }

    if (remaining === total) {
      if (total === 1) {
        document.title = '1 tâche en cours – Not Another TodoList™';
      } else {
        document.title = `${total} tâches en cours – Not Another TodoList™`;
      }
      return;
    }

    if (remaining === 1) {
      document.title = `1 / ${total} tâche en cours – Not Another TodoList™`;
    } else {
      document.title = `${remaining} / ${total} tâches en cours – Not Another TodoList™`;
    }
  }, [remaining, tasks.length]);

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
    <div className={`app ${theme === 'dark' ? 'app--dark' : ''}`}>
      <div className="app__container">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Changer de thème"
        >
          {theme === 'dark' ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <title>Mode clair</title>
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <title>Mode sombre</title>
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
        <h1 className="app__title">
          Not Another TodoList <sup>™</sup>
        </h1>
        <TodoInput onAddTask={handleAddTask} />
        <Stats count={remaining} />
        <TodoList
          tasks={sortedTasks}
          onToggle={updateTask}
          onDelete={deleteTask}
          onUpdateLabel={handleUpdateLabel}
        />
      </div>
    </div>
  );
}

export default App;
