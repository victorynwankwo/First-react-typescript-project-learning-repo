
import { createSlice, current } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface StateValue{
    value:number
}
const initialState:StateValue = {
  value: 0,
};

export const counterSlice = createSlice({
  name: 'counter', 
  initialState,    
  reducers: {      
    increment: (state) => {
        state.value += 1
               console.log ("state",current(state))
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action:PayloadAction<number>) => {
      state.value += action.payload;
      console.log("payload", action.payload);
    }
  }
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;

export default counterSlice.reducer;
