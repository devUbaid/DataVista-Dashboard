import { configureStore } from "@reduxjs/toolkit";
import dashboardReducer from "@/slices/dashboard/reducer";
import uiReducer from "@/slices/ui/reducer";
export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    ui: uiReducer,
  },
  devTools: import.meta.env.MODE !== "production",
});

export default store;
