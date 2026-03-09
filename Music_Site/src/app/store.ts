import { configureStore } from "@reduxjs/toolkit";
import { tracksApi } from "./services/tracksApi";
import { usersApi } from "./services/usersApi";
import themeSlice from "./themeSlice";
import isAuthSlice from "./isAuthSlice";
import searchSlice from "./searchSlice";

export const store = configureStore({
  reducer: {
    theme: themeSlice.reducer,
    isAuth: isAuthSlice.reducer,
    search: searchSlice.reducer,
    [tracksApi.reducerPath]: tracksApi.reducer,
    [usersApi.reducerPath]: usersApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(tracksApi.middleware, usersApi.middleware),
  devTools: true,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
