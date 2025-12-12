import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Prototyp } from "./screens/Prototyp";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <Prototyp />
  </StrictMode>,
);
