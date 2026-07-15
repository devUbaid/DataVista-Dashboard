import { createSlice } from "@reduxjs/toolkit";
import { initialFilters } from "@/lib/utils";
import { fetchFilterOptions, fetchStats } from "./thunk";

const initialState = {
  options: {}, 
  filters: initialFilters(),
  stats: null, 
  loading: true,
  error: null,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setFilter: (state, action) => {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
    setFilters: (state, action) => {
      state.filters = action.payload;
    },
    addFilterValue: (state, action) => {
      const { key, value } = action.payload;
      const current = state.filters[key] || [];
      if (!current.map(String).includes(String(value))) {
        state.filters[key] = [...current, value];
      }
    },
    resetFilters: (state) => {
      state.filters = initialFilters();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFilterOptions.fulfilled, (state, action) => {
        state.options = action.payload;
      })
      .addCase(fetchFilterOptions.rejected, (state, action) => {
        state.error = action.payload || "Could not load filters.";
      })
      .addCase(fetchStats.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.stats = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Could not load stats.";
      });
  },
});

export const { setFilter, setFilters, addFilterValue, resetFilters } =
  dashboardSlice.actions;
export default dashboardSlice.reducer;
