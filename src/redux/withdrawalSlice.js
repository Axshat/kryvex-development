import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api/axiosInstance";

const getErrorMessage = (error, fallback = "Request failed") => {
  const data = error?.response?.data;
  if (typeof data === "string") return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;
  return error?.message || fallback;
};

// Common thunk: request chalao, error message ek jaisa do
const makeThunk = (type, request, fallback) =>
  createAsyncThunk(type, async (arg, thunkAPI) => {
    try {
      const res = await request(arg);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error, fallback));
    }
  });

export const addWithdrawal = makeThunk(
  "withdrawal/add",
  ({ values }) => api.post("/withdrawalrequest/add", values),
  "Withdrawal request failed"
);

export const addROIWithdrawal = makeThunk(
  "withdrawal/addROI",
  ({ values }) => api.post("/withdrawalrequest/add/roiwithdrawal", values),
  "ROI withdrawal request failed"
);

export const WithdrawalPrinciple = makeThunk(
  "withdrawal/principle",
  ({ values }) => api.post("/withdrawalrequest/add/principle", values),
  "Principle withdrawal request failed"
);

export const getAllWithdrawal = makeThunk(
  "withdrawal/getAll",
  () => api.get("/withdrawalrequest/list"),
  "Failed to fetch withdrawals"
);

export const getAllWithdrawalByid = makeThunk(
  "withdrawal/getById",
  () => api.get("/withdrawalrequest/by"),
  "Failed to fetch user withdrawals"
);

export const deleteWithdrawal = createAsyncThunk(
  "withdrawal/delete",
  async (id, thunkAPI) => {
    try {
      const res = await api.delete(`/withdrawalrequest/${id}`);
      return { Id: id, message: res.data?.message };
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to delete withdrawal"));
    }
  }
);

export const updateWithdrawal = makeThunk(
  "withdrawal/update",
  ({ id, status, amount, user_id }) =>
    api.put(`/withdrawalrequest/${id}`, { status, amount, user_id }),
  "Failed to update withdrawal"
);

export const updateROIWithdrawal = makeThunk(
  "withdrawal/updateROI",
  ({ id, status, amount, user_id }) =>
    api.put(`/withdrawalrequest/update/roi/${id}`, { status, amount, user_id }),
  "Failed to update ROI withdrawal"
);

export const updatePrincipleWithdrawal = makeThunk(
  "withdrawal/updatePrinciple",
  ({ id, status, amount, user_id }) =>
    api.put(`/withdrawalrequest/update/principle/${id}`, { status, amount, user_id }),
  "Failed to update principle withdrawal"
);

export const debitAmount = makeThunk(
  "withdrawal/debit",
  (values) => api.post("/withdrawalrequest/debit", values),
  "Failed to debit amount"
);

// Upline transactions: user apni income dekhe
export const getUplineTransactions = makeThunk(
  "withdrawal/getUplineTransactions",
  ({ page = 1, limit = 20 } = {}) =>
    api.get("/withdrawalrequest/upline-transactions", { params: { page, limit } }),
  "Failed to fetch upline transactions"
);

// Upline transactions: admin sab dekhe
export const getAllUplineTransactions = makeThunk(
  "withdrawal/getAllUplineTransactions",
  ({ page = 1, limit = 20 } = {}) =>
    api.get("/withdrawalrequest/upline-transactions/all", { params: { page, limit } }),
  "Failed to fetch all upline transactions"
);

const initialState = {
  allwithdrawal: null,
  singleWithdrawal: null,
  uplineTransactions: null,
  uplineMeta: null,
  allUplineTransactions: null,
  allUplineMeta: null,
  loading: false,
  error: null,
  message: null,
  success: false,
};

const getMeta = ({ total, totalAmount, lastPage }) => ({ total, totalAmount, lastPage });

const withdrawalSlice = createSlice({
  name: "withdrawal",
  initialState,
  reducers: {
    clearErrors: (state) => { state.error = null; },
    clearMessage: (state) => { state.message = null; },
    resetWithdrawalState: (state) => {
      state.loading = false;
      state.error = null;
      state.message = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    // pending / rejected sab mein ek jaisa hai
    const handle = (thunk, onSuccess, { resetSuccess, resetMessage } = {}) => {
      builder
        .addCase(thunk.pending, (state) => {
          state.loading = true;
          state.error = null;
          if (resetSuccess) state.success = false;
          if (resetMessage) state.message = null;
        })
        .addCase(thunk.fulfilled, (state, action) => {
          state.loading = false;
          onSuccess(state, action.payload);
        })
        .addCase(thunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload;
          if (resetSuccess) state.success = false;
        });
    };

    const setMessage = (state, payload) => { state.message = payload.message; };

    const submitted = (fallback) => (state, payload) => {
      state.success = true;
      state.message = payload.message || fallback;
    };

    handle(getAllWithdrawal, (state, p) => { state.allwithdrawal = p.allwithdrawal; });
    handle(getAllWithdrawalByid, (state, p) => { state.singleWithdrawal = p.singleWithdrawal; });
    handle(deleteWithdrawal, (state, p) => {
      state.message = p.message;
      state.allwithdrawal = state.allwithdrawal?.filter((u) => u.id !== p.Id);
    });

    handle(updateWithdrawal, setMessage);
    handle(updateROIWithdrawal, setMessage);
    handle(updatePrincipleWithdrawal, setMessage);
    handle(debitAmount, setMessage);

    handle(addWithdrawal, submitted("Withdrawal request submitted successfully"),
      { resetSuccess: true, resetMessage: true });
    handle(addROIWithdrawal, submitted("ROI withdrawal request submitted successfully"),
      { resetSuccess: true, resetMessage: true });
    handle(WithdrawalPrinciple, submitted("Principle withdrawal request submitted successfully"),
      { resetSuccess: true });

    handle(getUplineTransactions, (state, p) => {
      state.uplineTransactions = p.uplineTransactions;
      state.uplineMeta = getMeta(p);
    });
    handle(getAllUplineTransactions, (state, p) => {
      state.allUplineTransactions = p.uplineTransactions;
      state.allUplineMeta = getMeta(p);
    });
  },
});

export const { clearErrors, clearMessage, resetWithdrawalState } = withdrawalSlice.actions;

export default withdrawalSlice.reducer;