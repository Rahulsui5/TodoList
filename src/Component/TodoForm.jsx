import React, { useState } from "react";
import { useTodo } from "../context/TodoContext";

const TodoForm = () => {
  const { addTodo, formVisible, setFormVisible } = useTodo();
  const [todoMsg, setTodoMsg] = useState("");
  const [todoTitle, setTodoTitle] = useState("");

  const add = () => {
    if (!todoTitle.trim() || !todoMsg.trim()) return;

    addTodo({
      id: Date.now(),
      todoTitle: todoTitle.trim(),
      todoMsg: todoMsg.trim(),
      completed: false,
    });

    setTodoMsg("");
    setTodoTitle("");
    setFormVisible(false);  // Close form after successful add
  };

  return (
    <div className={`w-screen h-fit mb-10 ${formVisible ? "flex" : "hidden"} justify-center`}>
      <div className="bg-slate-100 h-fit w-[60vw] rounded-md text-gray-600 shadow-xl z-10 px-5">
        
        <div className="flex justify-around items-center border-b border-black py-3 font-bold text-lg">
          <h1>Add a new Task</h1>
          <button
            className="text-5xl rotate-45 hover:text-red-500"
            onClick={() => setFormVisible(false)}
          >
            +
          </button>
        </div>

        <div className="flex flex-col justify-center mt-3">
          <label className="font-bold text-lg text-gray-600">Title</label>
          <input
            type="text"
            value={todoTitle}
            onChange={(e) => setTodoTitle(e.target.value)}
            className="border rounded-md p-4"
            placeholder="Enter Your Task Title"
          />

          <label className="font-bold text-lg text-gray-600 mt-3">Description</label>
          <textarea
            value={todoMsg}
            onChange={(e) => setTodoMsg(e.target.value)}
            className="p-4 border rounded-md"
            rows={3}
            placeholder="Enter Your Today Task"
          ></textarea>

          <div className="w-full flex justify-center">
            <button
              className="w-[50vw] bg-blue-400 hover:bg-blue-500 text-white font-bold text-lg my-3 rounded-md mt-2 p-2"
              onClick={add}
            >
              Add Task
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TodoForm;
