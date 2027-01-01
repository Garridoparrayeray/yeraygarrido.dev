import { PUNTO } from "../logo/punto";
import { $, suave, tope } from "./util";

// La entrada de la portada: se baja, la pantalla se mete por el punto del logo y de él sale la foto.
// La foto se queda entera en su marco, al lado del titular o encima de él en el móvil (su sitio lo pone el CSS).
export type Entrada = { inicio: HTMLElement; escena: HTMLElement; letras: SVGElement; ventana: HTMLElement; dentro: HTMLElement; firma: HTMLElement; titular: HTMLElement };

export const buscarEntrada = (): Entrada | null => {
  const inicio = $("#inicio");
  if (!inicio) {
    return null;
  }
  return { inicio, escena: $(".escena")!, letras: $<SVGElement>("#letras")!, ventana: $(".ventana")!, dentro: $(".dentro")!, firma: $(".firma")!, titular: $(".titular")! };
};

// El móvil de pie. Tumbado, la entrada se monta como en el ordenador (la misma condición que en web.css)
export const DE_PIE = "(max-width: 860px) and (min-height: 481px)";

// Cuánto se corre la foto para que la cara quede en el círculo, sin que por él asome un borde
const centrar = (centro: number, r: number, largo: number, cara: number) =>
  Math.max(Math.min(0, centro + r - largo), Math.min(Math.max(0, centro - r), centro - cara * largo));

// Lo que se ve cuando se ha recorrido «p» (de 0 a 1) de la entrada. «sx» y «sy» son el ratón, entre -0,5 y 0,5.
// Devuelve si la cabecera ya tiene que ir con su logo y su fondo.
export const pintarEntrada = (e: Entrada, p: number, sx: number, sy: number) => {
  const w = window.innerWidth;
  const h = e.escena.clientHeight;
  const movil = window.matchMedia(DE_PIE).matches;
  let parte = 0.5;
  let centro = 0.5;
  if (movil) {
    parte = 0.8;
    centro = 0.46;
  }
  const ancho = Math.min(w * parte, h * 0.95);
  const escala = ancho / 2015;
  const x0 = (w - ancho) / 2 + PUNTO.x * escala;
  const y0 = h * centro + (750 * escala) / 2 + PUNTO.y * escala;
  const r0 = PUNTO.r * escala;
  const q = suave(tope((p - 0.06) / 0.54));
  const marco = { x: e.ventana.offsetLeft, y: e.ventana.offsetTop, w: e.ventana.offsetWidth, h: e.ventana.offsetHeight };
  const crecer = (hasta: number) => r0 * Math.exp(Math.log(hasta / r0) * q);
  const r = crecer(Math.hypot(marco.w, marco.h) * 0.52);
  // Las letras se van siempre de la pantalla, aunque la foto se quede en su marco
  const fuera = crecer(Math.hypot(w, h) * 0.75);
  const c = 1 - (1 - q) ** 2.2;
  const vaiven = 1 - q;
  const x = x0 + (marco.x + marco.w / 2 - x0) * c + sx * 10 * vaiven;
  const y = y0 + (marco.y + marco.h / 2 - y0) * c + sy * 8 * vaiven;
  const cx = x - marco.x;
  const cy = y - marco.y;
  const s = (escala * fuera) / r0;
  const abierta = q > 0.995;
  e.letras.setAttribute("transform", `translate(${(x - sx * 10 * vaiven).toFixed(2)},${(y - sy * 8 * vaiven).toFixed(2)}) scale(${s.toFixed(5)}) translate(${-PUNTO.x},${-PUNTO.y})`);
  e.letras.style.display = "";
  e.ventana.style.clipPath = `circle(${r.toFixed(2)}px at ${cx.toFixed(2)}px ${cy.toFixed(2)}px)`;
  if (abierta) {
    e.letras.style.display = "none";
    e.ventana.style.clipPath = "none";
  }
  // Por el punto se ve primero la cara; al abrirse aparece la cámara que lo graba
  let cara = e.dentro.dataset.cara!;
  if (movil) {
    cara = e.dentro.dataset.caraMovil!;
  }
  const [caraX, caraY] = cara.split(",").map(Number);
  const tx = centrar(cx, r, marco.w, caraX);
  const ty = centrar(cy, r, marco.h, caraY);
  e.dentro.style.opacity = tope((r / r0 - 1.15) / 2.6).toFixed(3);
  e.dentro.style.transform = `translate(${(tx + sx * -12 * vaiven).toFixed(1)}px,${(ty + sy * -8 * vaiven).toFixed(1)}px) scale(${(1.1 - 0.096 * tope((p - 0.1) / 0.5)).toFixed(4)})`;
  e.firma.style.opacity = (1 - tope((p - 0.03) / 0.1)).toFixed(3);
  e.titular.classList.toggle("ver", p > 0.5);
  return q > 0.9;
};
