import { setTheme, setRail, showToast } from "./reducer";

// Toggle the left nav rail expanded/collapsed and persist it.
export const toggleRail = () => (dispatch, getState) => {
  const next = !getState().ui.railExpanded;
  try {
    localStorage.setItem("railExpanded", next ? "1" : "0");
  } catch (_) {
    /* ignore */
  }
  dispatch(setRail(next));
};

// Toggle dark/light theme
export const toggleTheme = () => (dispatch, getState) => {
  const current = getState().ui.theme;
  const next = current === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (_) {
  }
  dispatch(setTheme(next));
  dispatch(
    showToast({
      message: next === "dark" ? "Dark mode enabled" : "Light mode enabled",
      type: "success",
    })
  );
};
