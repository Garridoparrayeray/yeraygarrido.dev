import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

export { cabecera } from "./cabeceras";

export const render = (clave: string) =>
  renderToString(
    <StrictMode>
      <App inicial={clave} />
    </StrictMode>,
  );
