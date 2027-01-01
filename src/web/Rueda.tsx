import { useState } from "react";
import { T } from "./textos";
import { IDIOMA, ruta, type ClaveProyecto } from "./rutas";

export const GASTRO = { es: "https://gastro.plusa.es/es", eu: "https://gastro.plusa.es/", en: "https://gastro.plusa.es/en" }[IDIOMA];

// El logo de Plusa: cuatro piezas que forman un «+», una por cada app de la familia
export type Pieza = "movilidad" | "energia" | "hosteleria" | "empresas";
const PIEZAS: { clave: Pieza; app: string; pagina?: ClaveProyecto; fuera?: string; color: string; x: number; y: number; w: number; h: number }[] = [
  { clave: "movilidad", app: "Bide+", pagina: "bideplus", color: "#3fb68b", x: -210, y: -52, w: 148, h: 104 },
  { clave: "energia", app: "Gasolinera+", pagina: "gasolinera-plus", color: "#ff7a1a", x: 62, y: -52, w: 148, h: 104 },
  { clave: "hosteleria", app: "Gastro+", fuera: GASTRO, color: "#e2577c", x: -52, y: 62, w: 104, h: 148 },
  { clave: "empresas", app: "Gastro+ Business", color: "#f5f3ee", x: -52, y: -210, w: 104, h: 148 },
];

// Sin «encendida» van las cuatro a color. Con ella, solo esa: es lo que hace el logo dentro de cada app.
export function Rotor({ encendida, color, vueltas = 0, clase = "", apagada = 0.13 }: { encendida?: Pieza | null; color?: string; vueltas?: number; clase?: string; apagada?: number }) {
  return (
    <svg className={`rotor ${clase}`} viewBox="-216 -216 432 432" aria-hidden="true">
      <g className="solo">
        <g className="empujon" style={{ rotate: `${vueltas * 360 - 8}deg` }}>
          {PIEZAS.map((p) => {
            let relleno = p.color;
            let opacidad = 1;
            if (encendida && encendida !== p.clave) {
              relleno = "currentColor";
              opacidad = apagada;
            } else if (encendida && color) {
              relleno = color;
            }
            return <rect key={p.clave} x={p.x} y={p.y} width={p.w} height={p.h} rx="8" fill={relleno} opacity={opacidad} />;
          })}
        </g>
      </g>
    </svg>
  );
}

// El «+» del nombre de las apps gira al bajar y al pasar por encima
export function Nombre({ de }: { de: string }) {
  if (!de.endsWith("+")) {
    return <>{de}</>;
  }
  return <>{de.slice(0, -1)}<span className="signo">+</span></>;
}

// La familia entera: el logo gira, y al señalar una app se enciende su pieza
export function Rueda() {
  const [encendida, setEncendida] = useState<Pieza | null>(null);
  const [vueltas, setVueltas] = useState(0);
  return (
    <div className="rueda" onPointerLeave={() => setEncendida(null)}>
      <button type="button" aria-label={T.plusa.girar} onClick={() => setVueltas(vueltas + 1)}><Rotor encendida={encendida} vueltas={vueltas} /></button>
      <ul>
        {PIEZAS.map((p) => {
          const dentro = <><i style={{ background: p.color }} /><strong><Nombre de={p.app} /></strong>{!p.pagina && !p.fuera && <span>{T.proyectos.pronto}</span>}</>;
          const senalar = { onPointerEnter: () => setEncendida(p.clave), onFocus: () => setEncendida(p.clave), onBlur: () => setEncendida(null) };
          if (p.pagina) {
            return <li key={p.clave}><a href={ruta(p.pagina)} {...senalar}>{dentro}</a></li>;
          }
          if (p.fuera) {
            return <li key={p.clave}><a href={p.fuera} target="_blank" rel="noopener" {...senalar}>{dentro}</a></li>;
          }
          return <li key={p.clave}><p {...senalar}>{dentro}</p></li>;
        })}
      </ul>
    </div>
  );
}
