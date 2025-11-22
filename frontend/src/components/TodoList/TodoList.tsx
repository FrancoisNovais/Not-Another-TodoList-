import type { Task } from '../../services/tasksApi';
import './TodoList.css';

interface TodoListProps {
  tasks: Task[];
  onToggle: (id: string, done: boolean) => void;
  onDelete: (id: string) => void;
}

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
              <title>Supprimer la tâche</title>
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
