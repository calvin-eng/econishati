import { createRoot, hydrateRoot } from "react-dom/client";
import { App, normalizePath } from "./App";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/sora/latin-500.css";
import "@fontsource/sora/latin-600.css";
import "@fontsource/sora/latin-700.css";
import "@fontsource/sora/latin-800.css";
import "./styles.css";

const root = document.getElementById("root")!;
document.addEventListener("error", event => {
  const image = event.target;
  if (image instanceof HTMLImageElement && !image.dataset.fallback) {
    image.dataset.fallback = "true";
    image.src = "/assets/image-unavailable.svg";
  }
}, true);
const app = <App path={window.location.pathname} />;
if (root.hasChildNodes() && root.dataset.page === normalizePath(window.location.pathname)) hydrateRoot(root, app);
else createRoot(root).render(app);
