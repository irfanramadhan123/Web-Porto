import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AdminPage from "./AdminPage.jsx";
import "./style.css";
import "./admin.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AdminPage />
  </StrictMode>,
);
