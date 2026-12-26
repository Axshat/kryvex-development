import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api/axiosInstance";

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

// User apne working / non_working wallet se business me fund bhejta hai
// values: { wallet_type: "working" | "non_working", amount: number }
export const transferToBusiness = createAsyncThunk(
  "tra/transferToBusiness",
  async ({ values }, thunkAPI) => {
    try {
      // Backend { values } nested payload expect karta hai
      const res = await api.post("/transfer/tobusiness", { values });

      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Transfer to business failed"),
      });
    }
  }
);

// Logged-in user ke wallet balances: { working, non_working, business }
export const getWalletBalance = createAsyncThunk(
  "tra/getWalletBalance",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/transfer/wallets");
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch wallet balance"),
      });
    }
  }
);

export const getTransfer = createAsyncThunk(
  "tran/getTransfer",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/transfer/list");
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch transfers"),
      });
    }
  }
);

// Logged-in user ki apni history (id token se)
export const getMyTransfer = createAsyncThunk(
  "tran/getMyTransfer",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/transfer/my");
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch transfers"),
      });
    }
  }
);

export const getTransferById = createAsyncThunk(
  "tran/getTransferById",
  async (user_id, thunkAPI) => {
    try {
      const res = await api.get(`/transfer/byid/${user_id}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch user transfers"),
      });
    }
  }
);

// ========================================
// INITIAL STATE
// ========================================

const initialState = {
  alltransfer: null,
  transfer: null,
  wallets: null,
  loading: false,
  error: null,
  message: null,
};

// ========================================
// SLICE
// ========================================

const transferSlice = createSlice({
  name: "transferSlice",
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
      // TRANSFER TO BUSINESS
      .addCase(transferToBusiness.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(transferToBusiness.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.message = action.payload?.message;
      })
      .addCase(transferToBusiness.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || "Transfer failed";
      })

      // GET WALLET BALANCE (loading flag nahi chheda, taaki form flicker na kare)
      .addCase(getWalletBalance.fulfilled, (state, action) => {
        state.wallets = action.payload?.wallets;
      })
      .addCase(getWalletBalance.rejected, (state, action) => {
        state.error = action.payload?.error || "Failed to fetch wallet balance";
      })

      // GET TRANSFERS
      .addCase(getTransfer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTransfer.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.alltransfer = action.payload?.alltransfer;
      })
      .addCase(getTransfer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || "Failed to fetch transfers";
      })

      // GET MY TRANSFER
      .addCase(getMyTransfer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyTransfer.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.transfer = action.payload?.transfer;
      })
      .addCase(getMyTransfer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || "Failed to fetch transfer";
      })

      // GET TRANSFER BY ID
      .addCase(getTransferById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTransferById.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.transfer = action.payload?.transfer;
      })
      .addCase(getTransferById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || "Failed to fetch transfer";
      });
  },
});

export const { clearErrors, clearMessage } = transferSlice.actions;

export default transferSlice.reducer;