import { createSlice } from "@reduxjs/toolkit";
const initialState = {
        search: '',
        status: 'All',
        priority: [],
};
const filterSlice = createSlice({
    name: "filter",
    initialState,
    reducers:{
        searchFilterChange: (state, action) => {
            state.search = action.payload;
        },
        statusFilterChange: (state,action) => {
            state.status = action.payload;
        },
        priorFilterChange: (state, action) => {
            state.priority = action.payload;
        }
    }
});
export const {searchFilterChange, statusFilterChange, priorFilterChange} = filterSlice.actions;
export default filterSlice.reducer;
