import { createAsyncThunk } from "@reduxjs/toolkit";
import { getFilterOptions, getStats } from "@/helpers/apiroute_helper";
import { toApiFilters } from "@/lib/utils";

/** Load the filter options. */
export const fetchFilterOptions = createAsyncThunk(
  "dashboard/fetchFilterOptions",
  async (_arg, { rejectWithValue }) => {
    try {
      return await getFilterOptions();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

/** Load the stats. */
export const fetchStats = createAsyncThunk(
  "dashboard/fetchStats",
  async (filters, { rejectWithValue }) => {
    try {
      return await getStats(toApiFilters(filters));
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);
