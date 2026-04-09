import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "./store";
import {
  fetchAgents,
  fetchAgent,
  createAgent,
  updateAgent,
  updateAgentStatus,
  deleteAgent,
  changeAgentPassword,
} from "./pollingAgentsService";
import type {
  PollingAgent,
  PaginatedAgents,
  CreateAgentPayload,
  UpdateAgentPayload,
  AgentStatus,
} from "./pollingAgentsService";

interface PollingAgentsState {
  agents: PollingAgent[];
  selected: PollingAgent | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;
}

const initialState: PollingAgentsState = {
  agents: [],
  selected: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
  loading: false,
  actionLoading: false,
  error: null,
};

function getToken(state: RootState): string {
  const token = state.auth.accessToken;
  if (!token) throw new Error("Not authenticated");
  return token;
}

function rejectMsg(err: unknown) {
  return (err as Error).message ?? "Something went wrong.";
}

export const fetchAgentsThunk = createAsyncThunk(
  "pollingAgents/fetchAll",
  async ({ page, limit }: { page: number; limit: number }, { getState, rejectWithValue }) => {
    try {
      return await fetchAgents(getToken(getState() as RootState), page, limit);
    } catch (e) { return rejectWithValue(rejectMsg(e)); }
  }
);

export const fetchAgentThunk = createAsyncThunk(
  "pollingAgents/fetchOne",
  async (id: string, { getState, rejectWithValue }) => {
    try {
      return await fetchAgent(getToken(getState() as RootState), id);
    } catch (e) { return rejectWithValue(rejectMsg(e)); }
  }
);

export const createAgentThunk = createAsyncThunk(
  "pollingAgents/create",
  async (payload: CreateAgentPayload, { getState, rejectWithValue }) => {
    try {
      return await createAgent(getToken(getState() as RootState), payload);
    } catch (e) { return rejectWithValue(rejectMsg(e)); }
  }
);

export const updateAgentThunk = createAsyncThunk(
  "pollingAgents/update",
  async ({ id, payload }: { id: string; payload: UpdateAgentPayload }, { getState, rejectWithValue }) => {
    try {
      return await updateAgent(getToken(getState() as RootState), id, payload);
    } catch (e) { return rejectWithValue(rejectMsg(e)); }
  }
);

export const updateAgentStatusThunk = createAsyncThunk(
  "pollingAgents/updateStatus",
  async ({ id, status }: { id: string; status: AgentStatus }, { getState, rejectWithValue }) => {
    try {
      return await updateAgentStatus(getToken(getState() as RootState), id, status);
    } catch (e) { return rejectWithValue(rejectMsg(e)); }
  }
);

export const deleteAgentThunk = createAsyncThunk(
  "pollingAgents/delete",
  async (id: string, { getState, rejectWithValue }) => {
    try {
      await deleteAgent(getToken(getState() as RootState), id);
      return id;
    } catch (e) { return rejectWithValue(rejectMsg(e)); }
  }
);

export const changeAgentPasswordThunk = createAsyncThunk(
  "pollingAgents/changePassword",
  async (
    { id, oldPassword, newPassword, confirmPassword }: { id: string; oldPassword: string; newPassword: string; confirmPassword: string },
    { getState, rejectWithValue }
  ) => {
    try {
      await changeAgentPassword(getToken(getState() as RootState), id, oldPassword, newPassword, confirmPassword);
    } catch (e) { return rejectWithValue(rejectMsg(e)); }
  }
);

const pollingAgentsSlice = createSlice({
  name: "pollingAgents",
  initialState,
  reducers: {
    clearError(state) { state.error = null; },
    clearSelected(state) { state.selected = null; },
  },
  extraReducers: (builder) => {
    // fetchAll
    builder.addCase(fetchAgentsThunk.pending, (state) => { state.loading = true; state.error = null; });
    builder.addCase(fetchAgentsThunk.fulfilled, (state, { payload }: { payload: PaginatedAgents }) => {
      state.loading = false;
      state.agents = payload.data;
      state.total = payload.total;
      state.page = payload.page;
      state.limit = payload.limit;
      state.totalPages = payload.totalPages;
    });
    builder.addCase(fetchAgentsThunk.rejected, (state, { payload }) => { state.loading = false; state.error = payload as string; });

    // fetchOne
    builder.addCase(fetchAgentThunk.fulfilled, (state, { payload }) => { state.selected = payload; });

    // create
    builder.addCase(createAgentThunk.pending, (state) => { state.actionLoading = true; state.error = null; });
    builder.addCase(createAgentThunk.fulfilled, (state, { payload }) => {
      state.actionLoading = false;
      state.agents.unshift(payload);
      state.total += 1;
    });
    builder.addCase(createAgentThunk.rejected, (state, { payload }) => { state.actionLoading = false; state.error = payload as string; });

    // update
    builder.addCase(updateAgentThunk.pending, (state) => { state.actionLoading = true; state.error = null; });
    builder.addCase(updateAgentThunk.fulfilled, (state, { payload }) => {
      state.actionLoading = false;
      const idx = state.agents.findIndex((a) => a.id === payload.id);
      if (idx !== -1) state.agents[idx] = payload;
    });
    builder.addCase(updateAgentThunk.rejected, (state, { payload }) => { state.actionLoading = false; state.error = payload as string; });

    // updateStatus
    builder.addCase(updateAgentStatusThunk.pending, (state) => { state.actionLoading = true; state.error = null; });
    builder.addCase(updateAgentStatusThunk.fulfilled, (state, { payload }) => {
      state.actionLoading = false;
      const idx = state.agents.findIndex((a) => a.id === payload.id);
      if (idx !== -1) state.agents[idx] = payload;
    });
    builder.addCase(updateAgentStatusThunk.rejected, (state, { payload }) => { state.actionLoading = false; state.error = payload as string; });

    // delete
    builder.addCase(deleteAgentThunk.pending, (state) => { state.actionLoading = true; state.error = null; });
    builder.addCase(deleteAgentThunk.fulfilled, (state, { payload }) => {
      state.actionLoading = false;
      state.agents = state.agents.filter((a) => a.id !== payload);
      state.total -= 1;
    });
    builder.addCase(deleteAgentThunk.rejected, (state, { payload }) => { state.actionLoading = false; state.error = payload as string; });

    // changePassword
    builder.addCase(changeAgentPasswordThunk.pending, (state) => { state.actionLoading = true; state.error = null; });
    builder.addCase(changeAgentPasswordThunk.fulfilled, (state) => { state.actionLoading = false; });
    builder.addCase(changeAgentPasswordThunk.rejected, (state, { payload }) => { state.actionLoading = false; state.error = payload as string; });
  },
});

export const { clearError, clearSelected } = pollingAgentsSlice.actions;
export default pollingAgentsSlice.reducer;
