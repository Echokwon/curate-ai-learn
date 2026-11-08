import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./styles/kaec-tokens.css";
import { initVersionCheck } from "./lib/versionCheck";

// Detect new deploys and force fresh assets without manual cache clearing
initVersionCheck();

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
