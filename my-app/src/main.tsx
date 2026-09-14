import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import GlobalMotion from "./components/GlobalMotion";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <>
      <GlobalMotion />
      <App />
    </>
  </StrictMode>,
);
