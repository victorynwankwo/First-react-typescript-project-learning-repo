import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./Slice.ts";

export const store = configureStore({
  reducer :{
     count:counterSlice
  }
})


export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;