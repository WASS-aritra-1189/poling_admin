import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import pollingAgentsReducer from "./pollingAgentsSlice";
import profileReducer from "./profileSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    pollingAgents: pollingAgentsReducer,
    profile: profileReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
