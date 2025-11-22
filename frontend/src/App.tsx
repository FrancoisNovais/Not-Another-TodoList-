import './App.css';
import TodoInput from './components/TodoInput/TodoInput';

/**
 * Main component of the TodoList application.
 */
function App() {
  return (
    <div className="app">
      <div className="app__container">
        <h1 className="app__title">Not Another TodoList <sup>™</sup></h1>
        <TodoInput />
      </div>
    </div>
  );
}

export default App;
