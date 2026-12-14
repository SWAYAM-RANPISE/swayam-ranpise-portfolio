import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";
import "./animations/immersive.css";
import "./editorial-theme.css";
import "./full-redesign.css";
import "./studio-refinement.css";
createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);