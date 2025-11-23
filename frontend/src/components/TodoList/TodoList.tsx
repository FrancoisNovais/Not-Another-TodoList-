import type { Task } from '../../services/tasksApi';
import './TodoList.css';
import { useState, useEffect, useRef } from 'react';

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

  /**
   * Callback to update a task's label.
   * Triggered when the inline edit form is submitted.
   * @param id Task ID
   * @param formData Contains the new label under `label`
   */
  onUpdateLabel: (id: string, formData: FormData) => void;
}

/**
 * Renders the list of tasks, including:
 * - Checkbox to toggle completion
 * - Inline editing form for updating the label
 * - Delete button
 *
 * Supports switching into and out of edit mode for each task.
 */
function TodoList({ tasks, onToggle, onDelete, onUpdateLabel }: TodoListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const taskRefs = useRef<Map<string, HTMLLIElement>>(new Map());
  const prevTaskIdsRef = useRef<Set<string>>(new Set());
  const editInputRef = useRef<HTMLInputElement>(null);

  // Scroll to newly added task
  useEffect(() => {
    const currentTaskIds = new Set(tasks.map((t) => t.id));
    const prevTaskIds = prevTaskIdsRef.current;

    // Find the new task ID (present in current but not in previous)
    const newTaskId = Array.from(currentTaskIds).find(
      (id) => !prevTaskIds.has(id),
    );

    if (newTaskId) {
      const taskElement = taskRefs.current.get(newTaskId);

      if (taskElement) {
        taskElement.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }
    }

    prevTaskIdsRef.current = currentTaskIds;
  }, [tasks]);

  // Focus the input when clicking on edit
  useEffect(() => {
    if (editingId) {
      editInputRef.current?.focus();
    }
  }, [editingId]);

  return (
    <div className="todo-list__wrapper" ref={wrapperRef}>
      <ul className="todo-list">
        {tasks.map((task) => (
          <li
            key={task.id}
            ref={(el) => {
              if (el) {
                taskRefs.current.set(task.id, el);
              } else {
                taskRefs.current.delete(task.id);
              }
            }}
            className={`todo-list__item ${task.done ? 'todo-list__item--completed' : ''}`}
          >
            {/* Checkbox */}
            <div className="todo-list__checkbox-wrapper">
              <input
                type="checkbox"
                checked={task.done}
                onChange={(e) => onToggle(task.id, e.target.checked)}
              />
              <div className="todo-list__checkbox-custom">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="todo-list__checkbox-icon"
                >
                  <title>Mark as complete</title>
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            {/* Inline label editing */}
            {editingId === task.id ? (
              <form
                className="todo-list__form"
                action={(formData: FormData) => {
                  onUpdateLabel(task.id, formData);
                  setEditingId(null);
                }}
              >
                <input
                  type="text"
                  name="label"
                  defaultValue={task.label}
                  className="todo-list__edit-field"
                  ref={editInputRef}
                />
                <button type="submit" className="todo-list__edit-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <title>Validate update</title>
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </button>
              </form>
            ) : (
              <>
                <span className="todo-list__text">{task.label}</span>
                <button
                  type="button"
                  className="todo-list__edit-btn"
                  onClick={() => setEditingId(task.id)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <title>Edit task</title>
                    <path d="M3 17.25V21h3.75l11-11.03-3.75-3.75L3 17.25z" />
                    <path d="M14.06 6.94l3.75 3.75" />
                  </svg>
                </button>
              </>
            )}

            {/* Delete button */}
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
    </div>
  );
}

export default TodoList;
