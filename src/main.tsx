import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;

const app = (
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
);

// Förrenderad HTML hydreras bara om den hör till den här adressen. Om servern svarat med
// en annan sidas HTML (vanlig SPA-fallback) renderas sidan från början i stället.
const prerendered = root.dataset.path;
const here = window.location.pathname.replace(/\/$/, "") || "/";

if (prerendered && prerendered === here && root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  root.replaceChildren();
  createRoot(root).render(app);
}
