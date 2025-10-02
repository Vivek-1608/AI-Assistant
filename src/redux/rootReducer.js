// src/redux/rootReducer.js
import { combineReducers } from "@reduxjs/toolkit";
import interviewReducer from "./interviewSlice";
import candidatesReducer from "./candidatesSlice";

const rootReducer = combineReducers({
  interview: interviewReducer,
  candidates: candidatesReducer,
});

export default rootReducer;
