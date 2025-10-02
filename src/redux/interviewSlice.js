// src/redux/interviewSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentProfile: null,
  currentAnswers: [],
  inProgress: false,
  currentIndex: 0,
};

const interviewSlice = createSlice({
  name: "interview",
  initialState,
  reducers: {
    startInterview: (state, action) => {
      state.currentProfile = action.payload;
      state.currentAnswers = [];
      state.inProgress = true;
    },
    saveAnswer: (state, action) => {
      state.currentAnswers.push(action.payload.answer);
      state.currentIndex = action.payload.nextIndex;
    },
    resetInterview: (state) => {
      state.currentProfile = null;
      state.currentAnswers = [];
      state.inProgress = false;
      state.currentIndex = 0;
    },
    startInterview: (state, action) => {
      state.currentProfile = action.payload;
      state.currentAnswers = [];
      state.inProgress = true;
      state.currentIndex = 0;
    },
    finishInterview: (state) => {
      state.inProgress = false;
      state.currentIndex = 0;
    },
  },
});

export const { startInterview, saveAnswer, finishInterview, resetInterview } = interviewSlice.actions;
export default interviewSlice.reducer;
