import { useState } from 'react';

export default function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React Hooks state management', completed: true },
    { id: 2, text: 'Design a beautiful dark mode UI dashboard', completed: false },
    { id: 3, text: 'Build a drag and drop reorderable list', completed: false },
  ]);
  const [inputVal, setInputVal] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: inputVal.trim(),
      completed: false,
    };
    setTodos(prev => [...prev, newTodo]);
    setInputVal('');
  };

  const handleDelete = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const handleToggle = (id) => {
    setTodos(prev =>
      prev.map(todo => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  };

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="card-content">
      <form onSubmit={handleAdd} className="todo-form">
        <input
          type="text"
          className="text-input todo-input"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit" className="btn btn-primary todo-add-btn" disabled={!inputVal.trim()}>
          Add Task
        </button>
      </form>

      <div className="todo-stats">
        <span>Completed: <strong>{completedCount}</strong> of <strong>{todos.length}</strong></span>
        {todos.length > 0 && (
          <button className="clear-completed-btn" onClick={() => setTodos(prev => prev.filter(t => !t.completed))}>
            Clear Completed
          </button>
        )}
      </div>

      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <label className="todo-checkbox-label">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggle(todo.id)}
                className="todo-checkbox"
              />
              <span className="todo-text">{todo.text}</span>
            </label>
            <button
              className="delete-todo-btn"
              onClick={() => handleDelete(todo.id)}
              aria-label="Delete task"
            >
              &times;
            </button>
          </li>
        ))}
        {todos.length === 0 && (
          <li className="todo-empty">🎉 All caught up! Add a task above.</li>
        )}
      </ul>
    </div>
  );
}
