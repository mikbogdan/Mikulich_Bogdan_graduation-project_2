import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: { value: "" },
  reducers: {
    setSearchTerm: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { setSearchTerm } = searchSlice.actions;
export const searchSelector = (state: { search: { value: string } }) =>
  state.search.value;
export default searchSlice;
