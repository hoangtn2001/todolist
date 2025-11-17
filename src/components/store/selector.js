import { createSelector } from "@reduxjs/toolkit";
export const searchByText = (state) => state.filter.search;
export const searchByCheck = (state) => state.filter.status;
export const searchByPri = (state) => state.filter.priority;
export const todoList = (state) => state.todo;

export const todoListLast = createSelector(
    searchByCheck,searchByPri,searchByText,todoList,
    (searchC, searchP, searchT, todoL) => {
        searchP = searchP.map((item) => item.value);
        return todoL.todolist.filter((todo)=>{
            if(searchC === "All"){
                return searchP.length ? todo.name.includes(searchT) && searchP.includes(todo.priority)
                :todo.name.includes(searchT);
            }
            return (
                todo.name.includes(searchT) 
                && (searchC === "complete" ? todo.completed === true : todo.completed === false)
                && (searchP.length ? searchP.includes(todo.priority) : true)
            );
        });
});