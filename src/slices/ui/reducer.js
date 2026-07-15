import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  theme:
    (typeof localStorage !== "undefined" && localStorage.getItem("theme")) ||
    "light",
  // Left nav rail expanded/collapsed (persisted, like the theme).
  railExpanded:
    typeof localStorage !== "undefined" &&
    localStorage.getItem("railExpanded") === "1",
  searchOpen: false,
  toast: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    setRail: (state, action) => {
      state.railExpanded = action.payload;
    },
    openSearch: (state) => {
      state.searchOpen = true;
    },
    closeSearch: (state) => {
      state.searchOpen = false;
    },
    showToast: (state, action) => {
      const { message, type = "success" } = action.payload;
      state.toast = { message, type };
    },
    hideToast: (state) => {
      state.toast = null;
    },
  },
});

export const {
  setTheme,
  setRail,
  openSearch,
  closeSearch,
  showToast,
  hideToast,
} = uiSlice.actions;
export default uiSlice.reducer;
