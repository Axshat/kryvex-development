import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api/axiosInstance";

// ================================
// Helpers
// ================================
const getErrorMessage = (error, fallback = "Request failed") => {
  const data = error?.response?.data;

  if (typeof data === "string") return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;

  return error?.message || fallback;
};

// ========================================
// ASYNC THUNKS (Axios instance)
// ========================================

// USER: apna display business (sirf read)
export const getMyDisplayBusiness = createAsyncThunk(
  "displayBusiness/getMy",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/display-business/my");
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch display business"),
      });
    }
  }
);

// ADMIN: kisi user ka display business set / update
export const setDisplayBusiness = createAsyncThunk(
  "displayBusiness/set",
  async ({ user_id, amount }, thunkAPI) => {
    try {
      const res = await api.post("/display-business/admin/set", {
        user_id,
        amount,
      });
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to save display business"),
      });
    }
  }
);

// ADMIN: saari list
export const getAllDisplayBusiness = createAsyncThunk(
  "displayBusiness/getAll",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/display-business/admin/all");
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch display business list"),
      });
    }
  }
);

// ADMIN: ek user ka display business
export const getUserDisplayBusiness = createAsyncThunk(
  "displayBusiness/getUser",
  async (user_id, thunkAPI) => {
    try {
      const res = await api.get(`/display-business/admin/${user_id}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch user display business"),
      });
    }
  }
);

// ========================================
// INITIAL STATE
// ========================================

const initialState = {
  myAmount: "0.00", // user ko dikhne wala amount
  list: [], // admin list
  singleAmount: null, // admin: ek user ka amount
  loading: false,
  error: null,
  message: null,
};

// ========================================
// SLICE
// ========================================

const displayBusinessSlice = createSlice({
  name: "displayBusiness",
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
      // GET MY (user)
      .addCase(getMyDisplayBusiness.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyDisplayBusiness.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.myAmount = action.payload.amount;
      })
      .addCase(getMyDisplayBusiness.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      })

      // SET (admin)
      .addCase(setDisplayBusiness.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(setDisplayBusiness.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.message = action.payload.message;
      })
      .addCase(setDisplayBusiness.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      })

      // GET ALL (admin)
      .addCase(getAllDisplayBusiness.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllDisplayBusiness.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.list = action.payload.data;
      })
      .addCase(getAllDisplayBusiness.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      })

      // GET ONE USER (admin)
      .addCase(getUserDisplayBusiness.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserDisplayBusiness.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.singleAmount = action.payload.amount;
      })
      .addCase(getUserDisplayBusiness.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      });
  },
});

export const { clearErrors, clearMessage } = displayBusinessSlice.actions;

export default displayBusinessSlice.reducer;