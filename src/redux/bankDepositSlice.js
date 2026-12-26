import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api/axiosInstance";

const getErrorMessage = (error, fallback = "Request failed") => {
  const data = error?.response?.data;
  if (typeof data === "string") return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;
  return error?.message || fallback;
};

// Create payment link / pending check
export const createBankDeposit = createAsyncThunk(
  "bankDeposit/create",
  async ({ amount }, thunkAPI) => {
    try {
      const res = await api.post("/bank-deposit/create", { amount });
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to create deposit"),
      });
    }
  }
);

// User apni history dekhe
export const getMyBankDeposits = createAsyncThunk(
  "bankDeposit/getMyDeposits",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/bank-deposit/my");
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch deposits"),
      });
    }
  }
);

const initialState = {
  deposits: [],
  pendingDeposit: null, // active pending deposit info
  paymentUrl: null,     // open karne wala URL
  loading: false,
  error: null,
  message: null,
};

const bankDepositSlice = createSlice({
  name: "bankDeposit",
  initialState,
  reducers: {
    clearErrors: (state) => { state.error = null; },
    clearMessage: (state) => { state.message = null; },
    clearPaymentUrl: (state) => { state.paymentUrl = null; },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createBankDeposit.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBankDeposit.fulfilled, (state, action) => {
        state.loading = false;
        state.paymentUrl = action.payload.deposit?.razorpay_link_url || null;
        state.pendingDeposit = action.payload.deposit || null;
        state.message = action.payload.message;
      })
      .addCase(createBankDeposit.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      })

      // GET MY DEPOSITS
      .addCase(getMyBankDeposits.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyBankDeposits.fulfilled, (state, action) => {
        state.loading = false;
        state.deposits = action.payload.deposits || [];

        //  Active pending deposit check — frontend ke liye
        const pending = action.payload.deposits?.find(
          (d) => d.status === "pending" && new Date(d.expires_at) > new Date()
        );
        state.pendingDeposit = pending || null;
      })
      .addCase(getMyBankDeposits.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      });
  },
});

export const { clearErrors, clearMessage, clearPaymentUrl } = bankDepositSlice.actions;
export default bankDepositSlice.reducer;