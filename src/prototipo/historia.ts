import { T } from "./textos";

export const FOLLETO = T.p3.folleto;

export const CIFRAS_BERMEO = [23, 9, 4, 1].map((valor, i) => ({ valor, texto: T.p3.cifras[i] }));

export const PAPELES = [
  { img: "/img/trayecto/paper-memoria.webp", doi: "10.5281/zenodo.24041572", enlace: "/papers/memoria-bide-eta/" },
  { img: "/img/trayecto/paper-tres-capas.webp", doi: "10.5281/zenodo.24286302", enlace: "/papers/three-layer-method/" },
  { img: "/img/trayecto/paper-pareada.webp", doi: "10.5281/zenodo.24286027", enlace: "/papers/paired-evaluation/" },
  { img: "/img/trayecto/paper-planificador.webp", doi: "10.5281/zenodo.24442212", enlace: "/papers/journey-planning-on-device/" },
].map((papel, i) => ({ ...papel, ...T.p8.papeles[i] }));

export const PIEZAS_PLUSA = [
  { clave: "movilidad", app: "Bide+", color: "#3FB68B", lado: "izquierda", x: -210, y: -52, w: 148, h: 104 },
  { clave: "energia", app: "Gasolinera+", color: "#FF7A1A", lado: "derecha", x: 62, y: -52, w: 148, h: 104 },
  { clave: "hosteleria", app: "Gastro+", color: "#E2577C", lado: "abajo", x: -52, y: 62, w: 104, h: 148 },
  { clave: "empresas", app: "Gastro+ Business", color: "#FFFFFF", lado: "arriba", x: -52, y: -210, w: 104, h: 148 },
];

export const METRICAS_BIDE = T.p5.metricas;

export const METRICAS_GAS = T.p6.metricas;

export const SERVICIOS = [
  { img: "/img/trayecto/zalbi-web.webp", img2: "/img/trayecto/plusa-web.webp", destino: "#parada-2" },
  { img: "/img/trayecto/bide-01.webp", destino: "#parada-5" },
  { img: "/img/trayecto/bermeo-panel.webp", img2: "/img/trayecto/plusa-panel.webp", destino: "#parada-3" },
  { img: "/img/trayecto/paper-pareada.webp", destino: "#parada-7" },
].map((servicio, i) => ({ ...servicio, ...T.p9.servicios[i] }));
