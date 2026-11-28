import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import ReactGA from "react-ga4";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/outfit/wght.css";
import "@fontsource-variable/playfair-display/wght.css";
import "@/index.css";
import App from "@/App";
import { initWebMCP } from "@/lib/webmcp";

ReactGA.initialize("G-L1BQM1V3E3");
initWebMCP();

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}