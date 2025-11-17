import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    filters : {
        search: '',
        status: 'All',
        priority: [],
    },
    todolist : [
        {id: 1, name : "learn js", completed: false, priority: 'Medium'},
        {id: 2, name : "play game", completed: true, priority: 'Low'},
        {id: 3, name : "listen to music", completed: false, priority: 'Hight'},
        {id: 4, name : "read book", completed: true, priority: 'Medium'}
    ]
};
const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers:{
        addTodo: (state, action) =>{
            state.todolist.push(action.payload);
        },
        toggleTodoStatus: (state, action) => {
            const currentTodo = state.todolist.find(todo => todo.id === action.payload);
            currentTodo.completed = !currentTodo.completed;
        }
    }
});
export const {addTodo, toggleTodoStatus} = todoSlice.actions;
export default todoSlice.reducer;
