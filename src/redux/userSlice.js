import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [],
  currentUser: null
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginUser: (state, action) => {
      state.currentUser = action.payload;
    },
    registerUser: (state, action) => {
      console.log("🔧 [registerUser] Called with state:", state);

      // Guard entire reducer in case state is null
      if (!state || typeof state !== 'object') {
        console.error("❌ State is null or corrupted in registerUser");
        return;
      }

      if (!Array.isArray(state.users)) {
        console.warn("⚠️ state.users is not an array. Initializing to empty array.");
        state.users = [];
      }

      state.users.push(action.payload);
      state.currentUser = action.payload;

      console.log("✅ [registerUser] User added:", action.payload);
    },
    logoutuser: (state) => {
      if (state) {
        state.currentUser = null;
      }
    },
  }
});

export const { loginUser, registerUser, logoutuser } = userSlice.actions;
export default userSlice.reducer;
