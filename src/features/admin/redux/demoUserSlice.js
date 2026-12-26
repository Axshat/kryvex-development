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
// ASYNC THUNKS
// ========================================

// ADMIN: selected user ke niche demo users create
//
// body:
// {
//   parent_user_id: 123,
//   count: 4,
//   placement: "direct" | "chain"   (optional, default "direct")
// }
//
// direct -> sab demo users parent ke niche Level 1
// chain  -> A -> D1 (L1) -> D2 (L2) -> D3 (L3) ... (max 12)
export const createDemoUsers = createAsyncThunk(
  "demoUsers/create",
  async ({ parent_user_id, count, placement }, thunkAPI) => {
    try {
      const res = await api.post("/admin/demo-users", {
        parent_user_id,
        count,
        placement,
      });

      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(
          error,
          "Failed to create demo users"
        ),
      });
    }
  }
);

// ADMIN: saare demo users
export const getAllDemoUsers = createAsyncThunk(
  "demoUsers/getAll",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/admin/demo-users");

      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(
          error,
          "Failed to fetch demo users"
        ),
      });
    }
  }
);

// ADMIN: kisi particular real user ke niche ke demo users
export const getDemoUsersByParent = createAsyncThunk(
  "demoUsers/getByParent",
  async (parent_user_id, thunkAPI) => {
    try {
      const res = await api.get(
        `/admin/demo-users/parent/${parent_user_id}`
      );

      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(
          error,
          "Failed to fetch demo users"
        ),
      });
    }
  }
);

// ADMIN: single demo user
export const getSingleDemoUser = createAsyncThunk(
  "demoUsers/getSingle",
  async (id, thunkAPI) => {
    try {
      const res = await api.get(`/admin/demo-users/${id}`);

      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(
          error,
          "Failed to fetch demo user"
        ),
      });
    }
  }
);

// ADMIN: demo user update
//
// body example:
// {
//   fullname: "Demo User",
//   active_plan: 2,
//   status: "active"
// }
export const updateDemoUser = createAsyncThunk(
  "demoUsers/update",
  async ({ id, data }, thunkAPI) => {
    try {
      const res = await api.put(
        `/admin/demo-users/${id}`,
        data
      );

      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(
          error,
          "Failed to update demo user"
        ),
      });
    }
  }
);

// ADMIN: demo user delete
export const deleteDemoUser = createAsyncThunk(
  "demoUsers/delete",
  async (id, thunkAPI) => {
    try {
      const res = await api.delete(
        `/admin/demo-users/${id}`
      );

      return {
        ...res.data,
        deletedId: id,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue({
        error: getErrorMessage(
          error,
          "Failed to delete demo user"
        ),
      });
    }
  }
);

// ========================================
// INITIAL STATE
// ========================================

const initialState = {
  list: [], // all demo users

  parentList: [], // selected parent ke demo users

  singleUser: null, // single demo user

  createdUsers: [], // recently created demo users

  loading: false,

  error: null,

  message: null,
};

// ========================================
// SLICE
// ========================================

const demoUserSlice = createSlice({
  name: "demoUsers",

  initialState,

  reducers: {
    clearErrors: (state) => {
      state.error = null;
    },

    clearMessage: (state) => {
      state.message = null;
    },

    clearSingleUser: (state) => {
      state.singleUser = null;
    },

    clearParentList: (state) => {
      state.parentList = [];
    },

    clearCreatedUsers: (state) => {
      state.createdUsers = [];
    },
  },

  extraReducers: (builder) => {
    builder

      // ========================================
      // CREATE DEMO USERS
      // ========================================

      .addCase(createDemoUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })

      .addCase(createDemoUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.message = action.payload.message;

        state.createdUsers =
          action.payload.data || [];

        // Agar create ke response mein users mile hain
        // to parentList mein bhi add kar do
        if (Array.isArray(action.payload.data)) {
          state.parentList = [
            ...action.payload.data,
            ...state.parentList,
          ];
        }
      })

      .addCase(createDemoUsers.rejected, (state, action) => {
        state.loading = false;

        state.error =
          action.payload?.error ||
          "Failed to create demo users";
      })

      // ========================================
      // GET ALL DEMO USERS
      // ========================================

      .addCase(getAllDemoUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getAllDemoUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.list =
          action.payload.data || [];
      })

      .addCase(getAllDemoUsers.rejected, (state, action) => {
        state.loading = false;

        state.error =
          action.payload?.error ||
          "Failed to fetch demo users";
      })

      // ========================================
      // GET DEMO USERS BY PARENT
      // ========================================

      .addCase(getDemoUsersByParent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(
        getDemoUsersByParent.fulfilled,
        (state, action) => {
          state.loading = false;
          state.error = null;

          state.parentList =
            action.payload.data || [];
        }
      )

      .addCase(
        getDemoUsersByParent.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload?.error ||
            "Failed to fetch parent demo users";
        }
      )

      // ========================================
      // GET SINGLE DEMO USER
      // ========================================

      .addCase(getSingleDemoUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(
        getSingleDemoUser.fulfilled,
        (state, action) => {
          state.loading = false;
          state.error = null;

          state.singleUser =
            action.payload.data || null;
        }
      )

      .addCase(
        getSingleDemoUser.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload?.error ||
            "Failed to fetch demo user";
        }
      )

      // ========================================
      // UPDATE DEMO USER
      // ========================================

      .addCase(updateDemoUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })

      .addCase(
        updateDemoUser.fulfilled,
        (state, action) => {
          state.loading = false;
          state.error = null;

          state.message =
            action.payload.message;

          const updatedUser =
            action.payload.data;

          if (!updatedUser) return;

          // Update in all users list
          state.list = state.list.map((user) =>
            user.id === updatedUser.id
              ? updatedUser
              : user
          );

          // Update in parent list
          state.parentList =
            state.parentList.map((user) =>
              user.id === updatedUser.id
                ? updatedUser
                : user
            );

          // Update currently selected user
          if (
            state.singleUser?.id ===
            updatedUser.id
          ) {
            state.singleUser = updatedUser;
          }
        }
      )

      .addCase(
        updateDemoUser.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload?.error ||
            "Failed to update demo user";
        }
      )

      // ========================================
      // DELETE DEMO USER
      // ========================================

      .addCase(deleteDemoUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })

      .addCase(
        deleteDemoUser.fulfilled,
        (state, action) => {
          state.loading = false;
          state.error = null;

          state.message =
            action.payload.message;

          const deletedId =
            Number(action.payload.deletedId);

          // Remove from all list
          state.list = state.list.filter(
            (user) =>
              Number(user.id) !== deletedId
          );

          // Remove from parent list
          state.parentList =
            state.parentList.filter(
              (user) =>
                Number(user.id) !== deletedId
            );

          // Clear single user
          if (
            Number(state.singleUser?.id) ===
            deletedId
          ) {
            state.singleUser = null;
          }
        }
      )

      .addCase(
        deleteDemoUser.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload?.error ||
            "Failed to delete demo user";
        }
      );
  },
});

// ========================================
// ACTIONS
// ========================================

export const {
  clearErrors,
  clearMessage,
  clearSingleUser,
  clearParentList,
  clearCreatedUsers,
} = demoUserSlice.actions;

// ========================================
// REDUCER
// ========================================

export default demoUserSlice.reducer;