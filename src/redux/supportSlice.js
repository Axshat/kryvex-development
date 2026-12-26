import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api/axiosInstance";

const getErrorMessage = (error, fallback = "Request failed") => {
  const data = error?.response?.data;
  if (typeof data === "string") return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;
  return error?.message || fallback;
};

export const addSupport = createAsyncThunk(
  "staff/addSupport",
  async ({ values }, thunkAPI) => {
    try {
      const res = await api.post("/api/v1/support/add", values);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to add support"),
      });
    }
  }
);

export const getAllSupport = createAsyncThunk(
  "staff/getAllSupport",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/api/v1/support/list");
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch supports"),
      });
    }
  }
);

export const getSingleSupport = createAsyncThunk(
  "staff/getSingleSupport",
  async (user_id, thunkAPI) => {
    try {
      const res = await api.get(`/api/v1/support/by/${user_id}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to fetch single support"),
      });
    }
  }
);

export const deleteSupport = createAsyncThunk(
  "staff/deleteSupport",
  async (id, thunkAPI) => {
    try {
      const res = await api.delete(`/api/v1/support/${id}`);
      return { Id: id, message: res.data?.message };
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to delete support"),
      });
    }
  }
);

export const updateSupport = createAsyncThunk(
  "student/updateSupport",
  async ({ id, updatedData }, thunkAPI) => {
    try {
      const res = await api.put(`/api/v1/support/${id}`, updatedData);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(error, "Failed to update support"),
      });
    }
  }
);

const initialState = {
  allsupport: null,
  singlesupport: null,
  loading: false,
  error: null,
  message: null,
};

const supportSlice = createSlice({
  name: "allsupport",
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
      .addCase(getAllSupport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllSupport.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.allsupport = action.payload.allsupport;
      })
      .addCase(getAllSupport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      })

      .addCase(getSingleSupport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSingleSupport.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.singlesupport = action.payload.singlesupport;
      })
      .addCase(getSingleSupport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      })

      .addCase(deleteSupport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteSupport.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.message = action.payload.message;
        state.allsupport = state.allsupport?.filter(
          (u) => u.id !== action.payload.Id
        );
      })
      .addCase(deleteSupport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      })

      .addCase(updateSupport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSupport.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.message = action.payload.message;
      })
      .addCase(updateSupport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      })

      .addCase(addSupport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addSupport.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.message = action.payload.message;
      })
      .addCase(addSupport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error;
      });
  },
});

export const { clearErrors, clearMessage } = supportSlice.actions;
export default supportSlice.reducer;