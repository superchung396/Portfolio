// `d3` declares "sideEffects": false, so production tree-shaking drops d3-transition's
// prototype patch (selection.transition). Import it explicitly — this package is marked side-effectful.
import "d3-transition";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
