import { useEffect, useState } from "react";
import { getTodos, addTodo } from "./api";
import TodoList from "./components/TodoList";
import AddTodo from "./components/AddTodo";

export default function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    getTodos().then(setTodos);
  }, []);

  const handleAdd = async (text) => {
    const newTodo = await addTodo(text);
    setTodos([...todos, newTodo]);
  };

  return (
    <div>
      <h1>MERN Todo App</h1>
      <AddTodo onAdd={handleAdd} />
      <TodoList todos={todos} />
    </div>
  );
}
