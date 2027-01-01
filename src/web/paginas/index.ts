import type { ComponentType } from "react";
import { Contacto } from "./Contacto";
import { Inicio } from "./Inicio";
import { Investigacion } from "./Investigacion";
import { Legal } from "./Legal";
import { Medios } from "./Medios";
import { Proyectos } from "./Proyectos";
import { Recorrido } from "./Recorrido";
import { Servicios } from "./Servicios";
import { SobreMi } from "./SobreMi";

export { Ficha } from "./Ficha";

// Qué componente pinta cada página de src/data/paginas.json
export const COMPONENTES: Record<string, ComponentType> = {
  inicio: Inicio,
  proyectos: Proyectos,
  recorrido: Recorrido,
  medios: Medios,
  investigacion: Investigacion,
  servicios: Servicios,
  "sobre-mi": SobreMi,
  contacto: Contacto,
  legal: Legal,
};
