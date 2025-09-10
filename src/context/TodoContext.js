import { createContext, useContext } from "react";
const TodoContext=createContext()
export const useTodo=()=>{
    return useContext(TodoContext)
}
export const TodoContextProvider=TodoContext.Provider
export default TodoContext