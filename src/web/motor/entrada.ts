import { PUNTO } from "../logo/punto";
import { $, suave, tope } from "./util";

// La entrada de la portada: se baja y la pantalla se mete por el punto del logo hasta quedarse dentro de la foto
export type Entrada = { inicio: HTMLElement; escena: HTMLElement; letras: SVGElement; ventana: HTMLElement; dentro: HTMLElement; firma: HTMLElement; titular: HTMLElement };

export const buscarEntrada = (): Entrada | null => {
  const inicio = $("#inicio");
  if (!inicio) {
    return null;
  }
  return { inicio, escena: $(".escena")!, letras: $<SVGElement>("#letras")!, ventana: $(".ventana")!, dentro: $(".dentro")!, firma: $(".firma")!, titular: $(".titular")! };
};

// Lo que se ve cuando se ha recorrido «p» (de 0 a 1) de la entrada. «sx» y «sy» son el ratón, entre -0,5 y 0,5.
// Devuelve si la foto ya va a pasar por debajo de la cabecera.
export const pintarEntrada = (e: Entrada, p: number, sx: number, sy: number, cabecera: number) => {
  const w = window.innerWidth;
  const h = e.escena.clientHeight;
  const movil = w <= 860;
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
  const R = Math.hypot(w, h) * 0.52;
  const r = r0 * Math.exp(Math.log(R / r0) * q);
  const c = 1 - (1 - q) ** 2.2;
  const vaiven = 1 - q;
  const x = x0 + (w / 2 - x0) * c + sx * 10 * vaiven;
  const y = y0 + (h / 2 - y0) * c + sy * 8 * vaiven;
  const s = (escala * r) / r0;
  const abierta = q > 0.995;
  e.letras.setAttribute("transform", `translate(${(x - sx * 10 * vaiven).toFixed(2)},${(y - sy * 8 * vaiven).toFixed(2)}) scale(${s.toFixed(5)}) translate(${-PUNTO.x},${-PUNTO.y})`);
  e.letras.style.display = "";
  e.ventana.style.clipPath = `circle(${r.toFixed(2)}px at ${x.toFixed(2)}px ${y.toFixed(2)}px)`;
  if (abierta) {
    e.letras.style.display = "none";
    e.ventana.style.clipPath = "none";
  }
  // Por el punto se ve primero la cara; al abrirse aparece la cámara que lo graba
  let tx = -Math.max(0, Math.min(w * 0.3, w / 2 - r));
  let ty = -Math.max(0, Math.min(h * 0.16, h / 2 - r));
  if (movil) {
    tx = 0;
    ty = Math.max(0, Math.min(h * 0.14, h / 2 - r));
    e.ventana.style.setProperty("--velo", (0.8 * tope((p - 0.54) / 0.12)).toFixed(3));
  }
  e.dentro.style.opacity = tope((r / r0 - 1.15) / 2.6).toFixed(3);
  e.dentro.style.transform = `translate(${(tx + sx * -12).toFixed(1)}px,${(ty + sy * -8).toFixed(1)}px) scale(${(1.1 - 0.07 * tope((p - 0.1) / 0.9)).toFixed(4)})`;
  e.firma.style.opacity = (1 - tope((p - 0.03) / 0.1)).toFixed(3);
  e.titular.classList.toggle("ver", p > 0.56);
  return y - r < cabecera;
};
