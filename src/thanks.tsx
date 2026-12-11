import "@fontsource-variable/inter";
import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PasswordGate } from "./PasswordGate";
import { Thanks } from "./ThanksPage";
import { I18nProvider, LANG_INFO, langFromPath } from "./i18n";

// The build prerenders this page per language; the browser renders it afresh over that markup.
const lang = langFromPath(location.pathname);
document.documentElement.lang = LANG_INFO[lang].tag;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nProvider lang={lang}>
      <PasswordGate>
        <Thanks />
      </PasswordGate>
    </I18nProvider>
  </StrictMode>,
);
