import './TodoInput.css';

interface TodoInputProps {
  /**
   * Callback called when a new task is submitted.
   * Receives the FormData object from the form.
   */
  onAddTask: (formData: FormData) => void;
}

/**
 * Input component for adding a new task.
 *
 * Renders a text input and a submit button.
 * Calls `onAddTask` when the form is submitted.
 */
function TodoInput({ onAddTask }: TodoInputProps) {
  return (
    <form
      className="todo-input"
      action={(formData: FormData) => onAddTask(formData)}
    >
      <div className="todo-input__wrapper">
        <input
          type="text"
          name="task"
          className="todo-input__field"
          placeholder="Nouvelle tâche..."
          autoComplete="off"
        />
        <button type="submit" className="todo-input__button">
          Ajouter
        </button>
      </div>
    </form>
  );
}

export default TodoInput;
