import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: localStorage.getItem("token") || null,
  user: {},
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: {
      reducer(state, action) {
        const { token, user } = action.payload;
        state.token = token;
        state.user = user;
      },
      prepare(token, user) {
        return {
          payload: {
            token,
            user,
          },
        };
      },
    },

    logout: (state) => {
      state.token = null;
      state.user = {};
      localStorage.removeItem("token");
    },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
