import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RootState } from './store';
import { fetchProfile, updateProfile, changePassword } from './profileService';
import type { AdminProfile, UpdateProfilePayload, ChangePasswordPayload } from './profileService';

interface ProfileState {
  profile: AdminProfile | null;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;
}

const initialState: ProfileState = {
  profile: null,
  loading: false,
  actionLoading: false,
  error: null,
};

function getToken(state: RootState): string {
  const token = state.auth.accessToken;
  if (!token) throw new Error('Not authenticated');
  return token;
}

function rejectMsg(err: unknown) {
  return (err as Error).message ?? 'Something went wrong.';
}

export const fetchProfileThunk = createAsyncThunk(
  'profile/fetch',
  async (_, { getState, rejectWithValue }) => {
    try {
      return await fetchProfile(getToken(getState() as RootState));
    } catch (e) { return rejectWithValue(rejectMsg(e)); }
  }
);

export const updateProfileThunk = createAsyncThunk(
  'profile/update',
  async (payload: UpdateProfilePayload, { getState, rejectWithValue }) => {
    try {
      await updateProfile(getToken(getState() as RootState), payload);
      return await fetchProfile(getToken(getState() as RootState));
    } catch (e) { return rejectWithValue(rejectMsg(e)); }
  }
);

export const changePasswordThunk = createAsyncThunk(
  'profile/changePassword',
  async (payload: ChangePasswordPayload, { getState, rejectWithValue }) => {
    try {
      await changePassword(getToken(getState() as RootState), payload);
    } catch (e) { return rejectWithValue(rejectMsg(e)); }
  }
);

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    clearError(state) { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfileThunk.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProfileThunk.fulfilled, (state, { payload }) => { state.loading = false; state.profile = payload; })
      .addCase(fetchProfileThunk.rejected, (state, { payload }) => { state.loading = false; state.error = payload as string; })

      .addCase(updateProfileThunk.pending, (state) => { state.actionLoading = true; state.error = null; })
      .addCase(updateProfileThunk.fulfilled, (state, { payload }) => { state.actionLoading = false; state.profile = payload; })
      .addCase(updateProfileThunk.rejected, (state, { payload }) => { state.actionLoading = false; state.error = payload as string; })

      .addCase(changePasswordThunk.pending, (state) => { state.actionLoading = true; state.error = null; })
      .addCase(changePasswordThunk.fulfilled, (state) => { state.actionLoading = false; })
      .addCase(changePasswordThunk.rejected, (state, { payload }) => { state.actionLoading = false; state.error = payload as string; });
  },
});

export const { clearError } = profileSlice.actions;
export default profileSlice.reducer;
