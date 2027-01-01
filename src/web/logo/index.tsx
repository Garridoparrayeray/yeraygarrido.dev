import { useState } from "react";
import { FAMILIA, type Sitio } from "../proyectos";
import { ruta } from "../rutas";
import { T } from "../textos";
import { COLORES_FAMILIA, PUNTO, trazo } from "./punto";

// El logo: las letras y el punto
export const LETRAS = "M358 0V-365H566V0ZM6 -750H236L508 -404H415L686 -750H916L528 -257L395 -255Z M1708.0 -325Q1705.0 -257 1680.5 -195.5Q1656.0 -134 1609.5 -86.0Q1563.0 -38 1493.5 -11.0Q1424.0 16 1332.0 16Q1244.0 16 1167.0 -9.5Q1090.0 -35 1031.5 -85.0Q973.0 -135 940.5 -208.0Q908.0 -281 908.0 -375Q908.0 -469 941.0 -542.0Q974.0 -615 1033.5 -665.0Q1093.0 -715 1171.5 -740.5Q1250.0 -766 1343.0 -766Q1467.0 -766 1557.0 -728.0Q1647.0 -690 1702.0 -624.0Q1757.0 -558 1773.0 -471H1564.0Q1554.0 -509 1523.5 -536.5Q1493.0 -564 1447.5 -578.5Q1402.0 -593 1344.0 -593Q1274.0 -593 1223.0 -568.5Q1172.0 -544 1144.0 -495.5Q1116.0 -447 1116.0 -375Q1116.0 -302 1146.0 -252.0Q1176.0 -202 1231.5 -177.0Q1287.0 -152 1362.0 -152Q1435.0 -152 1491.0 -172.5Q1547.0 -193 1580.5 -233.0Q1614.0 -273 1619.0 -329ZM1382.0 -242V-388H1780.0V0H1633.0L1604.0 -297L1643.0 -242Z";

// El punto. Lo mueve motor/cruz.ts; con «familia» lleva también los cuatro colores de Plusa.
export const Punto = ({ familia = false }: { familia?: boolean }) => (
  <g transform={`translate(${PUNTO.x} ${PUNTO.y})`}>
    <g className="punto">
      <path className="bola" d={trazo(0)} />
      {familia && <g className="cuatro" transform="rotate(-8)">{COLORES_FAMILIA.map((color, i) => <path key={color} d={trazo(0, i)} fill={color} />)}</g>}
    </g>
  </g>
);

// El «+» del nombre de las apps gira al bajar y al pasar por encima
export function Nombre({ de }: { de: string }) {
  if (!de.endsWith("+")) {
    return <>{de}</>;
  }
  return <>{de.slice(0, -1)}<span className="signo">+</span></>;
}

// El logo de Plusa: cuatro piezas que forman un «+», una por cada app de la familia
const CAJAS: Record<Sitio, { x: number; y: number; width: number; height: number }> = {
  arriba: { x: -52, y: -210, width: 104, height: 148 },
  derecha: { x: 62, y: -52, width: 148, height: 104 },
  abajo: { x: -52, y: 62, width: 104, height: 148 },
  izquierda: { x: -210, y: -52, width: 148, height: 104 },
};

// Sin «encendida» van las cuatro a color. Con ella, solo esa: es lo que hace el logo dentro de cada app.
export function Rotor({ encendida, color, vueltas = 0, clase = "", apagada = 0.13 }: { encendida?: Sitio | null; color?: string; vueltas?: number; clase?: string; apagada?: number }) {
  return (
    <svg className={`rotor ${clase}`} viewBox="-216 -216 432 432" aria-hidden="true">
      <g className="solo">
        <g className="empujon" style={{ rotate: `${vueltas * 360 - 8}deg` }}>
          {FAMILIA.map((pieza) => {
            let relleno = pieza.color;
            let opacidad = 1;
            if (encendida && encendida !== pieza.sitio) {
              relleno = "currentColor";
              opacidad = apagada;
            } else if (encendida && color) {
              relleno = color;
            }
            return <rect key={pieza.sitio} {...CAJAS[pieza.sitio]} rx="8" fill={relleno} opacity={opacidad} />;
          })}
        </g>
      </g>
    </svg>
  );
}

// La familia entera: el logo gira, y al señalar una app se enciende su pieza
export function Rueda() {
  const [encendida, setEncendida] = useState<Sitio | null>(null);
  const [vueltas, setVueltas] = useState(0);
  return (
    <div className="rueda" onPointerLeave={() => setEncendida(null)}>
      <button type="button" aria-label={T.plusa.girar} onClick={() => setVueltas(vueltas + 1)}><Rotor encendida={encendida} vueltas={vueltas} /></button>
      <ul>
        {FAMILIA.map(({ sitio, nombre, color, pagina }) => {
          const dentro = <><i style={{ background: color }} /><strong><Nombre de={nombre} /></strong>{!pagina && <span>{T.proyectos.pronto}</span>}</>;
          const senalar = { onPointerEnter: () => setEncendida(sitio), onFocus: () => setEncendida(sitio), onBlur: () => setEncendida(null) };
          if (pagina) {
            return <li key={sitio}><a href={ruta(pagina)} {...senalar}>{dentro}</a></li>;
          }
          return <li key={sitio}><p {...senalar}>{dentro}</p></li>;
        })}
      </ul>
    </div>
  );
}
