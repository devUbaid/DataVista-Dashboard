import { setTheme, showToast } from "./reducer";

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
