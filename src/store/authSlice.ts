import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginWithPassword } from "./authService";
import type { AuthAccount, AuthTokens, LoginPayload } from "./authService";

const TOKEN_KEY = "auth_access_token";
const REFRESH_KEY = "auth_refresh_token";
const USER_KEY = "auth_user";

interface AuthState {
  user: AuthAccount | null;
  accessToken: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;
}

function loadPersistedAuth(): Pick<AuthState, "user" | "accessToken" | "refreshToken"> {
  try {
    return {
      user: JSON.parse(localStorage.getItem(USER_KEY) ?? "null"),
      accessToken: localStorage.getItem(TOKEN_KEY),
      refreshToken: localStorage.getItem(REFRESH_KEY),
    };
  } catch {
    return { user: null, accessToken: null, refreshToken: null };
  }
}

const initialState: AuthState = {
  ...loadPersistedAuth(),
  loading: false,
  error: null,
};

export const loginThunk = createAsyncThunk(
  "auth/login",
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      return await loginWithPassword(payload);
    } catch (err: unknown) {
      return rejectWithValue((err as Error).message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.error = null;
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(REFRESH_KEY);
      localStorage.removeItem(USER_KEY);
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.account;
        state.accessToken = action.payload.tokens.accessToken;
        state.refreshToken = action.payload.tokens.refreshToken;
        localStorage.setItem(TOKEN_KEY, action.payload.tokens.accessToken);
        localStorage.setItem(REFRESH_KEY, action.payload.tokens.refreshToken);
        localStorage.setItem(USER_KEY, JSON.stringify(action.payload.account));
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
