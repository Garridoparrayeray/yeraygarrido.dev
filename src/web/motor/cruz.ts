import { trazo } from "../logo/punto";
import { $, $$, suave, tope } from "./util";

// La bola del logo se hace cruz, da una vuelta y vuelve a ser bola
export const CRUZAR = 1100; // milisegundos
const turnos = new WeakMap<Element, number>();
export const cruzar = (logo: Element, pausa = 0) => {
  const punto = $<SVGElement>(".punto", logo)!;
  const bola = $<SVGElement>(".bola", punto)!;
  const cuatro = $$<SVGElement>(".cuatro path", punto);
  const turno = (turnos.get(logo) || 0) + 1;
  turnos.set(logo, turno);
  const empieza = performance.now() + pausa;
  const paso = (ahora: number) => {
    if (turnos.get(logo) !== turno) {
      return;
    }
    const p = tope((ahora - empieza) / CRUZAR);
    const forma = suave(tope(p / 0.24)) * (1 - suave(tope((p - 0.76) / 0.24)));
    bola.setAttribute("d", trazo(forma));
    cuatro.forEach((pieza, i) => pieza.setAttribute("d", trazo(forma, i)));
    punto.setAttribute("transform", `rotate(${(360 * suave(tope((p - 0.1) / 0.76))).toFixed(2)}) scale(${(1 + 0.16 * forma).toFixed(4)})`);
    if (p < 1) {
      requestAnimationFrame(paso);
    }
  };
  requestAnimationFrame(paso);
};
