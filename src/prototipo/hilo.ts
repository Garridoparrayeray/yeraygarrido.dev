// El hilo de la portada: una sola línea que pasa de mapa a tele, a autobús, a surtidor y a la vía de la historia.
// Cada figura se reduce a los mismos puntos, así que cambiar de dibujo es mover puntos, como una cuerda.
type Punto = { x: number; y: number };
// «techos» es hasta dónde baja el texto de cada acto: en móvil el dibujo ocupa lo que queda
export type Medidas = { ancho: number; alto: number; movil: boolean; viaX: number; techos: number[] };
export type Caja = { x: number; y: number; w: number; h: number };

const N = 760;
const suave = (k: number) => k * k * (3 - 2 * k);
const tope = (k: number) => Math.min(Math.max(k, 0), 1);

/* ---------- Dibujos: cada uno es un solo trazo que entra por la izquierda y sale por la derecha ---------- */

const suelo = (m: Medidas) => {
  if (m.movil) {
    return m.alto * 0.945;
  }
  return m.alto * 0.885;
};

const centro = (m: Medidas) => {
  if (m.movil) {
    return m.ancho * 0.5;
  }
  return m.ancho * 0.725;
};

const n = (v: number) => v.toFixed(1);

const dibujarTele = (m: Medidas) => {
  const g = suelo(m);
  const cx = centro(m);
  let w = Math.min(m.ancho * 0.41, (m.alto * 0.52) / 0.6);
  if (m.movil) {
    w = Math.min(m.ancho * 0.9, (g - m.techos[0] - 14) / (0.58 * 1.56));
  }
  const h = w * 0.58;
  const pata = h * 0.16;
  const x = cx - w / 2;
  const y = g - pata - h;
  const r = w * 0.055;
  const bolita = w * 0.014;
  const antena = (dx: number, dy: number) => `L${n(cx + dx * w)},${n(y - dy * h)}a${n(bolita)},${n(bolita)} 0 1 1 0.1,0.1L${n(cx)},${n(y)}`;
  const d = [
    `M-60,${n(g)}L${n(cx - w * 0.24)},${n(g)}L${n(cx - w * 0.17)},${n(y + h)}L${n(x + r)},${n(y + h)}`,
    `Q${n(x)},${n(y + h)} ${n(x)},${n(y + h - r)}L${n(x)},${n(y + r)}Q${n(x)},${n(y)} ${n(x + r)},${n(y)}L${n(cx)},${n(y)}`,
    antena(-0.17, 0.27), antena(0.12, 0.33),
    `L${n(x + w - r)},${n(y)}Q${n(x + w)},${n(y)} ${n(x + w)},${n(y + r)}L${n(x + w)},${n(y + h - r)}Q${n(x + w)},${n(y + h)} ${n(x + w - r)},${n(y + h)}`,
    `L${n(cx + w * 0.17)},${n(y + h)}L${n(cx + w * 0.24)},${n(g)}L${n(m.ancho + 60)},${n(g)}`,
  ].join("");
  return { d, caja: { x, y, w, h } };
};

const altoMovil = (m: Medidas, acto: number) => {
  if (m.movil) {
    return Math.min(m.alto * 0.48, suelo(m) - m.techos[acto] - 22);
  }
  return Math.min(m.alto * 0.68, 760);
};

// Un autobús visto de frente que también es un móvil
const dibujarBus = (m: Medidas) => {
  const g = suelo(m);
  const cx = centro(m);
  const H = altoMovil(m, 1);
  const rueda = H * 0.05;
  const h = H - rueda;
  const w = h * 0.56;
  const x = cx - w / 2;
  const y = g - H;
  const b = y + h;
  const r = w * 0.15;
  const d = [
    `M-60,${n(g)}L${n(x + w * 0.1)},${n(g)}L${n(x + w * 0.1)},${n(b)}L${n(x + w * 0.27)},${n(b)}L${n(x + w * 0.27)},${n(g)}L${n(x + w * 0.1)},${n(g)}L${n(x + w * 0.1)},${n(b)}`,
    `Q${n(x)},${n(b)} ${n(x)},${n(b - r * 0.7)}L${n(x)},${n(y + h * 0.27)}`,
    `L${n(x - w * 0.15)},${n(y + h * 0.27)}L${n(x - w * 0.15)},${n(y + h * 0.13)}L${n(x - w * 0.06)},${n(y + h * 0.13)}L${n(x - w * 0.06)},${n(y + h * 0.21)}L${n(x)},${n(y + h * 0.21)}`,
    `L${n(x)},${n(y + r)}Q${n(x)},${n(y)} ${n(x + r)},${n(y)}L${n(x + w - r)},${n(y)}Q${n(x + w)},${n(y)} ${n(x + w)},${n(y + r)}L${n(x + w)},${n(y + h * 0.21)}`,
    `L${n(x + w * 1.06)},${n(y + h * 0.21)}L${n(x + w * 1.06)},${n(y + h * 0.13)}L${n(x + w * 1.15)},${n(y + h * 0.13)}L${n(x + w * 1.15)},${n(y + h * 0.27)}L${n(x + w)},${n(y + h * 0.27)}`,
    `L${n(x + w)},${n(b - r * 0.7)}Q${n(x + w)},${n(b)} ${n(x + w * 0.9)},${n(b)}L${n(x + w * 0.9)},${n(g)}L${n(x + w * 0.73)},${n(g)}L${n(x + w * 0.73)},${n(b)}L${n(x + w * 0.9)},${n(b)}L${n(x + w * 0.9)},${n(g)}L${n(m.ancho + 60)},${n(g)}`,
  ].join("");
  return { d, caja: { x, y, w, h } };
};

// Un surtidor que también es un móvil
const dibujarSurtidor = (m: Medidas) => {
  const g = suelo(m);
  const H = altoMovil(m, 2);
  const pie = H * 0.045;
  const h = H - pie;
  const w = h * 0.52;
  const cx = centro(m) - w * 0.16;
  const x = cx - w / 2;
  const d1 = x + w;
  const y = g - H;
  const b = y + h;
  const r = w * 0.13;
  const manguera = (ida: boolean) => {
    const puntos = [[d1, y + h * 0.52], [d1 + w * 0.15, y + h * 0.52], [d1 + w * 0.15, b - h * 0.2]];
    const punta = [[d1 + w * 0.43, y + h * 0.25], [d1 + w * 0.3, y + h * 0.15], [d1, y + h * 0.15]];
    const arco = w * 0.14;
    const punta2 = punta.slice(0, 2).reverse();
    if (ida) {
      return `L${puntos.map((p) => `${n(p[0])},${n(p[1])}`).join("L")}A${n(arco)},${n(arco)} 0 0 0 ${n(d1 + w * 0.43)},${n(b - h * 0.2)}L${punta.map((p) => `${n(p[0])},${n(p[1])}`).join("L")}`;
    }
    return `L${punta2.map((p) => `${n(p[0])},${n(p[1])}`).join("L")}L${n(d1 + w * 0.43)},${n(b - h * 0.2)}A${n(arco)},${n(arco)} 0 0 1 ${n(d1 + w * 0.15)},${n(b - h * 0.2)}L${n(puntos[1][0])},${n(puntos[1][1])}L${n(puntos[0][0])},${n(puntos[0][1])}`;
  };
  const d = [
    `M-60,${n(g)}L${n(x - w * 0.1)},${n(g)}L${n(x - w * 0.1)},${n(b)}L${n(x)},${n(b)}L${n(x)},${n(y + r)}Q${n(x)},${n(y)} ${n(x + r)},${n(y)}L${n(d1 - r)},${n(y)}Q${n(d1)},${n(y)} ${n(d1)},${n(y + r)}L${n(d1)},${n(y + h * 0.52)}`,
    manguera(true), manguera(false),
    `L${n(d1)},${n(b)}L${n(d1 + w * 0.1)},${n(b)}L${n(d1 + w * 0.1)},${n(g)}L${n(m.ancho + 60)},${n(g)}`,
  ].join("");
  return { d, caja: { x, y, w, h } };
};

/* ---------- La cuerda ---------- */

export type Hilo = {
  // 0 mapa, 1 tele, 2 autobús, 3 surtidor, 4 vía
  escena: number;
  // cuánto hay dibujado del mapa al entrar
  dibujado: number;
  colores: string[];
  colocar: (mapa: string, medidas: Medidas) => Caja[];
  pintar: () => void;
  bola: () => Punto;
  destruir: () => void;
};

const rgb = (color: string) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));

export const crearHilo = (lienzo: HTMLCanvasElement, conMovimiento: boolean, alMover: (punto: Punto) => void): Hilo => {
  const x = lienzo.getContext("2d") as CanvasRenderingContext2D;
  const figuras: Float32Array[] = [];
  const actual = new Float32Array(N * 2);
  const desvio = new Float32Array(N * 2);
  const ritmo = new Float32Array(N * 2);
  const medidor = document.createElementNS("http://www.w3.org/2000/svg", "path");
  let medidas: Medidas = { ancho: 1, alto: 1, movil: false, viaX: 0, techos: [] };
  let energia = 0;
  let marco = 0;
  let antes = 0;
  let sucio = true;
  let ultimaEscena = -1;
  let ultimoDibujado = -1;
  const raton = { x: -9999, y: -9999, dx: 0, dy: 0 };

  const muestrear = (d: string) => {
    medidor.setAttribute("d", d);
    const largo = medidor.getTotalLength();
    const puntos = new Float32Array(N * 2);
    for (let i = 0; i < N; i += 1) {
      const p = medidor.getPointAtLength((largo * i) / (N - 1));
      puntos[i * 2] = p.x;
      puntos[i * 2 + 1] = p.y;
    }
    return puntos;
  };

  const punto = (fraccion: number): Punto => {
    const i = tope(fraccion) * (N - 1);
    const a = Math.floor(i);
    const b = Math.min(a + 1, N - 1);
    const k = i - a;
    return { x: actual[a * 2] + (actual[b * 2] - actual[a * 2]) * k, y: actual[a * 2 + 1] + (actual[b * 2 + 1] - actual[a * 2 + 1]) * k };
  };

  const hilo: Hilo = {
    escena: 0,
    dibujado: 1,
    colores: ["#D5C6B1", "#D5C6B1", "#F5F3EE", "#FF7A1A", "#D5C6B1"],
    colocar: (mapa, nuevas) => {
      medidas = nuevas;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      lienzo.width = Math.round(medidas.ancho * dpr);
      lienzo.height = Math.round(medidas.alto * dpr);
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const tele = dibujarTele(medidas);
      const bus = dibujarBus(medidas);
      const surtidor = dibujarSurtidor(medidas);
      [mapa, tele.d, bus.d, surtidor.d, `M${medidas.viaX},0L${medidas.viaX},${medidas.alto}`].forEach((d, i) => {
        figuras[i] = muestrear(d);
      });
      sucio = true;
      return [tele.caja, bus.caja, surtidor.caja];
    },
    // La bola recorre el hilo entero mientras cambia de dibujo: es quien lo dibuja
    bola: () => {
      const paradas = [1, 0.03, 0.97, 0.03, 1];
      const i = Math.min(Math.floor(hilo.escena), 3);
      const k = suave(tope(hilo.escena - i));
      if (hilo.escena === 0) {
        return punto(hilo.dibujado);
      }
      return punto(paradas[i] + (paradas[i + 1] - paradas[i]) * k);
    },
    pintar: () => {
      sucio = true;
    },
    destruir: () => {
      cancelAnimationFrame(marco);
      window.removeEventListener("pointermove", alApuntar);
    },
  };

  const alApuntar = (evento: PointerEvent) => {
    const caja = lienzo.getBoundingClientRect();
    const px = evento.clientX - caja.left;
    const py = evento.clientY - caja.top;
    if (raton.x > -9000) {
      raton.dx += px - raton.x;
      raton.dy += py - raton.y;
    }
    raton.x = px;
    raton.y = py;
  };

  // Al pasar el ratón cerca, el hilo cede y vibra
  const vibrar = (dt: number) => {
    const empuje = Math.hypot(raton.dx, raton.dy);
    if (empuje > 0.5) {
      const fuerza = Math.min(empuje, 60) / empuje;
      for (let i = 0; i < N; i += 1) {
        const d = Math.hypot(actual[i * 2] - raton.x, actual[i * 2 + 1] - raton.y);
        if (d < 80) {
          const k = (1 - d / 80) ** 2 * 11 * fuerza;
          ritmo[i * 2] += raton.dx * k;
          ritmo[i * 2 + 1] += raton.dy * k;
          energia = 1;
        }
      }
    }
    raton.dx = 0;
    raton.dy = 0;
    if (energia < 0.002) {
      return false;
    }
    let suma = 0;
    const pasos = 2;
    const h = Math.min(dt, 0.034) / pasos;
    for (let paso = 0; paso < pasos; paso += 1) {
      for (let j = 0; j < N * 2; j += 1) {
        let izq = 0;
        let der = 0;
        if (j > 1) {
          izq = desvio[j - 2];
        }
        if (j < N * 2 - 2) {
          der = desvio[j + 2];
        }
        ritmo[j] += (-150 * desvio[j] + 2600 * (izq + der - 2 * desvio[j]) - 4.2 * ritmo[j]) * h;
      }
      for (let j = 0; j < N * 2; j += 1) {
        desvio[j] += ritmo[j] * h;
        suma = Math.max(suma, Math.abs(desvio[j]));
      }
    }
    energia = Math.min(suma, 1);
    if (energia < 0.05) {
      desvio.fill(0);
      ritmo.fill(0);
      energia = 0;
    }
    return true;
  };

  const trazar = (hasta: number) => {
    x.beginPath();
    x.moveTo(actual[0], actual[1]);
    for (let i = 1; i <= hasta; i += 1) {
      x.lineTo(actual[i * 2], actual[i * 2 + 1]);
    }
    x.stroke();
  };

  const dibujar = (ahora: number) => {
    marco = requestAnimationFrame(dibujar);
    const dt = (ahora - antes) / 1000;
    antes = ahora;
    if (figuras.length === 0) {
      return;
    }
    const s = hilo.escena;
    const vibra = conMovimiento && vibrar(dt);
    if (!sucio && !vibra && s === ultimaEscena && hilo.dibujado === ultimoDibujado) {
      return;
    }
    sucio = false;
    ultimaEscena = s;
    ultimoDibujado = hilo.dibujado;
    const i = Math.min(Math.floor(s), 3);
    const k = tope(s - i);
    const A = figuras[i];
    const B = figuras[i + 1];
    for (let j = 0; j < N; j += 1) {
      // El cambio corre por la cuerda de una punta a otra
      let fase = j / (N - 1);
      if (i % 2 === 0) {
        fase = 1 - fase;
      }
      const q = suave(tope(k * 1.55 - fase * 0.55));
      const arco = Math.sin(q * Math.PI) * medidas.alto * 0.05 * Math.sin(fase * 7);
      actual[j * 2] = A[j * 2] + (B[j * 2] - A[j * 2]) * q + desvio[j * 2];
      actual[j * 2 + 1] = A[j * 2 + 1] + (B[j * 2 + 1] - A[j * 2 + 1]) * q + arco + desvio[j * 2 + 1];
    }
    const a = rgb(hilo.colores[i]);
    const b = rgb(hilo.colores[i + 1]);
    const color = a.map((v, c) => Math.round(v + (b[c] - v) * suave(k))).join(",");
    x.clearRect(0, 0, medidas.ancho, medidas.alto);
    x.lineJoin = "round";
    x.lineCap = "round";
    const hasta = Math.round(hilo.dibujado * (N - 1));
    let grueso = 4;
    if (medidas.movil) {
      grueso = 3;
    }
    [[9, 0.018], [7.6, 0.022], [6.3, 0.028], [5.1, 0.036], [4, 0.046], [3, 0.06], [2.1, 0.09]].forEach(([veces, alfa]) => {
      x.strokeStyle = `rgba(${color},${alfa})`;
      x.lineWidth = grueso * veces;
      trazar(hasta);
    });
    x.strokeStyle = `rgb(${color})`;
    x.lineWidth = grueso;
    trazar(hasta);
    alMover(hilo.bola());
  };
  if (conMovimiento && window.matchMedia("(hover: hover)").matches) {
    window.addEventListener("pointermove", alApuntar, { passive: true });
  }
  marco = requestAnimationFrame(dibujar);
  return hilo;
};
