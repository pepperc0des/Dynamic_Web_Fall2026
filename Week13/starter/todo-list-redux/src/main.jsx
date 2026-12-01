import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import "./index.css";
import App from "./App";
import { store } from "./store";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* the react-redux Provider now, not the context one.
        everything inside can reach the store, at any depth */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
);
