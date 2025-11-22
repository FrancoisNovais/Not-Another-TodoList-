import './App.css';
import Stats from './components/Stats/Stats';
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
        <Stats count={1} />
      </div>
    </div>
  );
}

export default App;
