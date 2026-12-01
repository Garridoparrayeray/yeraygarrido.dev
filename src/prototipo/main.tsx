import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Trayecto from "./Trayecto";
import "./trayecto.css";

createRoot(document.getElementById("trayecto") as HTMLElement).render(
  <StrictMode>
    <Trayecto />
  </StrictMode>
);
