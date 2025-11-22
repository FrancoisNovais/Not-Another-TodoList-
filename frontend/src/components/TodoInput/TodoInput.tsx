import './TodoInput.css';

interface TodoInputProps {
  onAddTask: (formData: FormData) => void;
}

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
