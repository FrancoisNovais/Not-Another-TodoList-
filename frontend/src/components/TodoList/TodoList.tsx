import type { Task } from '../../services/tasksApi';
import './TodoList.css';

interface TodoListProps {
  /** Array of tasks to display */
  tasks: Task[];
  /**
   * Callback when a task's done state is toggled
   * @param id Task ID
   * @param done New done state
   */
  onToggle: (id: string, done: boolean) => void;
  /**
   * Callback to delete a task
   * @param id Task ID
   */
  onDelete: (id: string) => void;
}

/**
 * Component rendering the list of tasks with checkboxes and delete buttons.
 */
function TodoList({ tasks, onToggle, onDelete }: TodoListProps) {
  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <li
          key={task.id}
          className={`todo-list__item ${task.done ? 'todo-list__item--completed' : ''}`}
        >
          <div className="todo-list__checkbox-wrapper">
            <input
              type="checkbox"
              checked={task.done}
              onChange={(e) => onToggle(task.id, e.target.checked)}
            />
            <div className="todo-list__checkbox-custom" />
          </div>
          <span className="todo-list__text">{task.label}</span>
          <button
            type="button"
            className="todo-list__delete-btn"
            onClick={() => onDelete(task.id)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <title>Delete task</title>
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              <line x1="10" y1="11" x2="10" y2="17" />
              <line x1="14" y1="11" x2="14" y2="17" />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
