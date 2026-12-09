import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import MagicWandProvider from "./components/common/MagicWandProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
    <MagicWandProvider>
      <App />
      </MagicWandProvider>
    </BrowserRouter>
  </StrictMode>,
);
