import React from 'react'
  import { useTodo } from "../context/TodoContext";  
  const ShowForm = () => {
    const { setFormVisible } = useTodo();
  return (
    <div>
        <button
        onClick={() => {
          setFormVisible((prev) => !prev);
        }}
        className=" fixed right-5 bottom-5 bg-slate-200 h-14 w-14 text-5xl rounded-full flex justify-center items-center pb-2.5 hover:rotate-180 cursor-pointer duration-500"
      >
        +
      </button>
    </div>
  )
}

export default ShowForm
