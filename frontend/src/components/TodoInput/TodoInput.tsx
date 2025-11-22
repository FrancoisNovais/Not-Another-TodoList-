import './TodoInput.css';

function TodoInput() {
  return (
    <div className="todo-input">
      <div className="todo-input__wrapper">
        <input
          type="text"
          className="todo-input__field"
          placeholder="Nouvelle tâche..."
          autoComplete="off"
        />
        <button type="button" className="todo-input__button">
          Ajouter
        </button>
      </div>
    </div>
  );
}

export default TodoInput;
