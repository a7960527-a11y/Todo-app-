import { useState } from 'react';

function App() {
  const [task, setTask] = useState(' ');
  const [todos, setTodos] = useState([]);

  function addTask() {
  setTodos([...todos, { text: task, done: false }])
    setTask(' ');
  }
function deleteTask(index) {
  setTodos(todos.filter((_, i) => i !== index))
}

function toggleTask(index) {
  setTodos(todos.map((todo, i) => 
    i === index ? { ...todo, done: !todo.done } : todo
  ))
}

return (
    <>
      <div>
        <h1>Todo App</h1>

        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add</button>
      </div>

    {todos.map((todo, index) => (
  <div key={index}>
    <p 
      onClick={() => toggleTask(index)}
      style={{ textDecoration: todo.done ? 'line-through' : 'none' }}
    >
      {todo.text}
    </p>
    <button onClick={() => deleteTask(index)}>Delete</button>
  </div>
))}

    </>
  );
}

export default App;