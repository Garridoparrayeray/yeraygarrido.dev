import type { Clave } from "./rutas";

// El punto del logo: una bola que se hace cruz, gira y vuelve a ser bola.
// La bola y la cruz tienen las mismas doce esquinas, así que pasar de una a otra es moverlas de sitio.
type Par = [number, number];
export const PUNTO = { x: 1924.7, y: -73.9, r: 89.9 };

// Cada proyecto lleva el punto de su color, como en sus logos (public/img/logos/yg-*.svg). Plusa lleva los cuatro.
export const COLORES: Partial<Record<Clave, string>> = { bideplus: "#3fb68b", "gasolinera-plus": "#ff7a1a", galdutakoak: "#355bff" };
// Las cuatro apps de Plusa, desde arriba y en el sentido del reloj. La primera es blanca o negra, según el fondo.
export const COLORES_PLUSA = ["currentColor", "#ff7a1a", "#e2577c", "#3fb68b"];

const gira = ([x, y]: Par): Par => [-y, x];
const mezcla = (a: Par, b: Par, t: number): Par => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// Las esquinas de la cruz, brazo a brazo
const CRUZ: Par[] = [];
let brazo: Par[] = [[-27, -27], [-27, -105], [27, -105]];
for (let i = 0; i < 4; i += 1) {
  CRUZ.push(...brazo);
  brazo = brazo.map(gira);
}
// Los mismos doce puntos repartidos por la bola, con lo que se curva cada tramo de 30 grados
const CURVA = (4 / 3) * Math.tan(Math.PI / 24) * PUNTO.r;
const enBola = (i: number, curva: number): Par => {
  const a = ((i * 30 - 45) * Math.PI) / 180;
  return [PUNTO.r * Math.sin(a) + curva * Math.cos(a), -PUNTO.r * Math.cos(a) + curva * Math.sin(a)];
};
const TRAMOS = CRUZ.map((desde, i) => {
  const hasta = CRUZ[(i + 1) % 12];
  return {
    bola: [enBola(i, 0), enBola(i, CURVA), enBola(i + 1, -CURVA), enBola(i + 1, 0)],
    cruz: [desde, mezcla(desde, hasta, 1 / 3), mezcla(desde, hasta, 2 / 3), hasta],
  };
});

// El dibujo entre la bola (0) y la cruz (1). Con «solo», uno de sus cuatro brazos.
export const trazo = (t: number, solo = -1) => {
  let tramos = TRAMOS;
  let inicio = "M";
  if (solo >= 0) {
    tramos = TRAMOS.slice(solo * 3, solo * 3 + 3);
    inicio = "M0,0L";
  }
  const puntos = tramos.map(({ bola, cruz }) => bola.map((p, i) => mezcla(p, cruz[i], t).map((n) => n.toFixed(2)).join(",")));
  return `${inicio}${puntos[0][0]}${puntos.map(([, a, b, c]) => `C${a} ${b} ${c}`).join("")}Z`;
};
