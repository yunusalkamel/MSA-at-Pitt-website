import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import SiteErrorBoundary from "./components/SiteErrorBoundary";
import "./index.css";
import "./design/review.css";
import "./design/saved-design.css";

createRoot(document.getElementById("root")!).render(<SiteErrorBoundary><App /></SiteErrorBoundary>);
import "./design/river.css";
