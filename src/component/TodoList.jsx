
import React, { useEffect, useState } from 'react';

const TodoList = () => {
  const [input, setInput] = useState("");
  // const [todos, setTodos] = useState([]);
  const [todos, setTodos] = useState(() => {
    // Load todos from localStorage if available
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    // Save todos to localStorage whenever they change
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  const handleAdd = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input }]);
    setInput("");
  };

  const handleEdit = (id, currentText) => {
    setEditId(id);
    setEditText(currentText);
  };

  const handleUpdate = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: editText } : todo
      )
    );
    setEditId(null);
    setEditText("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 flex justify-center items-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">Todo App</h1>
        <div className="flex mb-4 gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border rounded px-3 py-2  focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Enter todo..."
          />
          <button
            onClick={handleAdd}
            className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition"
          >
            Add
          </button>
        </div>

        <ul>
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-gray-100 rounded px-3 py-2 mb-2 shadow-sm"
            >
              {editId === todo.id ? (
                <>
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1  rounded px-2 py-1 outline-none bg-gray-100  "
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleUpdate(todo.id)}
                      className="bg-green-500 px-2 py-1 rounded hover:bg-green-600 text-white"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => setEditId(null)}
                      className="bg-gray-500 px-2 py-1 rounded hover:bg-gray-600 text-white"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <span>{todo.text}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(todo.id, todo.text)}
                      className="bg-yellow-400 px-2 py-1 rounded hover:bg-yellow-500 text-white"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(todo.id)}
                      className="bg-red-500 px-2 py-1 rounded hover:bg-red-600 text-white"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default TodoList;