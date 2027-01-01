// Las figuras en las que se transforman las luces del mapa. Cada punto lleva x, y, z (−1 a 1) y un tono de la paleta.
import { PIEZAS_PLUSA } from "../historia";

type Punto = [number, number, number, number];

// Azar repetible: la figura sale igual en cada visita
const azarCon = (semilla: number) => {
  let s = semilla;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
};

const VERDE = 0;
const NARANJA = 1;
const ROSA = 2;
const BLANCO = 3;
const ORO = 4;

const rellenar = (n: number, semilla: number, pesos: [number, (azar: () => number) => Punto][]) => {
  const azar = azarCon(semilla);
  const total = pesos.reduce((suma, [peso]) => suma + peso, 0);
  const salida = new Float32Array(n * 4);
  for (let i = 0; i < n; i += 1) {
    let tirada = azar() * total;
    const parte = pesos.find(([peso]) => {
      tirada -= peso;
      return tirada <= 0;
    }) || pesos[pesos.length - 1];
    salida.set(parte[1](azar), i * 4);
  }
  return salida;
};

// Punto dentro de un rectángulo con esquinas redondeadas; «borde» aprieta los puntos contra el contorno
const enCaja = (azar: () => number, w: number, h: number, r: number, borde = 0): [number, number] => {
  for (;;) {
    const x = (azar() - 0.5) * w;
    const y = (azar() - 0.5) * h;
    const qx = Math.max(Math.abs(x) - w / 2 + r, 0);
    const qy = Math.max(Math.abs(y) - h / 2 + r, 0);
    const d = Math.hypot(qx, qy) + Math.min(Math.max(Math.abs(x) - w / 2 + r, Math.abs(y) - h / 2 + r), 0) - r;
    if (d <= 0 && (borde === 0 || d > -borde)) {
      return [x, y];
    }
  }
};

const caja = (x: number, y: number, z: number, w: number, h: number, r: number, tono: number, borde = 0, grosor = 0.02) =>
  (azar: () => number): Punto => {
    const [px, py] = enCaja(azar, w, h, r, borde);
    return [x + px, y + py, z + (azar() - 0.5) * grosor, tono];
  };

const mas = (n: number) => {
  const tonos = [VERDE, NARANJA, ROSA, BLANCO];
  return rellenar(n, 7, PIEZAS_PLUSA.flatMap((pieza, i) => {
    const e = 1 / 215;
    const x = (pieza.x + pieza.w / 2) * e;
    const y = -(pieza.y + pieza.h / 2) * e;
    return [
      [3, caja(x, y, 0, pieza.w * e, pieza.h * e, 18 * e, tonos[i], 0, 0.3)],
      [1.6, caja(x, y, 0.15, pieza.w * e, pieza.h * e, 18 * e, tonos[i], 0.02)],
      [1.6, caja(x, y, -0.15, pieza.w * e, pieza.h * e, 18 * e, tonos[i], 0.02)],
    ] as [number, (azar: () => number) => Punto][];
  }));
};

const web = (n: number) => rellenar(n, 11, [
  [7, caja(0, 0, 0, 2, 1.36, 0.07, BLANCO, 0.016)],
  [1.6, caja(0, 0.52, 0, 1.98, 0.014, 0.004, BLANCO)],
  [0.5, caja(-0.88, 0.6, 0.03, 0.07, 0.07, 0.035, ROSA)],
  [0.5, caja(-0.77, 0.6, 0.03, 0.07, 0.07, 0.035, NARANJA)],
  [0.5, caja(-0.66, 0.6, 0.03, 0.07, 0.07, 0.035, VERDE)],
  [1, caja(0.12, 0.6, 0.02, 0.9, 0.075, 0.037, BLANCO, 0.012)],
  [3.4, caja(-0.46, 0.25, 0.16, 0.8, 0.13, 0.02, BLANCO)],
  [2, caja(-0.56, 0.08, 0.16, 0.6, 0.13, 0.02, BLANCO)],
  [1, caja(-0.7, -0.11, 0.2, 0.32, 0.11, 0.03, ORO)],
  [6, caja(0.5, 0.11, 0.1, 0.76, 0.56, 0.03, ORO, 0, 0.16)],
  [2.2, caja(-0.62, -0.46, 0.08, 0.54, 0.26, 0.03, BLANCO, 0.014)],
  [2.2, caja(0, -0.46, 0.08, 0.54, 0.26, 0.03, BLANCO, 0.014)],
  [2.2, caja(0.62, -0.46, 0.08, 0.54, 0.26, 0.03, BLANCO, 0.014)],
]);

const movil = (n: number) => rellenar(n, 13, [
  [7, caja(0, 0, 0, 0.98, 1.96, 0.17, BLANCO, 0.02, 0.1)],
  [1, caja(0, 0.86, 0.05, 0.26, 0.05, 0.025, BLANCO)],
  [2.6, caja(-0.22, 0.52, 0.16, 0.38, 0.38, 0.07, VERDE, 0, 0.08)],
  [2.6, caja(0.22, 0.52, 0.16, 0.38, 0.38, 0.07, NARANJA, 0, 0.08)],
  [2.6, caja(-0.22, 0.08, 0.16, 0.38, 0.38, 0.07, ROSA, 0, 0.08)],
  [2.6, caja(0.22, 0.08, 0.16, 0.38, 0.38, 0.07, ORO, 0, 0.08)],
  [1.6, caja(0, -0.3, 0.1, 0.82, 0.16, 0.04, BLANCO, 0.014)],
  [1.6, caja(0, -0.52, 0.1, 0.82, 0.16, 0.04, BLANCO, 0.014)],
  [1, caja(0, -0.84, 0.1, 0.2, 0.06, 0.02, BLANCO)],
  [1, caja(0, -0.84, 0.1, 0.06, 0.2, 0.02, BLANCO)],
]);

// Un mando: cuerpo y empuñaduras con volumen, y los botones por encima
const mando = (n: number) => {
  const fuera = (x: number, y: number) => {
    const qx = Math.max(Math.abs(x) - 0.56, 0);
    const qy = Math.max(Math.abs(y - 0.12) - 0.16, 0);
    const cuerpo = Math.hypot(qx, qy) - 0.24;
    const ax = Math.abs(x);
    // empuñadura: cápsula de (0.64, 0.05) a (0.8, −0.5)
    const t = Math.min(Math.max(((ax - 0.64) * 0.16 + (y - 0.05) * -0.55) / (0.16 * 0.16 + 0.55 * 0.55), 0), 1);
    const puno = Math.hypot(ax - 0.64 - 0.16 * t, y - 0.05 + 0.55 * t) - (0.27 - 0.07 * t);
    return Math.min(cuerpo, puno);
  };
  const volumen = (borde: number) => (azar: () => number): Punto => {
    for (;;) {
      const x = (azar() - 0.5) * 2.2;
      const y = azar() * 1.4 - 0.82;
      const d = fuera(x, y);
      if (d < 0 && (borde === 0 || d > -borde)) {
        let cara = 1;
        if (azar() < 0.4) {
          cara = -1;
        }
        return [x, y, cara * Math.sqrt(Math.min(-d, 0.2)) * 0.5, BLANCO];
      }
    }
  };
  const boton = (x: number, y: number, tono: number): [number, (azar: () => number) => Punto] => [1.1, caja(x, y, 0.3, 0.13, 0.13, 0.065, tono, 0, 0.05)];
  return rellenar(n, 17, [
    [8, volumen(0)],
    [7, volumen(0.018)],
    [1.5, caja(-0.55, 0.14, 0.3, 0.32, 0.1, 0.02, ORO, 0, 0.05)],
    [1.5, caja(-0.55, 0.14, 0.3, 0.1, 0.32, 0.02, ORO, 0, 0.05)],
    boton(0.55, 0.28, VERDE), boton(0.55, 0, NARANJA), boton(0.41, 0.14, ROSA), boton(0.69, 0.14, ORO),
    [1.3, caja(-0.25, -0.16, 0.28, 0.22, 0.22, 0.11, BLANCO, 0.03, 0.06)],
    [1.3, caja(0.25, -0.16, 0.28, 0.22, 0.22, 0.11, BLANCO, 0.03, 0.06)],
  ]);
};

// Un panel de empresa hecho volumen: columnas que suben sobre una rejilla
const empresa = (n: number) => {
  const partes: [number, (azar: () => number) => Punto][] = [];
  for (let i = 0; i < 6; i += 1) {
    for (let j = 0; j < 4; j += 1) {
      const alto = 0.16 + 1.15 * Math.pow((i + 1) / 6, 1.5) * (0.5 + 0.5 * Math.abs(Math.sin(i * 1.7 + j * 2.3)));
      const x = -0.9 + i * 0.36;
      const z = -0.54 + j * 0.36;
      let tono = BLANCO;
      if (j === 3) {
        tono = ORO;
      }
      if (i === 5 && j === 3) {
        tono = NARANJA;
      }
      partes.push([0.35 + alto * 1.4, (azar) => {
        const cara = azar();
        let dx = (azar() - 0.5) * 0.22;
        let dz = (azar() - 0.5) * 0.22;
        let y = azar() * alto;
        if (cara < 0.25) {
          y = alto;
        } else if (cara < 0.62) {
          dx = Math.sign(dx) * 0.11;
        } else {
          dz = Math.sign(dz) * 0.11;
        }
        return [x + dx, -0.66 + y, z + dz, tono];
      }]);
    }
  }
  partes.push([5, (azar) => {
    const a = azar() * 2.3 - 1.15;
    const b = Math.round(azar() * 5) * 0.36 - 0.9;
    if (azar() < 0.5) {
      return [a, -0.67, Math.min(b, 0.72), BLANCO];
    }
    return [Math.round(azar() * 6) * 0.36 - 1.08, -0.67, azar() * 1.62 - 0.9, BLANCO];
  }]);
  return rellenar(n, 19, partes);
};

export const FIGURAS = [mas, web, movil, mando, empresa];
