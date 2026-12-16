import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./style.css";
import { UserProvider } from "./state/UserContext";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode><UserProvider><App /></UserProvider></React.StrictMode>
);