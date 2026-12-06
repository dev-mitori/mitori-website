import "@fontsource-variable/inter";
import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PasswordGate } from "./PasswordGate";
import { Thanks } from "./ThanksPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PasswordGate>
      <Thanks />
    </PasswordGate>
  </StrictMode>,
);
