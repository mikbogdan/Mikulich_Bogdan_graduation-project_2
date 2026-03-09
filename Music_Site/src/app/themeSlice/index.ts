import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AppDispatch, RootState } from "../store";
import { applyTheme, getInitialTheme, themeStorage } from "./utils";

export type Theme = "light" | "dark";
type ThemeState = {
  value: Theme;
};

const initialValue = themeStorage.load();

const initialState: ThemeState = {
  value: initialValue as "light" | "dark",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.value = state.value === "light" ? "dark" : "light";
    },
    setTheme(state, action: PayloadAction<Theme>) {
      state.value = action.payload;
    },
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice;

export const initTheme = (dispatch: AppDispatch) => {
  const saved: Theme = getInitialTheme();

  dispatch(setTheme(saved));
};

export const toggleTheme =
  () => (dispatch: AppDispatch, getState: () => RootState) => {
    const current: Theme = getState().theme.value;
    const next: Theme = current === "light" ? "dark" : "light";

    applyTheme(next);
    themeStorage.save(next);

    dispatch(setTheme(next));
  };
