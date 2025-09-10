import React, { useEffect, useState } from "react";
import Navbar from "./Component/Navbar";
import { TodoContextProvider } from "./context/TodoContext";
import TodoForm from "./Component/TodoForm";
import TodoItem from "./Component/TodoItem";
import ShowForm from "./Component/ShowForm";

const App = () => {
  const [formVisible, setFormVisible] = useState(true);
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prev) => [{ ...todo }, ...prev]);
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo)));
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id ? { ...prevTodo, completed: !prevTodo.completed } : prevTodo
      )
    );
  };

  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos"));
    if (storedTodos && storedTodos.length > 0) {
      setTodos(storedTodos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoContextProvider
      value={{
        formVisible,
        setFormVisible,
        addTodo,
        deleteTodo,
        updateTodo,
        toggleComplete,
      }}
    >
      <Navbar />
      <TodoForm />
      <ShowForm />
      <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 justify-items-center">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
      </div>
    </TodoContextProvider>
  );
};

export default App;
