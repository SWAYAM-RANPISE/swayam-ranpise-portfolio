import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./studio-complete.css";
import "./emergent-rebuild.css";
import "./portfolio-redesign.css";
import "./agency-redesign.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);