import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../services/api/axiosInstance";

export const makeTrade = createAsyncThunk(
  "roi/updateIncome",
  async ({ pair }, { rejectWithValue }) => { // receive pair from component
    try {
      const response = await axios.post(`/referral/admin/distribute-roi`, { pair }); // send pair to backend
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const tradeSlice = createSlice({
  name: "trade",
  initialState: {
    loading: false,
    message: "",
    error: "",
  },
  reducers: {
    // reset all state values to default
    resetState: (state) => {
      state.loading = false;
      state.message = "";
      state.error = "";
    },
  },
  extraReducers: (builder) => {
    builder
      // trade request started
      .addCase(makeTrade.pending, (state) => {
        state.loading = true;
        state.message = "";
        state.error = "";
      })
      // trade request successful
      .addCase(makeTrade.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload?.message || "ROI Distribution Successful!";
        state.error = "";
      })
      // trade request failed
      .addCase(makeTrade.rejected, (state, action) => {
        state.loading = false;
        state.message = "";
        state.error = action.payload?.message || "ROI Distribution Failed!";
      });
  },
});

export const { resetState } = tradeSlice.actions;
export default tradeSlice.reducer;