import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";

export interface NavState {
  expand: boolean;
  sample: number;
}

const initialState: NavState = {
  expand: false,
  sample: 0,
};

export const navSlice = createSlice({
  name: "navBar",
  initialState,
  // The `reducers` field lets us define reducers and generate associated actions
  reducers: {
    // Use the PayloadAction type to declare the contents of `action.payload`
    expandNav: (state, action: PayloadAction<boolean>) => {
      // console.log(state);
      // console.log(action.payload);
      state.expand = action.payload;
    },
    sampleNav: (state, action: PayloadAction<boolean>) => {
      // console.log(state);
      // console.log(action.payload);
      state.sample += 1;
    },
  },
});

export const navFalg = (state: RootState) => state.navBar?.expand;

export const { expandNav } = navSlice.actions;

export default navSlice.reducer;
