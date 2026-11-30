import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";

function dismissSplash() {
  const el = document.getElementById("splash");

  if (!el) return;
  let seen = false;
  try { seen = !!sessionStorage.getItem("splashSeen"); } catch { /* ignore */ }
  if (seen) { el.remove(); return; }
  try { sessionStorage.setItem("splashSeen", "1"); } catch { /* ignore */ }
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const wait = reduced ? 300 : Math.max(0, 3600 - performance.now());
  window.setTimeout(() => {
    el.style.transition = "opacity 400ms ease";
    el.style.opacity = "0";
    el.style.pointerEvents = "none";
    window.setTimeout(() => el.remove(), 400);
  }, wait);
}

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);

requestAnimationFrame(dismissSplash);
