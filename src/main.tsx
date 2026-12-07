import React from "react";
import ReactDOM from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import "./index.css";
import { trackPhoneClick } from "./lib/tracking";

document.addEventListener("click", (event) => {
  const target = event.target as HTMLElement | null;
  if (target?.closest('a[href^="tel:"]')) trackPhoneClick();
}, { passive: true });

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>
);
