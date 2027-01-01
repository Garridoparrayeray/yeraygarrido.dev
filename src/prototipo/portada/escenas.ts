// El guion de la portada: qué enseña el mapa en cada punto del scroll
import type { Estado, Mundo } from "./mundo";

const NADA: Estado = {
  x: -14, z: 13, dist: 80, giro: -16, alza: 44, ox: 0, oy: 0,
  bizkaia: 0, euskal: 0, ruta: 0, camino: 1, redes: 0, lineas: 0,
  luces: 0, onda: 0, alto: 150, vuelo: 0, figura: 0, tam: 0.8, fx: 0, fy: 0, vuelta: 0,
};

export type Tramo = { desde: number; hasta: number; estado: (p: number) => Estado };

const suave = (p: number) => p * p * (3 - 2 * p);
const entre = (a: number, b: number, p: number) => a + (b - a) * p;
const tope = (p: number) => Math.min(Math.max(p, 0), 1);

export const mezclar = (a: Estado, b: Estado, p: number): Estado => {
  const salida = { ...a };
  (Object.keys(a) as (keyof Estado)[]).forEach((clave) => {
    salida[clave] = entre(a[clave], b[clave], p);
  });
  // la distancia se mezcla en proporción: el zoom avanza igual de rápido a 10 km que a 1.000
  salida.dist = Math.exp(entre(Math.log(a.dist), Math.log(b.dist), p));
  return salida;
};

// Por pasos: se queda quieto en cada uno y viaja al siguiente en el tramo final
const porPasos = (pasos: Estado[], p: number, quieto = 0.45) => {
  const q = Math.min(p * pasos.length, pasos.length - 0.0001);
  const i = Math.floor(q);
  const sig = Math.min(i + 1, pasos.length - 1);
  return mezclar(pasos[i], pasos[sig], suave(tope((q - i - quieto) / (1 - quieto))));
};

export const pasoDe = (p: number, n: number, quieto = 0.45) => Math.min(n - 1, Math.floor(p * n + (1 - quieto) / 2));

export const montarGuion = (raiz: HTMLElement, mundo: Mundo, movil: boolean): Tramo[] => {
  const v = window.innerHeight;
  const caja = (sel: string) => {
    const c = (raiz.querySelector(sel) as HTMLElement).getBoundingClientRect();
    return { arriba: c.top + window.scrollY, abajo: c.bottom + window.scrollY };
  };
  // en ancho la escena va a la derecha del texto; en móvil, encima
  const sitio = movil ? { ox: 0, oy: 0.34 } : { ox: 0.24, oy: 0.02 };
  const figura = movil ? { fx: 0, fy: 0.5, tam: 0.66 } : { fx: 0.42, fy: 0.02, tam: 0.76 };

  const portada: Estado = { ...NADA, bizkaia: 1, ruta: 1, camino: 1, dist: 72, alza: 40, giro: -18, ox: movil ? 0.02 : 0.14, oy: movil ? 0.34 : 0.24 };

  const viaje = (p: number): Estado => {
    const [x, z] = mundo.enRuta(p);
    const [ax, az] = mundo.enRuta(Math.min(p + 0.07, 1));
    return {
      ...NADA, bizkaia: 1, ruta: 1, camino: p,
      x: (x + ax) / 2, z: (z + az) / 2,
      dist: entre(30, 24, p), alza: entre(40, 33, p),
      giro: entre(-26, 30, suave(tope(p * 1.7))) + entre(0, -62, suave(tope(p * 1.9 - 0.9))),
      oy: movil ? 0.16 : 0.04,
    };
  };

  const origen: Estado = { ...NADA, bizkaia: 1, ruta: 1, camino: 1, x: -0.4, z: 1.1, dist: 11, alza: 27, giro: -38, ...sitio, oy: movil ? 0.34 : 0.12 };

  const red = (cambios: Partial<Estado>): Estado => ({ ...NADA, lineas: 1, camino: 1, ...sitio, ...cambios });
  const redes = [
    red({ bizkaia: 1, redes: 1, ruta: 0.25, x: -14, z: 17, dist: 105, alza: 50, giro: 6 }),
    red({ euskal: 1, redes: 7, x: 12, z: 26, dist: 210, alza: 52, giro: 2 }),
    red({ euskal: 1, redes: 12, x: 38, z: 42, dist: 320, alza: 54, giro: -6 }),
    red({ euskal: 1, redes: 28, x: 48, z: 66, dist: 430, alza: 56, giro: -10 }),
  ];

  const gas = (cambios: Partial<Estado>): Estado => ({ ...NADA, luces: 1, onda: 2600, ...sitio, ox: movil ? 0 : 0.34, ...cambios });
  const mapaGas = (p: number) => gas({ x: 190, z: 40, dist: entre(3300, 4300, suave(p)), alza: entre(58, 50, p), giro: entre(10, -4, p), onda: 40 + 2400 * Math.pow(tope(p * 1.25), 1.5), alto: 170 });
  const frontera = (p: number) => gas({ x: entre(70, 90, p), z: -20, dist: entre(1150, 980, p), alza: entre(21, 17, p), giro: entre(-30, -8, p), alto: 100, ox: 0, oy: movil ? 0.5 : -0.3 });

  const cuerpo = (n: number, vuelta: number, cambios: Partial<Estado> = {}): Estado => ({ ...frontera(1), vuelo: 1, figura: n, vuelta, ...figura, ...cambios });
  const plusa = (p: number) => cuerpo(0, entre(-0.9, 0.7, p), movil ? { fy: entre(0.46, 0.66, p), tam: 0.56 } : {});
  const servicios = (p: number) => porPasos([cuerpo(1, -0.5), cuerpo(2, 0.5), cuerpo(3, -0.35), cuerpo(4, 0.75)], p, 0.5);
  const fuera = cuerpo(4, 1.6, { luces: 0, tam: 1.5 });

  const final = (p: number): Estado => ({ ...NADA, bizkaia: 1, ruta: 1, camino: 1, x: -12, z: 11, dist: entre(96, 70, p), alza: entre(30, 36, p), giro: entre(34, 8, p), ox: movil ? 0 : 0.22, oy: movil ? 0.5 : 0.12 });

  const de = (sel: string, entrada: number, salida: number, estado: Tramo["estado"]): Tramo => {
    const c = caja(sel);
    return { desde: c.arriba - v * entrada, hasta: Math.max(c.abajo - v * (1 - salida), c.arriba - v * entrada + 1), estado };
  };
  const quien = caja(".mv-quien");
  const contacto = caja(".mv-contacto");
  return [
    { desde: 0, hasta: v * 0.15, estado: () => portada },
    de(".mv-viaje", -0.05, 0, viaje),
    de(".mv-origen", 0.2, 0.2 - 0, () => origen),
    de(".mv-redes", 0, 0, (p) => porPasos(redes, p)),
    de(".mv-gas-mapa", 0.3, 0, mapaGas),
    de(".mv-gas-frontera", 0.25, 0.1, frontera),
    de(".mv-plusa", 0.25, 0.05, plusa),
    de(".mv-servicios", 0, 0, servicios),
    { desde: quien.arriba - v * 0.35, hasta: quien.arriba, estado: () => fuera },
    { desde: quien.arriba + 1, hasta: contacto.arriba - v, estado: () => ({ ...NADA, ...final(0), bizkaia: 0, ruta: 0 }) },
    { desde: contacto.arriba - v * 0.5, hasta: contacto.abajo - v, estado: final },
  ].sort((a, b) => a.desde - b.desde);
};

export const estadoEn = (guion: Tramo[], y: number): Estado => {
  let i = guion.findIndex((tramo) => y <= tramo.hasta);
  if (i < 0) {
    i = guion.length - 1;
  }
  const tramo = guion[i];
  if (y >= tramo.desde) {
    // copia: quien la recibe le suma el ratón y la entrada, y el guion no debe cambiar
    return { ...tramo.estado(tope((y - tramo.desde) / Math.max(tramo.hasta - tramo.desde, 1))) };
  }
  const antes = guion[Math.max(i - 1, 0)];
  return mezclar(antes.estado(1), tramo.estado(0), suave(tope((y - antes.hasta) / Math.max(tramo.desde - antes.hasta, 1))));
};
