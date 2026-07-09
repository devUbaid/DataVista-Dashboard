import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  theme:
    (typeof localStorage !== "undefined" && localStorage.getItem("theme")) ||
    "light",
  searchOpen: false,
  sidebarOpen: false,
  toast: null, 
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    openSearch: (state) => {
      state.searchOpen = true;
    },
    closeSearch: (state) => {
      state.searchOpen = false;
    },
    openSidebar: (state) => {
      state.sidebarOpen = true;
    },
    closeSidebar: (state) => {
      state.sidebarOpen = false;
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
  openSearch,
  closeSearch,
  openSidebar,
  closeSidebar,
  showToast,
  hideToast,
} = uiSlice.actions;
export default uiSlice.reducer;
