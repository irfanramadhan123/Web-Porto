import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ProjectsPage from "./ProjectsPage.jsx";
import "./style.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProjectsPage />
  </StrictMode>,
);
