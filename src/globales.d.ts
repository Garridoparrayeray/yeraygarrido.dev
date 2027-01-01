/// <reference types="vite/client" />

// El año en que se construye la web (vite.config.ts)
declare const __ANO__: number;

// Una lista de src/data solo con los campos que se piden: «papers.json?campos=slug,title&lista» (vite.config.ts)
declare module "*&lista" {
  const lista: unknown;
  export default lista;
}
