import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
import "@fontsource-variable/public-sans"; 
import store from "@/store";
import { router } from "@/routes";
import "./index.css";


document.documentElement.dataset.theme =
  localStorage.getItem("theme") || "light";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);
