import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from '../services/api/axiosInstance';

// -------- Thunks --------

// ✅ ADMIN — CTO ke current pending pool + achievers ki list
export const getCTOAchievers = createAsyncThunk(
  "ttoCto/getCTOAchievers",
  async (_, thunkAPI) => {
    try {
      const { data } = await api.get(`/tto-cto/cto/achievers`);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: error.response?.data?.message || error.message,
      });
    }
  }
);

// ✅ ADMIN — CTO fund ko selected user_ids me equally distribute kare
export const distributeCTOFund = createAsyncThunk(
  "ttoCto/distributeCTOFund",
  async (user_ids, thunkAPI) => {
    try {
      const { data } = await api.post(`/tto-cto/cto/distribute`, { user_ids });
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: error.response?.data?.message || error.message,
      });
    }
  }
);

// ✅ ADMIN — Manual trigger (normally daily cron se hi chalta hai)
export const calculateCTO = createAsyncThunk(
  "ttoCto/calculateCTO",
  async (_, thunkAPI) => {
    try {
      const { data } = await api.post(`/tto-cto/calculate`);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: error.response?.data?.message || error.message,
      });
    }
  }
);

// ✅ ADMIN — CTO ki poori history (saare mahino ke pools + achievers)
export const getCTOHistory = createAsyncThunk(
  "ttoCto/getCTOHistory",
  async (_, thunkAPI) => {
    try {
      const { data } = await api.get(`/tto-cto/cto/history`);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: error.response?.data?.message || error.message,
      });
    }
  }
);

// -------- Initial State --------
const initialState = {
  ctoPool: null,
  ctoAchievers: null,
  ctoHistory: null,
  loading: false,
  error: null,
  message: null,
};

// -------- Slice --------
const ttoCtoSlice = createSlice({
  name: "ttoCto",
  initialState,
  reducers: {
    clearErrors: (state) => {
      state.error = null;
    },
    clearMessage: (state) => {
      state.message = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // getCTOAchievers
      .addCase(getCTOAchievers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCTOAchievers.fulfilled, (state, action) => {
        state.loading = false;
        state.ctoPool = action.payload.pool;
        state.ctoAchievers = action.payload.achievers;
      })
      .addCase(getCTOAchievers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.error;
      })

      // distributeCTOFund
      .addCase(distributeCTOFund.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(distributeCTOFund.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
        state.ctoPool = null;
        state.ctoAchievers = null;
      })
      .addCase(distributeCTOFund.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || "CTO distribution failed";
      })

      // calculateCTO — manual trigger
      .addCase(calculateCTO.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(calculateCTO.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
      })
      .addCase(calculateCTO.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || "Calculation failed";
      })

      // getCTOHistory
      .addCase(getCTOHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCTOHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.ctoHistory = action.payload.history;
      })
      .addCase(getCTOHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.error;
      });
  },
});

export const { clearErrors, clearMessage } = ttoCtoSlice.actions;

export const selectCTOAchievers = (state) => state.ttoCto.ctoAchievers;
export const selectCTOPool = (state) => state.ttoCto.ctoPool;
export const selectCTOHistory = (state) => state.ttoCto.ctoHistory;

export default ttoCtoSlice.reducer;