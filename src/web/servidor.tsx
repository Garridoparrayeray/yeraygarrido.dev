import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import type { Clave } from "./rutas";

export { cabecera } from "./cabeceras";

export const render = (clave: Clave) =>
  renderToString(
    <StrictMode>
      <App inicial={clave} />
    </StrictMode>,
  );
