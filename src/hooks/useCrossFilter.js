import { useAppDispatch, useAppSelector } from "./redux";
import { addFilterValue, showToast } from "@/slices";
import { FILTER_LABELS } from "@/lib/constants";

/**
 * Add a filter value and show a toast message.
 */
export function useCrossFilter() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((s) => s.dashboard.filters);

  return (key, value) => {
    if (value == null) return;
    const label = FILTER_LABELS[key] || key;
    const exists = (filters[key] || []).map(String).includes(String(value));
    dispatch(addFilterValue({ key, value }));
    dispatch(
      showToast({
        message: exists
          ? `“${value}” is already in ${label}`
          : `Added “${value}” to ${label}`,
        type: exists ? "info" : "success",
      })
    );
  };
}
