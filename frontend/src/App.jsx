import { useEffect, useState } from "react";
import api from "./api";

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);

  const loadTodos = async () => {
    const res = await api.get("/");
    setTodos(res.data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = async () => {
    if (!title) return;

    await api.post("/", { title });

    setTitle("");
    loadTodos();
  };

  const deleteTodo = async (id) => {
    await api.delete(`/${id}`);
    loadTodos();
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Todo App</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addTodo}>
        Add
      </button>

      {todos.map(todo => (
        <div key={todo._id}>
          {todo.title}

          <button
            onClick={() => deleteTodo(todo._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;