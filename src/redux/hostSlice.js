// src/redux/hostSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  form: null,
};

const hostSlice = createSlice({
  name: 'host',
  initialState,
  reducers: {
    submitHostForm: (state, action) => {
      state.form = action.payload;
    },
  },
});

export const { submitHostForm } = hostSlice.actions;
export default hostSlice.reducer;
