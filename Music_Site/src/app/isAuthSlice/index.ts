import { createSlice } from "@reduxjs/toolkit";
import { isAuthUser } from "../../services/AuthStorage";

const isAuthSlice = createSlice({
  name: "isAuth",
  initialState: {
    value: !!isAuthUser.load(),
  },
  reducers: {
    setIsAuth: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const isAuthSelector = (state: { isAuth: { value: boolean } }) =>
  state.isAuth.value;
export default isAuthSlice;
export const { setIsAuth } = isAuthSlice.actions;
