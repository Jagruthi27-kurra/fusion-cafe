import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./styles/variables.css";
import "./styles/style.css";
import "./styles/components.css";
import "./styles/animations.css";
import "./styles/responsive.css";
import "./styles/fixes.css";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
