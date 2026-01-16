import { createSlice } from "@reduxjs/toolkit";
const todoslice = createSlice({
  name : "todos",
  initialState : [],
  reducers : {
    addTodo : (state,action)=>{
      state.push({
        id : Date.now(),
        text :action.payload,
        completed : false
      })
    },
    deleteTodo : (state,action)=>{
      return state.filter(todo => todo.id !== action.payload)
    },
    editTodo : (state,action)=>{
      const {id , newText} = action.payload
      const todo = state.find(todo => todo.id === id)
      if(todo){
        todo.text = newText
      }
    }
  }
})

export const {addTodo , deleteTodo , editTodo} = todoslice.actions
export default todoslice.reducer
