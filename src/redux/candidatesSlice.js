// src/redux/candidatesSlice.js
import { createSlice } from "@reduxjs/toolkit";

const candidatesSlice = createSlice({
  name: "candidates",
  initialState: {
    list: [],
  },
  reducers: {
    addCandidate: (state, action) => {
      state.list.push(action.payload);
    },
    deleteCandidate: (state, action) => {
      state.list = state.list.filter((_, index) => index !== action.payload);
    },
  },
});

export const { addCandidate, deleteCandidate } = candidatesSlice.actions;
export default candidatesSlice.reducer;
