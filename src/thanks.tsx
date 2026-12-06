import "@fontsource-variable/inter";
import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Thanks } from "./ThanksPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Thanks />
  </StrictMode>,
);
