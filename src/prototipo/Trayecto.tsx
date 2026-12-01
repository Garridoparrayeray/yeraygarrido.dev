import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { RUTA_IDEAS } from "./rutaIdeas";

gsap.registerPlugin(ScrollTrigger, SplitText, MorphSVGPlugin);
// Los estados iniciales se escriben al momento: si quedan pendientes, un refresh de ScrollTrigger los deshace.
gsap.defaults({ lazy: false });

const INICIOS = [
  { anio: "2021", donde: "Fundación EDE", que: "Certificado de Profesionalidad en desarrollo web, en Bilbao: 590 horas y un 9 de media." },
  { anio: "2022", donde: "Reciclanet", que: "Mi primer trabajo como programador web." },
  { anio: "2022", donde: "42 Urduliz", que: "La piscina y el common core: C, algoritmos y Linux, aprendiendo entre compañeros." },
  { anio: "2024", donde: "CIFP Zornotza", que: "Grado superior de desarrollo de aplicaciones web en FP dual intensiva, hasta 2027. Sigo aquí, terminando el ciclo." },
  { anio: "2025", donde: "Glocalium", que: "Prácticas en Bilbao: dos plugins PHP desde cero, despliegues y auditorías de seguridad." },
];

const PASOS = [
  {
    img: "https://plusa.es/assets/apps/bide-plus/01.webp",
    etiqueta: "01 · En tu parada, en directo",
    titulo: "Cuándo llega el próximo autobús, en tiempo real.",
    texto: "Ves al instante las próximas salidas de tu parada: línea, destino, minutos reales y si el vehículo va adelantado o con retraso.",
    dato: "Datos en tiempo real en tu parada",
  },
  {
    img: "https://plusa.es/assets/apps/bide-plus/02.webp",
    etiqueta: "02 · El viaje, en vivo",
    titulo: "Sigue el recorrido parada a parada.",
    texto: "Comprueba dónde está tu vehículo ahora mismo, qué paradas ha pasado y cuánto falta exactamente hasta tu destino.",
    dato: "Seguimiento en vivo parada a parada",
  },
  {
    img: "https://plusa.es/assets/apps/bide-plus/03.webp",
    etiqueta: "03 · Horarios y línea en el mapa",
    titulo: "Toda la línea, sus paradas y sus horarios.",
    texto: "Elige una línea o parada y consulta su trazado completo en el mapa, con los horarios oficiales y los transbordos.",
    dato: "Mapa abierto de OpenStreetMap",
  },
  {
    img: "https://plusa.es/assets/apps/bide-plus/04.webp",
    etiqueta: "04 · Avisos de tus favoritos",
    titulo: "Incidencias de tus líneas y paradas, al momento.",
    texto: "Guarda tus paradas y redes habituales para tener a mano los avisos y cambios de los operadores en una sola pantalla.",
    dato: "Avisos oficiales de cada operador",
  },
  {
    img: "https://plusa.es/assets/apps/bide-plus/05.webp",
    etiqueta: "05 · 16 redes",
    titulo: "Ahora, 16 redes de transporte en una sola app.",
    texto: "Bizkaibus, Metro Bilbao, Euskotren, Renfe, Lurraldebus, Dbus, Villavesas, SNCF y ocho redes más: horarios, avisos y tiempo real allí donde el operador lo ofrece, todo con la misma forma de usarlo.",
    dato: "16 redes de Euskal Herria y alrededores",
  },
  {
    img: "",
    etiqueta: "06 · Y mucho más",
    titulo: "Esto es solo el principio.",
    texto: "Bide+ hace mucho más de lo que cabe aquí. Ábrela y descubre el resto, gratis.",
    dato: "",
  },
];

const BARRAS = [
  { clase: "bide", etiqueta: "Bideplus", valor: 64 },
  { clase: "oficial", etiqueta: "App oficial de Bizkaibus", valor: 39 },
  { clase: "horario", etiqueta: "Horario publicado", valor: 16 },
];

const LETRAS_YG = "M358 0V-365H566V0ZM6 -750H236L508 -404H415L686 -750H916L528 -257L395 -255Z M1708.0 -325Q1705.0 -257 1680.5 -195.5Q1656.0 -134 1609.5 -86.0Q1563.0 -38 1493.5 -11.0Q1424.0 16 1332.0 16Q1244.0 16 1167.0 -9.5Q1090.0 -35 1031.5 -85.0Q973.0 -135 940.5 -208.0Q908.0 -281 908.0 -375Q908.0 -469 941.0 -542.0Q974.0 -615 1033.5 -665.0Q1093.0 -715 1171.5 -740.5Q1250.0 -766 1343.0 -766Q1467.0 -766 1557.0 -728.0Q1647.0 -690 1702.0 -624.0Q1757.0 -558 1773.0 -471H1564.0Q1554.0 -509 1523.5 -536.5Q1493.0 -564 1447.5 -578.5Q1402.0 -593 1344.0 -593Q1274.0 -593 1223.0 -568.5Q1172.0 -544 1144.0 -495.5Q1116.0 -447 1116.0 -375Q1116.0 -302 1146.0 -252.0Q1176.0 -202 1231.5 -177.0Q1287.0 -152 1362.0 -152Q1435.0 -152 1491.0 -172.5Q1547.0 -193 1580.5 -233.0Q1614.0 -273 1619.0 -329ZM1382.0 -242V-388H1780.0V0H1633.0L1604.0 -297L1643.0 -242Z";

const PUNTOS = [
  { clave: "getxo", nombre: "Getxo", texto: "" },
  { clave: "bilbao", nombre: "Bilbao", texto: "Fundación EDE y prácticas en Glocalium." },
  { clave: "txurdinaga", nombre: "Txurdinaga", texto: "Empecé la FP." },
  { clave: "zornotza", nombre: "Zornotza", texto: "Termino el grado superior en FP dual." },
  { clave: "elantxobe", nombre: "Elantxobe", texto: "Aquí empezaron las ideas." },
];

const ORDEN_ETIQUETAS: Record<string, number[][]> = {
  getxo: [[0, -1], [1, -1], [-1, -1], [-1, 0], [1, 0], [0, 1]],
  bilbao: [[-1, 1], [-1, 0], [0, 1], [-1, -1], [1, 1]],
  txurdinaga: [[1, -1], [0, -1], [1, 1], [-1, -1], [0, 1]],
  zornotza: [[-1, -1], [1, 1], [0, 1], [-1, 1], [1, -1], [1, 0], [-1, 0]],
  elantxobe: [[-1, 0], [-1, 1], [-1, -1], [0, 1], [1, 1]],
};

const MENU = [
  { destino: "#parada-1", texto: "Trayecto" },
  { destino: "#parada-3", texto: "Productos" },
  { destino: "#siguientes", texto: "Clientes" },
  { destino: "#siguientes", texto: "Investigación" },
  { destino: "#siguientes", texto: "Contacto" },
];

const SIGUIENTES = [
  "Investigación, una línea propia",
  "Gasolinera+",
  "Zalbi Aisia y otros clientes",
  "Plusa",
  "Horión, mi empresa del dual",
  "En los medios y charlas",
  "Contacto",
];

const FRASE_GIRO = "Decidí seguir por mi cuenta y construir algo que me llenase.";

export default function Trayecto() {
  const raiz = useRef<HTMLDivElement>(null);
  const [menuAbierto, setMenuAbierto] = useState(false);

  useEffect(() => {
    if (!menuAbierto) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const alPulsar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        setMenuAbierto(false);
      }
    };
    window.addEventListener("keydown", alPulsar);
    return () => {
      window.removeEventListener("keydown", alPulsar);
      document.body.style.overflow = "";
    };
  }, [menuAbierto]);

  let claseCajon = "tr-cajon";
  if (menuAbierto) {
    claseCajon = "tr-cajon abierto";
  }

  useLayoutEffect(() => {
    const el = raiz.current;
    if (!el) {
      return;
    }

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
    const conMovimiento = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const escritorio = window.matchMedia("(min-width: 1024px)").matches;
    const ratonFino = window.matchMedia("(pointer: fine)").matches;
    const via = el.querySelector(".tr-via") as HTMLElement;
    const base = el.querySelector(".tr-via-base") as HTMLElement;
    const traza = el.querySelector(".tr-via-traza") as HTMLElement;
    const obras = el.querySelector(".tr-via-obras") as HTMLElement;
    const punto = el.querySelector(".tr-punto") as HTMLElement;
    const portada = el.querySelector(".tr-portada") as HTMLElement;
    const mapa = el.querySelector(".tr-mapa") as SVGSVGElement;
    const fantasma = el.querySelector(".tr-ruta-fantasma") as SVGPathElement;
    const ruta = el.querySelector(".tr-ruta") as SVGPathElement;
    const morfo = el.querySelector(".tr-ruta-morfo") as SVGPathElement;
    const bola = el.querySelector(".tr-bola") as SVGCircleElement;
    const onda = el.querySelector(".tr-onda") as SVGCircleElement;
    const fondo = el.querySelector(".tr-fondo") as HTMLElement;

    // La caja real de la portada (sin la barra de scroll): el SVG y las etiquetas comparten coordenadas.
    const ancho = portada.clientWidth;
    const alto = portada.clientHeight;
    const viaX = parseFloat(getComputedStyle(el).getPropertyValue("--via-x"));
    const centrado = new URLSearchParams(window.location.search).get("portada") === "centro";
    if (centrado) {
      el.classList.add("tr-centro");
    }
    const tElantxobe = RUTA_IDEAS.paradas.elantxobe.t;
    let largoRuta = 0;
    let enElantxobe = { x: 0, y: 0 };
    const colocarRuta = () => {
      const texto = (el.querySelector(".tr-portada-texto") as HTMLElement).getBoundingClientRect();
      let x0 = texto.right + 48;
      let x1 = ancho - 72;
      let y0 = 110;
      let y1 = alto - 70;
      if (centrado) {
        x0 = 120;
        x1 = ancho - 120;
        y0 = 112;
        y1 = alto - 58;
      }
      if (!escritorio) {
        x0 = 24;
        x1 = ancho - 24;
        y0 = texto.bottom + 52;
        y1 = alto - 44;
      }
      let cajaAncho = Math.max(x1 - x0, 120);
      if (cajaAncho * RUTA_IDEAS.aspecto > y1 - y0) {
        cajaAncho = Math.max((y1 - y0) / RUTA_IDEAS.aspecto, 120);
      }
      const cajaX = x0 + Math.max((x1 - x0 - cajaAncho) / 2, 0);
      const cajaY = y0 + Math.max((y1 - y0 - cajaAncho * RUTA_IDEAS.aspecto) / 2, 0);
      const situar = (x: number, y: number) => [cajaX + x * cajaAncho, cajaY + y * cajaAncho];
      const trazo = RUTA_IDEAS.puntos
        .map((p, i) => {
          const [x, y] = situar(p[0], p[1]);
          let orden = "L";
          if (i === 0) {
            orden = "M";
          }
          return `${orden}${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join("");
      mapa.setAttribute("viewBox", `0 0 ${ancho} ${alto}`);
      ruta.setAttribute("d", trazo);
      fantasma.setAttribute("d", trazo);
      morfo.setAttribute("d", trazo);
      largoRuta = ruta.getTotalLength();
      gsap.utils.toArray<SVGCircleElement>("[data-marca]", el).forEach((marca) => {
        const sitio = ruta.getPointAtLength(largoRuta * RUTA_IDEAS.paradas[marca.dataset.marca as keyof typeof RUTA_IDEAS.paradas].t);
        marca.setAttribute("cx", String(sitio.x));
        marca.setAttribute("cy", String(sitio.y));
      });
      const muestras: { x: number; y: number }[] = [];
      for (let k = 0; k <= 500; k += 1) {
        const m = ruta.getPointAtLength((largoRuta * k) / 500);
        muestras.push({ x: m.x, y: m.y });
      }
      const solapan = (a: { l: number; t: number; r: number; b: number }, c: { l: number; t: number; r: number; b: number }) =>
        a.l < c.r && c.l < a.r && a.t < c.b && c.t < a.b;
      const zonaTexto = { l: texto.left - 12, t: texto.top - 12, r: texto.right + 12, b: texto.bottom + 12 };
      const ocupadas: { l: number; t: number; r: number; b: number }[] = [];
      gsap.utils.toArray<HTMLElement>("[data-etiqueta]", el).forEach((etiqueta) => {
        const clave = etiqueta.dataset.etiqueta as keyof typeof RUTA_IDEAS.paradas;
        const parada = RUTA_IDEAS.paradas[clave];
        const [px, py] = situar(parada.x, parada.y);
        const w = etiqueta.offsetWidth;
        const h = etiqueta.offsetHeight;
        const altoTitulo = (etiqueta.querySelector("strong") as HTMLElement).offsetHeight;
        let hueco = 16;
        if (clave === "elantxobe") {
          hueco = 28;
        }
        let mejor = { x: px, y: py, sx: 0, caja: { l: px, t: py, r: px + w, b: py + h } };
        let mejorCoste = Number.POSITIVE_INFINITY;
        const opciones: number[][] = [];
        [1, 2.4].forEach((distancia) => {
          (ORDEN_ETIQUETAS[clave] || [[1, 0]]).forEach(([sx, sy]) => {
            opciones.push([sx, sy, distancia]);
          });
        });
        opciones.forEach(([sx, sy, distancia], orden) => {
          let x = px - w / 2;
          if (sx < 0) {
            x = px - w - hueco * distancia;
          }
          if (sx > 0) {
            x = px + hueco * distancia;
          }
          // A un lado, el nombre queda a la altura del punto y la frase debajo.
          let y = py - altoTitulo / 2;
          if (sy < 0) {
            y = py - h - (hueco - 2) * distancia;
          }
          if (sy > 0) {
            y = py + (hueco - 2) * distancia;
          }
          const caja = { l: x - 6, t: y - 6, r: x + w + 6, b: y + h + 6 };
          let coste = orden * 0.01;
          muestras.forEach((m) => {
            if (m.x > caja.l && m.x < caja.r && m.y > caja.t && m.y < caja.b) {
              coste += 1;
            }
          });
          ocupadas.forEach((c) => {
            if (solapan(caja, c)) {
              coste += 60;
            }
          });
          if (solapan(caja, zonaTexto)) {
            coste += 60;
          }
          if (caja.l < 8 || caja.r > ancho - 8 || caja.t < 84 || caja.b > alto - 8) {
            coste += 40;
          }
          if (coste < mejorCoste) {
            mejorCoste = coste;
            mejor = { x, y, sx, caja };
          }
        });
        etiqueta.style.left = `${mejor.x}px`;
        etiqueta.style.top = `${mejor.y}px`;
        let alineado = "center";
        if (mejor.sx < 0) {
          alineado = "right";
        }
        if (mejor.sx > 0) {
          alineado = "left";
        }
        etiqueta.style.textAlign = alineado;
        let eje = "center";
        if (mejor.sx < 0) {
          eje = "flex-end";
        }
        if (mejor.sx > 0) {
          eje = "flex-start";
        }
        etiqueta.style.alignItems = eje;
        ocupadas.push(mejor.caja);
      });
      const punto = ruta.getPointAtLength(largoRuta * tElantxobe);
      enElantxobe = { x: punto.x, y: punto.y };
      onda.setAttribute("cx", String(enElantxobe.x));
      onda.setAttribute("cy", String(enElantxobe.y));
      ruta.style.strokeDasharray = String(largoRuta);
    };
    colocarRuta();
    const viaje = { p: 0 };
    const pintarViaje = () => {
      const sitio = ruta.getPointAtLength(largoRuta * viaje.p);
      bola.setAttribute("cx", String(sitio.x));
      bola.setAttribute("cy", String(sitio.y));
      ruta.style.strokeDashoffset = String(largoRuta * (1 - viaje.p));
    };
    pintarViaje();

    const estado = { ys: [] as number[], yLinea: 0, yFin: 0, yObra: 0 };
    const marcas: HTMLElement[] = [];
    let cancelado = false;
    let lenis: Lenis | null = null;
    let tic: ((tiempo: number) => void) | null = null;
    let entradaActiva: gsap.core.Timeline | null = null;
    const saltarEntrada = () => {
      if (entradaActiva && entradaActiva.progress() < 1) {
        entradaActiva.progress(1);
        // Saltar la intro no da un golpe: portada y cabecera entran con un fundido corto.
        gsap.fromTo([portada, el.querySelector(".tr-cab")], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power1.out" });
      }
    };

    const pintar = () => {
      if (estado.ys.length === 0) {
        return;
      }
      const objetivo = window.scrollY + alto * 0.55;
      const solido = estado.yObra - estado.yLinea;
      const hecho = Math.min(Math.max(objetivo - estado.yLinea, 0), estado.yFin - estado.yLinea);
      traza.style.clipPath = `inset(0 0 ${Math.max(solido - hecho, 0)}px 0)`;
      punto.style.transform = `translate3d(0, ${estado.yLinea + hecho}px, 0)`;
      if (hecho > 0) {
        punto.style.opacity = "1";
        bola.style.opacity = "0";
      } else {
        punto.style.opacity = "0";
        bola.style.opacity = "1";
      }
      marcas.forEach((marca, i) => {
        if (estado.ys[i] <= estado.yLinea + hecho + 1) {
          marca.classList.add("activa");
        } else {
          marca.classList.remove("activa");
        }
      });
    };

    const medir = () => {
      const anclas = gsap.utils.toArray<HTMLElement>("[data-ancla]", el);
      const arriba = el.getBoundingClientRect().top + window.scrollY;
      const primerCapitulo = el.querySelector(".tr-capitulo") as HTMLElement;
      estado.yLinea = primerCapitulo.getBoundingClientRect().top + window.scrollY - arriba;
      estado.ys = anclas.map((ancla) => {
        const caja = ancla.getBoundingClientRect();
        return caja.top + window.scrollY - arriba + caja.height / 2;
      });
      const primeraObra = anclas.findIndex((ancla) => ancla.dataset.obra === "si");
      estado.yObra = estado.ys[primeraObra];
      estado.yFin = estado.ys[estado.ys.length - 1];
      via.style.height = `${el.scrollHeight}px`;
      base.style.top = `${estado.yLinea}px`;
      base.style.height = `${estado.yObra - estado.yLinea}px`;
      traza.style.top = `${estado.yLinea}px`;
      traza.style.height = `${estado.yObra - estado.yLinea}px`;
      obras.style.top = `${estado.yObra}px`;
      obras.style.height = `${estado.yFin - estado.yObra}px`;
      while (marcas.length < anclas.length) {
        const marca = document.createElement("div");
        via.insertBefore(marca, punto);
        marcas.push(marca);
      }
      anclas.forEach((ancla, i) => {
        let clase = "tr-marca";
        if (ancla.dataset.tipo === "sub") {
          clase = "tr-marca sub";
        }
        if (ancla.dataset.obra === "si") {
          clase = "tr-marca obra";
        }
        marcas[i].className = clase;
        marcas[i].style.top = `${estado.ys[i]}px`;
      });
      pintar();
    };

    const ctx = gsap.context(() => {}, el);

    if (conMovimiento && escritorio && ratonFino) {
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true, autoResize: true });
      lenis.on("scroll", ScrollTrigger.update);
      tic = (tiempo: number) => {
        if (lenis) {
          lenis.raf(tiempo * 1000);
        }
      };
      gsap.ticker.add(tic);
      gsap.ticker.lagSmoothing(0);
    }

    // Botones y menú: viaje animado hasta su parada.
    const alPulsarEnlace = (evento: MouseEvent) => {
      const enlace = (evento.target as Element).closest('a[href^="#"]');
      if (!enlace) {
        return;
      }
      const destino = el.querySelector(enlace.getAttribute("href") as string) as HTMLElement | null;
      if (!destino) {
        return;
      }
      evento.preventDefault();
      saltarEntrada();
      document.body.style.overflow = "";
      if (lenis) {
        lenis.scrollTo(destino, { duration: 1.8 });
        return;
      }
      let comportamiento: ScrollBehavior = "auto";
      if (conMovimiento) {
        comportamiento = "smooth";
      }
      destino.scrollIntoView({ behavior: comportamiento });
    };
    el.addEventListener("click", alPulsarEnlace);

    // Al recargar se vuelve al mismo sitio del trayecto.
    const guardarPosicion = () => {
      try {
        sessionStorage.setItem("trayecto-y", String(Math.round(window.scrollY)));
      } catch {
        // Sin almacenamiento: al recargar se empieza arriba.
      }
    };
    window.addEventListener("pagehide", guardarPosicion);
    const posicionGuardada = () => {
      const navegacion = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (!navegacion || (navegacion.type !== "reload" && navegacion.type !== "back_forward")) {
        return 0;
      }
      try {
        return Number(sessionStorage.getItem("trayecto-y")) || 0;
      } catch {
        return 0;
      }
    };

    document.fonts.ready.then(() => {
      if (cancelado) {
        return;
      }
      colocarRuta();
      pintarViaje();
      const volverA = posicionGuardada();
      ctx.add(() => {
        ScrollTrigger.create({ start: 0, end: "max", onUpdate: pintar });

        if (!conMovimiento) {
          viaje.p = tElantxobe;
          pintarViaje();
          gsap.set(".tr-entrada", { autoAlpha: 0 });
          return;
        }

        const capaEntrada = el.querySelector(".tr-entrada") as HTMLElement;
        const logoEntrada = el.querySelector(".tr-entrada-logo") as SVGSVGElement;
        const puntoEntrada = el.querySelector(".tr-entrada-punto") as SVGPathElement;
        const logoCabecera = el.querySelector(".tr-logo svg") as SVGSVGElement;
        const vuelo = el.querySelector(".tr-vuelo") as HTMLElement;
        const cajaPunto = puntoEntrada.getBoundingClientRect();
        const cajaLogo = logoEntrada.getBoundingClientRect();
        const cajaCabecera = logoCabecera.getBoundingClientRect();
        const enGetxo = ruta.getPointAtLength(0);
        const circulo = "M1834.8,-73.9a89.9,89.9 0 1,0 179.8,0a89.9,89.9 0 1,0 -179.8,0z";
        const cruz = "M1897.7,-178.9h54v78h78v54h-78v78h-54v-78h-78v-54h78z";
        gsap.set(vuelo, {
          x: cajaPunto.left + cajaPunto.width / 2,
          y: cajaPunto.top + cajaPunto.height / 2,
          xPercent: -50,
          yPercent: -50,
          width: cajaPunto.width,
          height: cajaPunto.height,
          autoAlpha: 0,
        });

        // El punto del logo aterriza en Getxo o, al recargar a mitad de página, en el punto que toque ahí.
        const destinoVuelo = () => {
          if (volverA === 0) {
            return { x: enGetxo.x, y: enGetxo.y };
          }
          let visible: Element = bola;
          if (punto.style.opacity === "1") {
            visible = punto;
          }
          const caja = visible.getBoundingClientRect();
          return { x: caja.left + caja.width / 2, y: caja.top + caja.height / 2 };
        };

        const entrada = gsap.timeline({ defaults: { ease: "power3.out" } });
        entradaActiva = entrada;
        entrada.set(logoCabecera, { autoAlpha: 0 }, 0);
        entrada.set([bola, punto], { visibility: "hidden" }, 0);
        entrada.set(".tr-cab .tr-menu, .tr-cab .tr-idiomas, .tr-cab-cv", { autoAlpha: 0 }, 0);
        entrada.from(logoEntrada, { autoAlpha: 0, scale: 0.94, transformOrigin: "50% 50%", duration: 0.6 }, 0);
        entrada.to(puntoEntrada, { morphSVG: cruz, duration: 0.3, ease: "power2.inOut" }, 0.6);
        entrada.to(puntoEntrada, { rotation: 360, scale: 1.15, svgOrigin: "1924.7 -73.9", duration: 0.55, ease: "power2.inOut" }, 0.7);
        entrada.to(puntoEntrada, { scale: 1, svgOrigin: "1924.7 -73.9", duration: 0.25 }, 1.25);
        entrada.to(puntoEntrada, { morphSVG: circulo, duration: 0.25, ease: "power2.inOut" }, 1.3);
        entrada.set(vuelo, { autoAlpha: 1 }, 1.6);
        entrada.set(puntoEntrada, { autoAlpha: 0 }, 1.6);
        entrada.to(vuelo, { x: () => destinoVuelo().x, duration: 0.9, ease: "power2.inOut" }, 1.6);
        entrada.to(vuelo, { y: () => destinoVuelo().y, duration: 0.9, ease: "power2.in" }, 1.6);
        entrada.to(vuelo, { width: 18, height: 18, duration: 0.9, ease: "power2.inOut" }, 1.6);
        entrada.to(logoEntrada, {
          x: cajaCabecera.left - cajaLogo.left,
          y: cajaCabecera.top - cajaLogo.top,
          scale: cajaCabecera.width / cajaLogo.width,
          transformOrigin: "0 0",
          duration: 0.9,
          ease: "power3.inOut",
        }, 1.6);
        entrada.to(capaEntrada, { backgroundColor: "rgba(10, 10, 12, 0)", duration: 0.8, ease: "power2.out" }, 1.7);
        entrada.set(logoCabecera, { autoAlpha: 1 }, 2.5);
        entrada.set(capaEntrada, { autoAlpha: 0 }, 2.5);
        entrada.set(vuelo, { autoAlpha: 0 }, 2.5);
        entrada.set([bola, punto], { visibility: "visible" }, 2.5);
        entrada.to(".tr-cab .tr-menu, .tr-cab .tr-idiomas, .tr-cab-cv", { autoAlpha: 1, duration: 0.6, stagger: 0.05 }, 2.4);

        if (volverA > 0) {
          // Recarga a mitad de página: la portada no se ve, así que la ruta queda ya hecha.
          viaje.p = tElantxobe;
          pintarViaje();
        } else {
          entrada.from(fantasma, { opacity: 0, duration: 1.2 }, 1.8);
          entrada.fromTo(
            ".tr-nombre-visible",
            { clipPath: "inset(-12% 100% -28% 0%)", x: -36 },
            { clipPath: "inset(-12% 0% -28% 0%)", x: 0, duration: 1.15, stagger: 0.16, ease: "expo.out" },
            2.4
          );
          entrada.from(".tr-antetitulo, .tr-lema, .tr-portada .tr-acciones", { autoAlpha: 0, y: 20, duration: 0.8, stagger: 0.1 }, 2.7);
          const salidaViaje = 2.5;
          const duracionViaje = 4.2;
          // Inversa de power2.inOut (cúbica): cada etiqueta sale cuando la bola pasa por su parada.
          const momento = (t: number) => {
            let u = 1 - Math.cbrt(2 * (1 - t)) / 2;
            if (t < 0.5) {
              u = Math.cbrt(t / 4);
            }
            return salidaViaje + u * duracionViaje;
          };
          entrada.to(viaje, { p: tElantxobe, duration: duracionViaje, ease: "power2.inOut", onUpdate: pintarViaje }, salidaViaje);
          gsap.utils.toArray<HTMLElement>("[data-etiqueta]", el).forEach((etiqueta) => {
            const clave = etiqueta.dataset.etiqueta as keyof typeof RUTA_IDEAS.paradas;
            entrada.from(etiqueta, { autoAlpha: 0, y: 10, duration: 0.6 }, momento(RUTA_IDEAS.paradas[clave].t));
          });
          // Cada parada deja su punto blanco cuando la bola pasa por ella (Getxo, al aterrizar).
          gsap.utils.toArray<SVGCircleElement>("[data-marca]", el).forEach((marca) => {
            const clave = marca.dataset.marca as keyof typeof RUTA_IDEAS.paradas;
            entrada.fromTo(
              marca,
              { autoAlpha: 0, scale: 0 },
              { autoAlpha: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(2.5)" },
              momento(RUTA_IDEAS.paradas[clave].t)
            );
          });
          entrada.fromTo(onda, { attr: { r: 9 }, opacity: 0.9 }, { attr: { r: 90 }, opacity: 0, duration: 1.6, ease: "power2.out", immediateRender: false }, salidaViaje + duracionViaje);
        }
        window.addEventListener("wheel", saltarEntrada, { passive: true });
        window.addEventListener("touchstart", saltarEntrada, { passive: true });
        window.addEventListener("keydown", saltarEntrada);
        window.addEventListener("pointerdown", saltarEntrada);
        const salida = { k: 0 };
        const recta = `M${viaX},0 L${viaX},${alto}`;
        const enderezar = gsap.timeline({
          scrollTrigger: { trigger: portada, start: "top top", end: "+=85%", pin: true, scrub: 0.8 },
        });
        enderezar.fromTo(".tr-portada-texto", { x: 0, autoAlpha: 1 }, { x: -90, autoAlpha: 0, duration: 0.35, ease: "power2.in", immediateRender: false }, 0.02);
        enderezar.fromTo(".tr-mapa-textos", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, immediateRender: false }, 0.02);
        enderezar.fromTo(".tr-capa-fantasma, .tr-marcas-mapa", { opacity: 1 }, { opacity: 0, duration: 0.25, immediateRender: false }, 0.02);
        enderezar.set(morfo, { opacity: 1 }, 0.2);
        enderezar.set(ruta, { opacity: 0 }, 0.2);
        enderezar.to(morfo, { morphSVG: { shape: recta, shapeIndex: 0 }, duration: 0.7, ease: "power3.inOut" }, 0.2);
        enderezar.to(salida, {
          k: 1,
          duration: 0.7,
          ease: "power3.inOut",
          onUpdate: () => {
            bola.setAttribute("cx", String(enElantxobe.x + (viaX - enElantxobe.x) * salida.k));
            bola.setAttribute("cy", String(enElantxobe.y + (alto - enElantxobe.y) * salida.k));
          },
        }, 0.2);
        enderezar.to({}, { duration: 0.1 });

        const giro = el.querySelector(".tr-giro") as HTMLElement;
        const palabras = SplitText.create(".tr-giro-frase", { type: "words" });
        const giroTl = gsap.timeline({
          scrollTrigger: { trigger: giro, start: "top top", end: "+=130%", pin: true, scrub: 0.6 },
        });
        giroTl.fromTo(palabras.words, { opacity: 0.12 }, { opacity: 1, stagger: 0.08, duration: 0.4, ease: "none" });
        giroTl.from(".tr-giro-nota", { autoAlpha: 0, y: 20, duration: 0.5 });

        const tour = el.querySelector(".tr-tour") as HTMLElement;
        const tarjeta = tour.querySelector(".tr-tarjeta") as HTMLElement;
        const imagenes = gsap.utils.toArray<HTMLElement>(".tr-tour-img", tour);
        const pasos = gsap.utils.toArray<HTMLElement>(".tr-paso", tour);
        const segmentos = gsap.utils.toArray<HTMLElement>(".tr-tour-barra i", tour);
        gsap.set(imagenes, { autoAlpha: 0 });
        gsap.set(imagenes[0], { autoAlpha: 1 });
        gsap.set(pasos, { autoAlpha: 0, y: 40 });
        gsap.set(pasos[0], { autoAlpha: 1, y: 0 });
        gsap.set(segmentos, { scaleX: 0 });
        gsap.set(segmentos[0], { scaleX: 1 });
        const recorridoTour = gsap.timeline({
          scrollTrigger: { trigger: tour, start: "top top", end: `+=${PASOS.length * 80}%`, pin: true, scrub: 0.6 },
        });
        recorridoTour.to({}, { duration: 0.6 });
        pasos.forEach((paso, k) => {
          if (k === 0) {
            return;
          }
          const giroMedio = -180 * (2 * k - 1);
          const inicio = recorridoTour.duration();
          const cambio = inicio + 0.5;
          recorridoTour.to(tarjeta, { rotationY: giroMedio, duration: 0.5, ease: "power2.in" }, inicio);
          recorridoTour.to(pasos[k - 1], { autoAlpha: 0, y: -24, duration: 0.08, ease: "none" }, cambio - 0.08);
          recorridoTour.fromTo(paso, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.1, ease: "power2.out", immediateRender: false }, cambio);
          recorridoTour.to(segmentos[k], { scaleX: 1, duration: 0.5, ease: "none" }, cambio);
          if (k < imagenes.length) {
            recorridoTour.set(imagenes, { autoAlpha: 0 }, cambio);
            recorridoTour.set(imagenes[k], { autoAlpha: 1 }, cambio);
            recorridoTour.to(tarjeta, { rotationY: giroMedio - 180, duration: 0.5, ease: "power2.out" }, cambio);
          }
          if (k === imagenes.length - 1) {
            recorridoTour.fromTo(imagenes[k], { yPercent: 0 }, { yPercent: -64, duration: 1.2, ease: "none" }, cambio + 0.5);
          }
          recorridoTour.to({}, { duration: 0.6 });
        });

        gsap.utils.toArray<HTMLElement>(".tr-titulo").forEach((titulo) => {
          const partido = SplitText.create(titulo, { type: "lines", mask: "lines" });
          gsap.from(partido.lines, {
            yPercent: 110,
            duration: 1.1,
            stagger: 0.09,
            ease: "power4.out",
            scrollTrigger: { trigger: titulo, start: "top 82%" },
          });
        });

        gsap.utils.toArray<HTMLElement>(".tr-aparece").forEach((bloque) => {
          gsap.from(bloque, {
            autoAlpha: 0,
            y: 36,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: bloque, start: "top 86%" },
          });
        });

        gsap.utils.toArray<HTMLElement>(".tr-hito").forEach((hito) => {
          ScrollTrigger.create({ trigger: hito, start: "top 62%", end: "bottom 38%", toggleClass: "encendido" });
        });

        gsap.utils.toArray<HTMLElement>(".tr-parada").forEach((rotulo) => {
          ScrollTrigger.create({
            trigger: rotulo,
            start: "center 55%",
            onEnter: () => rotulo.classList.add("llegada"),
            onLeaveBack: () => rotulo.classList.remove("llegada"),
          });
        });

        const bide = el.querySelector(".tr-bide") as HTMLElement;
        const verde = getComputedStyle(el).getPropertyValue("--bide-fondo").trim();
        const noche = getComputedStyle(el).getPropertyValue("--noche").trim();
        gsap.fromTo(fondo, { backgroundColor: noche }, {
          backgroundColor: verde,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: bide, start: "top 80%", end: "top 30%", scrub: true },
        });
        gsap.fromTo(fondo, { backgroundColor: verde }, {
          backgroundColor: noche,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: ".tr-fin", start: "top 70%", end: "top 25%", scrub: true },
        });

        gsap.utils.toArray<HTMLElement>(".tr-barra").forEach((barra) => {
          const relleno = barra.querySelector(".tr-relleno") as HTMLElement;
          const valor = barra.querySelector(".tr-valor") as HTMLElement;
          const meta = Number(barra.dataset.valor);
          const cuenta = { n: 0 };
          const tl = gsap.timeline({ scrollTrigger: { trigger: barra, start: "top 85%" } });
          tl.fromTo(relleno, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "power3.out" }, 0);
          tl.to(cuenta, {
            n: meta,
            duration: 1.4,
            ease: "power3.out",
            onUpdate: () => {
              valor.textContent = `${Math.round(cuenta.n)} %`;
            },
          }, 0);
        });
      });

      ScrollTrigger.addEventListener("refresh", medir);
      ScrollTrigger.refresh();

      // Recarga a mitad de página: bajo la capa de la intro, cada escena (y el punto) ya en su sitio.
      if (volverA > 0) {
        if (lenis) {
          lenis.scrollTo(volverA, { immediate: true, force: true });
        } else {
          window.scrollTo(0, volverA);
        }
        ScrollTrigger.update();
        ScrollTrigger.getAll().forEach((disparo) => {
          const retraso = disparo.getTween();
          if (retraso) {
            retraso.progress(1);
          }
        });
        pintar();
      }
    });

    return () => {
      cancelado = true;
      window.removeEventListener("wheel", saltarEntrada);
      window.removeEventListener("touchstart", saltarEntrada);
      window.removeEventListener("keydown", saltarEntrada);
      window.removeEventListener("pointerdown", saltarEntrada);
      window.removeEventListener("pagehide", guardarPosicion);
      el.removeEventListener("click", alPulsarEnlace);
      el.classList.remove("tr-centro");
      ScrollTrigger.removeEventListener("refresh", medir);
      ctx.revert();
      marcas.forEach((marca) => marca.remove());
      if (tic) {
        gsap.ticker.remove(tic);
      }
      if (lenis) {
        lenis.destroy();
      }
    };
  }, []);

  return (
    <div className="tr" ref={raiz}>
      <div className="tr-fondo" aria-hidden="true" />

      <div className="tr-entrada" aria-hidden="true">
        <svg className="tr-entrada-logo" viewBox="-87.8 -859.8 2196.3 969.7">
          <path fill="#F5F3EE" d={LETRAS_YG} />
          <path className="tr-entrada-punto" fill="#D5C6B1" d="M1834.8,-73.9a89.9,89.9 0 1,0 179.8,0a89.9,89.9 0 1,0 -179.8,0z" />
        </svg>
      </div>
      <div className="tr-vuelo" aria-hidden="true" />

      <header className="tr-cab">
        <a className="tr-logo" href="/" aria-label="Yeray Garrido, inicio">
          <svg viewBox="-87.8 -859.8 2196.3 969.7" aria-hidden="true">
            <path fill="#F5F3EE" d={LETRAS_YG} />
            <circle cx="1924.7" cy="-73.9" r="89.9" fill="#D5C6B1" />
          </svg>
        </a>
        <nav className="tr-menu" aria-label="Secciones">
          <a href="#parada-1">Trayecto</a>
          <a href="#parada-3">Productos</a>
          <a href="#siguientes">Clientes</a>
          <a href="#siguientes">Investigación</a>
          <a href="#siguientes">Contacto</a>
        </nav>
        <div className="tr-idiomas" aria-label="Idioma">
          <span className="activo">ES</span>
          <span>EU</span>
          <span>EN</span>
        </div>
        <a className="tr-boton tr-boton-claro tr-cab-cv" href="/CV_YerayGarrido_es.pdf">Descargar CV</a>
        <button
          type="button"
          className="tr-hamburguesa"
          aria-label="Menú"
          aria-expanded={menuAbierto}
          aria-controls="tr-cajon"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          <span />
          <span />
        </button>
      </header>

      <div id="tr-cajon" className={claseCajon} aria-hidden={!menuAbierto}>
        <div className="tr-cajon-velo" onClick={() => setMenuAbierto(false)} />
        <div className="tr-cajon-panel" role="dialog" aria-modal={menuAbierto} aria-label="Menú">
          <div className="tr-cajon-cabeza">
            <span>Menú</span>
            <span className="tr-gris">Bilbao</span>
          </div>
          <nav className="tr-cajon-enlaces">
            {MENU.map((entrada, i) => (
              <a key={entrada.texto} href={entrada.destino} style={{ transitionDelay: `${60 + i * 35}ms` }} onClick={() => setMenuAbierto(false)}>
                <span className="tr-cajon-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="tr-cajon-texto">{entrada.texto}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14m0 0l-6-6m6 6l-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
            ))}
          </nav>
          <div className="tr-cajon-pie">
            <span className="tr-gris">Idioma</span>
            <div className="tr-cajon-idiomas">
              <span className="activo">ES</span>
              <span>EN</span>
              <span>EU</span>
            </div>
            <a className="tr-boton tr-boton-claro" href="/CV_YerayGarrido_es.pdf">Descargar CV</a>
          </div>
        </div>
      </div>

      <div className="tr-via" aria-hidden="true">
        <div className="tr-via-base" />
        <div className="tr-via-traza" />
        <div className="tr-via-obras" />
        <div className="tr-punto" />
      </div>

      <main>
        <section className="tr-portada">
          <svg className="tr-mapa" aria-hidden="true">
            <g className="tr-capa-fantasma">
              <path className="tr-ruta-fantasma" />
            </g>
            <path className="tr-ruta" />
            <path className="tr-ruta-morfo" />
            <g className="tr-marcas-mapa">
              {PUNTOS.map((punto) => {
                let radio = 5;
                if (punto.clave === "getxo") {
                  radio = 7;
                }
                return <circle key={punto.clave} data-marca={punto.clave} r={radio} />;
              })}
            </g>
            <circle className="tr-onda" r="9" />
            <circle className="tr-bola" r="9" />
          </svg>
          <div className="tr-mapa-textos">
            {PUNTOS.map((punto) => (
              <span key={punto.clave} className={`tr-etq tr-etq-${punto.clave}`} data-etiqueta={punto.clave}>
                <strong>{punto.nombre}</strong>
                {punto.texto && <span>{punto.texto}</span>}
              </span>
            ))}
          </div>
          <div className="tr-portada-texto">
            <p className="tr-antetitulo">Ingeniero de software y creador de productos digitales</p>
            <h1 className="tr-nombre">
              <span className="tr-sr">Yeray Garrido</span>
              <span className="tr-nombre-visible" aria-hidden="true">Yeray</span>
              <span className="tr-nombre-visible" aria-hidden="true">Garrido</span>
            </h1>
            <p className="tr-lema">
              En este trayecto, de Getxo a Elantxobe, surgieron mis ideas y fue creciendo el programador que soy. <strong>Esta es la historia.</strong>
            </p>
            <div className="tr-acciones">
              <a className="tr-boton tr-boton-claro" href="#parada-3">Ver productos digitales</a>
              <a className="tr-boton tr-boton-borde" href="#parada-1">Leer la historia</a>
            </div>
          </div>
        </section>

        <section className="tr-capitulo" id="parada-1">
          <div className="tr-cap-cab tr-cap-primera">
            <p className="tr-parada" data-ancla="si">Parada 1</p>
            <h2 className="tr-titulo">Pero esto empezó antes</h2>
            <p className="tr-texto tr-aparece">Empecé como un desarrollador más: certificaciones, primeros trabajos y muchos proyectos para aprender.</p>
          </div>
          <ol className="tr-hitos">
            {INICIOS.map((hito) => (
              <li key={hito.donde} className="tr-hito" data-ancla="si" data-tipo="sub">
                <span className="tr-hito-anio">{hito.anio}</span>
                <span className="tr-hito-donde">{hito.donde}</span>
                <span className="tr-hito-que">{hito.que}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="tr-capitulo" id="parada-2">
          <div className="tr-cap-cab tr-cap-corta">
            <p className="tr-parada" data-ancla="si">Parada 2</p>
          </div>
          <div className="tr-giro">
            <p className="tr-giro-contexto">2025, mientras seguía estudiando una FP dual intensiva</p>
            <p className="tr-giro-frase">{FRASE_GIRO}</p>
            <p className="tr-giro-nota">Mi primer cliente fue Zalbi Aisia: su web corporativa, de principio a fin. Y el resto es historia.</p>
          </div>
        </section>

        <section className="tr-capitulo tr-bide" id="parada-3">
          <div className="tr-cap-cab">
            <p className="tr-parada" data-ancla="si">
              Parada 3
              <span className="tr-marca-producto">Bizkaibus<span className="tr-mas">+</span></span>
              <span className="tr-marca-producto">Bideplus (Bide<span className="tr-mas">+</span>)</span>
            </p>
            <h2 className="tr-titulo">De Bizkaibus+ a Bide+</h2>
            <p className="tr-texto tr-aparece">
              Todo arrancó con una queja en casa: con la app oficial de Bizkaibus costaba saber cuándo pasaba el siguiente autobús. Así nació Bizkaibus+, la primera versión: la respuesta en dos segundos.
            </p>
            <p className="tr-texto tr-aparece">
              Lo que funcionó con Bizkaibus+ lo llevé al metro, el tren, el tranvía y los autobuses de toda Euskadi, y después de Euskal Herria. Así nació Bide+ (Bideplus): dieciséis redes en una sola app, en cuatro idiomas, con horarios sin conexión y sin rastreadores.
            </p>
          </div>
          <div className="tr-tour">
            <div className="tr-tour-escenario">
              <div className="tr-tarjeta">
                <div className="tr-cara tr-cara-frente">
                  {PASOS.filter((paso) => paso.img).map((paso, i) => {
                    let clase = "tr-tour-img";
                    if (i > 0) {
                      clase = "tr-tour-img oculta";
                    }
                    return <img key={paso.img} className={clase} src={paso.img} alt={paso.titulo} width={540} />;
                  })}
                </div>
                <div className="tr-cara tr-cara-dorso" aria-hidden="true">
                  <span className="tr-dorso-logo">B<span className="tr-mas">+</span></span>
                </div>
              </div>
            </div>
            <div className="tr-tour-textos">
              {PASOS.map((paso) => (
                <article key={paso.etiqueta} className="tr-paso">
                  <p className="tr-paso-etiqueta">{paso.etiqueta}</p>
                  <h3 className="tr-paso-titulo">{paso.titulo}</h3>
                  <p className="tr-paso-texto">{paso.texto}</p>
                  {paso.dato && <span className="tr-paso-dato">{paso.dato}</span>}
                  {!paso.img && <a className="tr-boton tr-boton-claro" href="https://www.bideplus.eus/">Abrir Bide+</a>}
                </article>
              ))}
            </div>
            <div className="tr-tour-barra" aria-hidden="true">
              {PASOS.map((paso) => (
                <span key={paso.etiqueta}><i /></span>
              ))}
            </div>
          </div>
          <div className="tr-prueba">
            <h3 className="tr-prueba-titulo tr-aparece">¿Cuántas llegadas aciertan con un margen de dos minutos?</h3>
            {BARRAS.map((barra) => (
              <div key={barra.clase} className={`tr-barra ${barra.clase}`} data-valor={barra.valor}>
                <span className="tr-etiqueta">{barra.etiqueta}</span>
                <div className="tr-pista">
                  <div className="tr-relleno" style={{ width: `${barra.valor}%` }} />
                </div>
                <span className="tr-valor">{barra.valor} %</span>
              </div>
            ))}
            <p className="tr-nota tr-aparece">555.744 predicciones emparejadas durante seis días en 59 paradas de Bizkaia.</p>
            <div className="tr-acciones tr-aparece">
              <a className="tr-boton tr-boton-claro" href="https://www.bideplus.eus/">Abrir Bideplus</a>
              <a className="tr-boton tr-boton-borde" href="/papers/paired-evaluation/">Leer el estudio</a>
            </div>
          </div>
        </section>

        <section className="tr-fin" id="siguientes">
          <h2 className="tr-fin-titulo">Siguientes paradas</h2>
          <p className="tr-gris tr-fin-nota">Tramo en obras: el prototipo llega hasta aquí.</p>
          <ul className="tr-obras">
            {SIGUIENTES.map((nombre) => (
              <li key={nombre} data-ancla="si" data-obra="si">{nombre}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
