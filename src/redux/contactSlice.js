// src/redux/contactSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
};

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    updateField: (state, action) => {
      const { field, value } = action.payload;
      state[field] = value;
    },
    resetForm: (state) => {
      Object.keys(state).forEach((key) => {
        state[key] = '';
      });
    },
  },
});

export const { updateField, resetForm } = contactSlice.actions;
export default contactSlice.reducer;
