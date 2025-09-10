import React, { useState } from "react";
import { useTodo } from "../context/TodoContext";

const TodoItem = ({ todo }) => {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const { deleteTodo, updateTodo, toggleComplete } = useTodo();
  
  const [todoMsg, setTodoMsg] = useState(todo.todoMsg || "");
  const [todoTitle, setTodoTitle] = useState(todo.todoTitle || "");

  const edit = () => {
    updateTodo(todo.id, { ...todo, todoMsg, todoTitle });
    setIsTodoEditable(false);
  };

  return (
      <div className={`mt-10 w-[350px] h-[350px] duration-300 rounded-md gap-10 p-5 items-center ${todo.completed ? "bg-[#c6e9a7]" : "bg-slate-100"}`}>
        
        <div className="flex justify-around items-center">
          <input
            type="checkbox"
            className="h-5 w-5"
            checked={todo.completed}
            onChange={() => toggleComplete(todo.id)}
          />
          
          <input
            type="text"
            className={`font-bold text-xl outline-none ${todo.completed ? "bg-[#c6e9a7]" : "bg-slate-100"}`}
            value={todoTitle}
            onChange={(e) => setTodoTitle(e.target.value)}
            readOnly={!isTodoEditable}
          />
        </div>

        <textarea
          className={`h-[220px] w-full text-lg overflow-y-scroll outline-none ${todo.completed ? "line-through bg-[#c6e9a7]" : "bg-slate-100"}`}
          value={todoMsg}
          onChange={(e) => setTodoMsg(e.target.value)}
          readOnly={!isTodoEditable}
        ></textarea>

        <div className="flex justify-around">
          <button
            disabled={todo.completed}
            onClick={() => {
              if (isTodoEditable) {
                edit();
              } else {
                setIsTodoEditable(true);
              }
            }}
            className={`bg-blue-500 px-6 py-3 rounded text-white hover:bg-blue-600 ${
              todo.completed ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isTodoEditable ? "Save" : "Edit"}
          </button>

          <button
            onClick={() => deleteTodo(todo.id)}
            className="bg-gray-500 px-4 py-3 rounded hover:bg-gray-600 text-white"
          >
            Delete
          </button>
        </div>

      </div>
  );
};

export default TodoItem;
