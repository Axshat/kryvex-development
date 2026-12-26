// // import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// // import api from "../api/axiosInstance";

// // const getErrorMessage = (error, fallback = "Request failed") => {
// //   const data = error?.response?.data;
// //   if (typeof data === "string") return data;
// //   if (data?.message) return data.message;
// //   if (data?.error) return data.error;
// //   return error?.message || fallback;
// // };

// // // ✅ GET Bank Details
// // export const fetchBankDetails = createAsyncThunk(
// //   "bankDetails/fetch",
// //   async (_, thunkAPI) => {
// //     try {
// //       const res = await api.get("/bank-details");
// //       return res.data;
// //     } catch (error) {
// //       return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to fetch bank details"));
// //     }
// //   }
// // );

// // // ✅ ADD Bank Details
// // export const addBankDetails = createAsyncThunk(
// //   "bankDetails/add",
// //   async (values, thunkAPI) => {
// //     try {
// //       const res = await api.post("/bank-details", values);
// //       return res.data;
// //     } catch (error) {
// //       return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to add bank details"));
// //     }
// //   }
// // );

// // // ✅ UPDATE Bank Details
// // export const updateBankDetails = createAsyncThunk(
// //   "bankDetails/update",
// //   async (values, thunkAPI) => {
// //     try {
// //       const res = await api.put("/bank-details", values);
// //       return res.data;
// //     } catch (error) {
// //       return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to update bank details"));
// //     }
// //   }
// // );

// // // ✅ DELETE Bank Details
// // export const deleteBankDetails = createAsyncThunk(
// //   "bankDetails/delete",
// //   async (_, thunkAPI) => {
// //     try {
// //       const res = await api.delete("/bank-details");
// //       return res.data;
// //     } catch (error) {
// //       return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to delete bank details"));
// //     }
// //   }
// // );

// // const initialState = {
// //   data: null,
// //   loading: false,
// //   saving: false,
// //   deleting: false,
// //   error: null,
// //   message: null,
// // };

// // const bankDetailsSlice = createSlice({
// //   name: "bankDetails",
// //   initialState,
// //   reducers: {
// //     clearErrors: (state) => { state.error = null; },
// //     clearMessage: (state) => { state.message = null; },
// //   },
// //   extraReducers: (builder) => {
// //     builder
// //       // FETCH
// //       .addCase(fetchBankDetails.pending, (state) => { state.loading = true; state.error = null; })
// //       .addCase(fetchBankDetails.fulfilled, (state, action) => {
// //         state.loading = false;
// //         state.data = action.payload.data;
// //       })
// //       .addCase(fetchBankDetails.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

// //       // ADD
// //       .addCase(addBankDetails.pending, (state) => { state.saving = true; state.error = null; state.message = null; })
// //       .addCase(addBankDetails.fulfilled, (state, action) => {
// //         state.saving = false;
// //         state.message = action.payload.message;
// //       })
// //       .addCase(addBankDetails.rejected, (state, action) => { state.saving = false; state.error = action.payload; })

// //       // UPDATE
// //       .addCase(updateBankDetails.pending, (state) => { state.saving = true; state.error = null; state.message = null; })
// //       .addCase(updateBankDetails.fulfilled, (state, action) => {
// //         state.saving = false;
// //         state.message = action.payload.message;
// //       })
// //       .addCase(updateBankDetails.rejected, (state, action) => { state.saving = false; state.error = action.payload; })

// //       // DELETE
// //       .addCase(deleteBankDetails.pending, (state) => { state.deleting = true; state.error = null; state.message = null; })
// //       .addCase(deleteBankDetails.fulfilled, (state, action) => {
// //         state.deleting = false;
// //         state.data = null;
// //         state.message = action.payload.message;
// //       })
// //       .addCase(deleteBankDetails.rejected, (state, action) => { state.deleting = false; state.error = action.payload; });
// //   },
// // });

// // export const { clearErrors, clearMessage } = bankDetailsSlice.actions;
// // export default bankDetailsSlice.reducer;




// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "../api/axiosInstance";

// const getErrorMessage = (error, fallback = "Request failed") => {
//   const data = error?.response?.data;
//   if (typeof data === "string") return data;
//   if (data?.message) return data.message;
//   if (data?.error) return data.error;
//   return error?.message || fallback;
// };

// // ✅ GET Bank Details
// export const fetchBankDetails = createAsyncThunk(
//   "bankDetails/fetch",
//   async (_, thunkAPI) => {
//     try {
//       const res = await api.get("/bank-details");
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to fetch bank details"));
//     }
//   }
// );

// // ✅ ADD Bank Details
// export const addBankDetails = createAsyncThunk(
//   "bankDetails/add",
//   async (values, thunkAPI) => {
//     try {
//       const res = await api.post("/bank-details", values);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to add bank details"));
//     }
//   }
// );

// // ✅ UPDATE Bank Details
// export const updateBankDetails = createAsyncThunk(
//   "bankDetails/update",
//   async (values, thunkAPI) => {
//     try {
//       const res = await api.put("/bank-details", values);
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to update bank details"));
//     }
//   }
// );

// // ✅ DELETE Bank Details
// export const deleteBankDetails = createAsyncThunk(
//   "bankDetails/delete",
//   async (_, thunkAPI) => {
//     try {
//       const res = await api.delete("/bank-details");
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to delete bank details"));
//     }
//   }
// );

// // ✅ ADMIN — GET All Users' Bank Details
// export const fetchAllBankDetails = createAsyncThunk(
//   "bankDetails/fetchAll",
//   async (_, thunkAPI) => {
//     try {
//       const res = await api.get("/bank-details/admin");
//       return res.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to fetch all bank details"));
//     }
//   }
// );

// const initialState = {
//   data: null,
//   allBankDetails: [],
//   loading: false,
//   allLoading: false,
//   saving: false,
//   deleting: false,
//   error: null,
//   message: null,
// };

// const bankDetailsSlice = createSlice({
//   name: "bankDetails",
//   initialState,
//   reducers: {
//     clearErrors: (state) => { state.error = null; },
//     clearMessage: (state) => { state.message = null; },
//   },
//   extraReducers: (builder) => {
//     builder
//       // FETCH
//       .addCase(fetchBankDetails.pending, (state) => { state.loading = true; state.error = null; })
//       .addCase(fetchBankDetails.fulfilled, (state, action) => {
//         state.loading = false;
//         state.data = action.payload.data;
//       })
//       .addCase(fetchBankDetails.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

//       // ADD
//       .addCase(addBankDetails.pending, (state) => { state.saving = true; state.error = null; state.message = null; })
//       .addCase(addBankDetails.fulfilled, (state, action) => {
//         state.saving = false;
//         state.message = action.payload.message;
//       })
//       .addCase(addBankDetails.rejected, (state, action) => { state.saving = false; state.error = action.payload; })

//       // UPDATE
//       .addCase(updateBankDetails.pending, (state) => { state.saving = true; state.error = null; state.message = null; })
//       .addCase(updateBankDetails.fulfilled, (state, action) => {
//         state.saving = false;
//         state.message = action.payload.message;
//       })
//       .addCase(updateBankDetails.rejected, (state, action) => { state.saving = false; state.error = action.payload; })

//       // DELETE
//       .addCase(deleteBankDetails.pending, (state) => { state.deleting = true; state.error = null; state.message = null; })
//       .addCase(deleteBankDetails.fulfilled, (state, action) => {
//         state.deleting = false;
//         state.data = null;
//         state.message = action.payload.message;
//       })
//       .addCase(deleteBankDetails.rejected, (state, action) => { state.deleting = false; state.error = action.payload; })

//       // ADMIN FETCH ALL
//       .addCase(fetchAllBankDetails.pending, (state) => { state.allLoading = true; state.error = null; })
//       .addCase(fetchAllBankDetails.fulfilled, (state, action) => {
//         state.allLoading = false;
//         state.allBankDetails = action.payload.allBankDetails || [];
//       })
//       .addCase(fetchAllBankDetails.rejected, (state, action) => { state.allLoading = false; state.error = action.payload; });
//   },
// });

// export const { clearErrors, clearMessage } = bankDetailsSlice.actions;
// export default bankDetailsSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api/axiosInstance";

const getErrorMessage = (error, fallback = "Request failed") => {
  const data = error?.response?.data;
  if (typeof data === "string") return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;
  return error?.message || fallback;
};

// ✅ GET Bank Details
export const fetchBankDetails = createAsyncThunk(
  "bankDetails/fetch",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/bank-details");
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to fetch bank details"));
    }
  }
);

// ✅ ADD Bank Details
export const addBankDetails = createAsyncThunk(
  "bankDetails/add",
  async (values, thunkAPI) => {
    try {
      const res = await api.post("/bank-details", values);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to add bank details"));
    }
  }
);

// ✅ UPDATE Bank Details
export const updateBankDetails = createAsyncThunk(
  "bankDetails/update",
  async (values, thunkAPI) => {
    try {
      const res = await api.put("/bank-details", values);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to update bank details"));
    }
  }
);

// ✅ DELETE Bank Details
export const deleteBankDetails = createAsyncThunk(
  "bankDetails/delete",
  async (_, thunkAPI) => {
    try {
      const res = await api.delete("/bank-details");
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to delete bank details"));
    }
  }
);

// ✅ ADMIN — GET All Users' Bank Details
export const fetchAllBankDetails = createAsyncThunk(
  "bankDetails/fetchAll",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/bank-details/admin");
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to fetch all bank details"));
    }
  }
);

// ✅ ADMIN — UPDATE any user's Bank Details
export const adminUpdateBankDetails = createAsyncThunk(
  "bankDetails/adminUpdate",
  async ({ userId, values }, thunkAPI) => {
    try {
      const res = await api.put(`/bank-details/admin/${userId}`, values);
      return { userId, values, ...res.data };
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to update bank details"));
    }
  }
);

// ✅ ADMIN — DELETE any user's Bank Details
export const adminDeleteBankDetails = createAsyncThunk(
  "bankDetails/adminDelete",
  async (userId, thunkAPI) => {
    try {
      const res = await api.delete(`/bank-details/admin/${userId}`);
      return { userId, ...res.data };
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error, "Failed to delete bank details"));
    }
  }
);

const initialState = {
  data: null,
  allBankDetails: [],
  loading: false,
  allLoading: false,
  saving: false,
  deleting: false,
  error: null,
  message: null,
};

const bankDetailsSlice = createSlice({
  name: "bankDetails",
  initialState,
  reducers: {
    clearErrors: (state) => { state.error = null; },
    clearMessage: (state) => { state.message = null; },
  },
  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchBankDetails.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchBankDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
      })
      .addCase(fetchBankDetails.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // ADD
      .addCase(addBankDetails.pending, (state) => { state.saving = true; state.error = null; state.message = null; })
      .addCase(addBankDetails.fulfilled, (state, action) => {
        state.saving = false;
        state.message = action.payload.message;
      })
      .addCase(addBankDetails.rejected, (state, action) => { state.saving = false; state.error = action.payload; })

      // UPDATE
      .addCase(updateBankDetails.pending, (state) => { state.saving = true; state.error = null; state.message = null; })
      .addCase(updateBankDetails.fulfilled, (state, action) => {
        state.saving = false;
        state.message = action.payload.message;
      })
      .addCase(updateBankDetails.rejected, (state, action) => { state.saving = false; state.error = action.payload; })

      // DELETE
      .addCase(deleteBankDetails.pending, (state) => { state.deleting = true; state.error = null; state.message = null; })
      .addCase(deleteBankDetails.fulfilled, (state, action) => {
        state.deleting = false;
        state.data = null;
        state.message = action.payload.message;
      })
      .addCase(deleteBankDetails.rejected, (state, action) => { state.deleting = false; state.error = action.payload; })

      // ADMIN FETCH ALL
      .addCase(fetchAllBankDetails.pending, (state) => { state.allLoading = true; state.error = null; })
      .addCase(fetchAllBankDetails.fulfilled, (state, action) => {
        state.allLoading = false;
        state.allBankDetails = action.payload.allBankDetails || [];
      })
      .addCase(fetchAllBankDetails.rejected, (state, action) => { state.allLoading = false; state.error = action.payload; })

      // ADMIN UPDATE
      .addCase(adminUpdateBankDetails.pending, (state) => { state.saving = true; state.error = null; state.message = null; })
      .addCase(adminUpdateBankDetails.fulfilled, (state, action) => {
        state.saving = false;
        state.message = action.payload.message;
        state.allBankDetails = state.allBankDetails.map((item) =>
          item.user_id === action.payload.userId ? { ...item, ...action.payload.values } : item
        );
      })
      .addCase(adminUpdateBankDetails.rejected, (state, action) => { state.saving = false; state.error = action.payload; })

      // ADMIN DELETE
      .addCase(adminDeleteBankDetails.pending, (state) => { state.deleting = true; state.error = null; state.message = null; })
      .addCase(adminDeleteBankDetails.fulfilled, (state, action) => {
        state.deleting = false;
        state.message = action.payload.message;
        state.allBankDetails = state.allBankDetails.filter((item) => item.user_id !== action.payload.userId);
      })
      .addCase(adminDeleteBankDetails.rejected, (state, action) => { state.deleting = false; state.error = action.payload; });
  },
});

export const { clearErrors, clearMessage } = bankDetailsSlice.actions;
export default bankDetailsSlice.reducer;