/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store/store";
import App from "./App";
import RoutesComp from "./routes/route";
import reportWebVitals from "./reportWebVitals";
import "./index.scss";
import { configureStore } from "@reduxjs/toolkit";

const container = document.getElementById("root")!;
const root = createRoot(container);

// Response :::
// For Navigation Tab --> (Key & Label)
// For Dropdown --> (Value & Label)
// when we change sensor impact we have to pass - location Type ID as a Parameter.

root.render(
  // <React.StrictMode>
  <Provider store={store}>
    <RoutesComp />
  </Provider>
  // </React.StrictMode>
);
reportWebVitals();
