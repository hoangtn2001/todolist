import { configureStore } from "@reduxjs/toolkit";

import fillterSlice from "../filtter/fillterSlice";
import todoSlice from "../todo/todoSlice";
export const store = configureStore({
    reducer: {
        todo: todoSlice,
        filter: fillterSlice,
    },
});