import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "@/types/auth";

type AuthState = {
  user: User | null;
  token: string | null;
  status: "idle" | "loading" | "error";
};

const initialState: AuthState = {
  user: null,
  token: null,
  status: "idle",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart(state) {
      state.status = "loading";
    },
    loginSuccess(state, action: PayloadAction<{ user: User; token: string }>) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.status = "idle";
    },
    loginFailure(state) {
      state.status = "error";
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = "idle";
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout } =
  authSlice.actions;
export default authSlice.reducer;
