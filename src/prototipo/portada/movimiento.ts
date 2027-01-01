import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { conMiles } from "../piezas";
import { estadoEn, montarGuion, pasoDe, type Tramo } from "./escenas";
import { Mundo } from "./mundo";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Cuándo se lee cada parada, en proporción de lo andado: Bilbao y Txurdinaga están a un paso y se turnan
const VENTANAS: Record<string, [number, number]> = {
  urduliz: [0, 0.08], romo: [0.1, 0.225], bilbao: [0.25, 0.345], txurdinaga: [0.36, 0.48], zornotza: [0.57, 0.74], elantxobe: [0.93, 0.999],
};

const ESCALAS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];

// El número gira como un cuentakilómetros: cada cifra es una tira del 0 al 9
export const rodar = (el: HTMLElement, n: number) => {
  const cifras = String(Math.round(n)).padStart(el.querySelectorAll("[data-cifra]").length, " ");
  let visto = false;
  let i = 0;
  const em = parseFloat(getComputedStyle(el).fontSize) || 1;
  Array.from(el.children).forEach((hijo) => {
    const parte = hijo as HTMLElement;
    if (!("cifra" in parte.dataset)) {
      parte.classList.toggle("fuera", !visto);
      return;
    }
    const c = cifras[i];
    i += 1;
    visto = visto || c !== " ";
    parte.classList.toggle("fuera", c === " ");
    parte.style.setProperty("--n", c === " " ? "0" : c);
    // cada cifra ocupa lo suyo: un 1 no deja el hueco de un 8
    const letra = parte.querySelectorAll("b")[Number(c)];
    if (c !== " " && letra) {
      parte.style.width = `${(letra.offsetWidth / em).toFixed(3)}em`;
    }
  });
};

// Los titulares suben línea a línea desde detrás de un borde
const titulares = (raiz: HTMLElement) => {
  raiz.querySelectorAll<HTMLElement>("[data-sube]").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (partes) => gsap.from(partes.lines, {
        yPercent: 112,
        duration: 1.15,
        stagger: 0.09,
        ease: "power4.out",
        scrollTrigger: { trigger: el, start: "top 84%", once: true },
      }),
    });
  });
  raiz.querySelectorAll<HTMLElement>("[data-aparece]").forEach((el) => {
    gsap.from(el, { y: 28, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });
};

const secciones = (raiz: HTMLElement) => {
  // Quién soy: el texto se enciende palabra a palabra según se lee
  const relato = raiz.querySelector<HTMLElement>(".mv-relato");
  if (relato) {
    SplitText.create(relato, {
      type: "words",
      autoSplit: true,
      onSplit: (partes) => gsap.fromTo(partes.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: relato, start: "top 78%", end: "bottom 48%", scrub: 0.4 } }),
    });
  }
  // Las fotos se destapan y se mueven un poco dentro de su marco
  raiz.querySelectorAll<HTMLElement>("[data-marco]").forEach((marco) => {
    const foto = marco.querySelector<HTMLElement>("img:not([data-fija])");
    gsap.from(marco, { clipPath: "inset(22% 12% 22% 12%)", ease: "power2.out", scrollTrigger: { trigger: marco, start: "top 95%", end: "top 35%", scrub: 0.5 } });
    if (foto) {
      gsap.fromTo(foto, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: "none", scrollTrigger: { trigger: marco, start: "top bottom", end: "bottom top", scrub: true } });
    }
  });
  // Proyectos: bajar mueve la fila de lado
  const pista = raiz.querySelector<HTMLElement>(".mv-proyectos");
  const fila = raiz.querySelector<HTMLElement>(".mv-fila");
  if (pista && fila && window.matchMedia("(min-width: 900px)").matches) {
    const largo = () => Math.max(fila.scrollWidth - window.innerWidth, 0);
    const medir = () => pista.style.setProperty("--largo", `${largo()}px`);
    medir();
    ScrollTrigger.addEventListener("refreshInit", medir);
    gsap.to(fila, { x: () => -largo(), ease: "none", scrollTrigger: { trigger: pista, start: "top top", end: "bottom bottom", scrub: 0.3, invalidateOnRefresh: true } });
    gsap.utils.toArray<HTMLElement>(".mv-proyecto img", fila).forEach((foto) => {
      gsap.fromTo(foto, { xPercent: -6 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: pista, start: "top top", end: "bottom bottom", scrub: 0.6 } });
    });
  }
};

// Los botones se inclinan hacia el ratón
const imanes = (raiz: HTMLElement) => {
  const sueltas: (() => void)[] = [];
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return sueltas;
  }
  raiz.querySelectorAll<HTMLElement>(".mv-boton").forEach((boton) => {
    const x = gsap.quickTo(boton, "x", { duration: 0.5, ease: "power3" });
    const y = gsap.quickTo(boton, "y", { duration: 0.5, ease: "power3" });
    const mover = (e: PointerEvent) => {
      const c = boton.getBoundingClientRect();
      x((e.clientX - c.left - c.width / 2) * 0.18);
      y((e.clientY - c.top - c.height / 2) * 0.28);
    };
    const volver = () => {
      x(0);
      y(0);
    };
    boton.addEventListener("pointermove", mover);
    boton.addEventListener("pointerleave", volver);
    sueltas.push(() => {
      boton.removeEventListener("pointermove", mover);
      boton.removeEventListener("pointerleave", volver);
    });
  });
  return sueltas;
};

const activar = (els: NodeListOf<HTMLElement>, i: number) => els.forEach((el, k) => el.classList.toggle("activo", k === i));

export const animarPortada = (raiz: HTMLElement) => {
  const quieto = !document.documentElement.classList.contains("anima");
  const movil = window.matchMedia("(max-width: 899px)").matches;
  const sueltas: (() => void)[] = [];
  const contexto = gsap.context(() => {
    if (!quieto) {
      titulares(raiz);
      secciones(raiz);
      sueltas.push(...imanes(raiz));
    }
  }, raiz);

  let lenis: Lenis | null = null;
  if (!quieto && !movil) {
    lenis = new Lenis({ lerp: 0.11, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
  }

  // El mapa
  const lienzo = raiz.querySelector<HTMLCanvasElement>(".mv-lienzo");
  const escala = raiz.querySelector<HTMLElement>(".mv-escala");
  const km = raiz.querySelector<HTMLElement>(".mv-escala span");
  const paradas = raiz.querySelectorAll<HTMLElement>(".mv-parada");
  const numeroRedes = raiz.querySelector<HTMLElement>(".mv-redes .mv-rodillo");
  const pasosRedes = raiz.querySelectorAll<HTMLElement>(".mv-redes [data-paso]");
  const pistaRedes = raiz.querySelector<HTMLElement>(".mv-redes");
  if (numeroRedes) {
    document.fonts.ready.then(() => rodar(numeroRedes, Number(numeroRedes.dataset.valor || 1)));
  }
  const numeroGas = raiz.querySelector<HTMLElement>(".mv-gas-num");
  const pasosServicios = raiz.querySelectorAll<HTMLElement>(".mv-servicios [data-servicio]");
  const pistaServicios = raiz.querySelector<HTMLElement>(".mv-servicios");
  let mundo: Mundo | null = null;
  let guion: Tramo[] = [];
  let densidad = Math.min(window.devicePixelRatio || 1, movil ? 1.75 : 2);
  let y = window.scrollY;
  let previo = 0;
  let inicio = 0;
  let lentos = 0;
  let vivo = true;
  let raton = [0, 0];
  let mirada = [0, 0];

  const medir = () => {
    if (!mundo || !lienzo) {
      return;
    }
    const ancho = lienzo.clientWidth;
    const alto = lienzo.clientHeight;
    lienzo.width = Math.round(ancho * densidad);
    lienzo.height = Math.round(alto * densidad);
    mundo.medir(lienzo.width, lienzo.height);
    guion = montarGuion(raiz, mundo, movil);
  };

  const avance = (pista: HTMLElement | null) => {
    if (!pista) {
      return 0;
    }
    const c = pista.getBoundingClientRect();
    return Math.min(Math.max(-c.top / Math.max(c.height - window.innerHeight, 1), 0), 1);
  };

  const ponerPasos = () => {
    const r = pasoDe(avance(pistaRedes), pasosRedes.length);
    activar(pasosRedes, r);
    if (numeroRedes && numeroRedes.dataset.valor !== pasosRedes[r].dataset.paso) {
      numeroRedes.dataset.valor = pasosRedes[r].dataset.paso;
      rodar(numeroRedes, Number(pasosRedes[r].dataset.paso));
    }
    activar(pasosServicios, pasoDe(avance(pistaServicios), pasosServicios.length, 0.5));
  };

  const pintar = (ahora: number) => {
    if (!vivo) {
      return;
    }
    if (lenis) {
      lenis.raf(ahora);
    }
    const dt = Math.min((ahora - previo) / 1000, 0.1);
    previo = ahora;
    ponerPasos();
    if (mundo && lienzo && guion.length) {
      inicio = inicio || ahora;
      y = quieto ? window.scrollY : y + (window.scrollY - y) * (1 - Math.exp(-dt * (movil ? 9 : 7)));
      mirada = mirada.map((m, i) => m + (raton[i] - m) * (1 - Math.exp(-dt * 3)));
      const e = estadoEn(guion, y);
      const enMapa = e.bizkaia + e.euskal + e.luces * (1 - e.vuelo);
      const presencia = Math.max(e.bizkaia, e.euskal, e.luces);
      lienzo.style.opacity = String(Math.min(presencia * 1.4, 1));
      if (presencia > 0.01) {
        e.giro += mirada[0] * 3.5 * (1 - e.vuelo);
        e.alza += mirada[1] * 2 * (1 - e.vuelo);
        e.vuelta += mirada[0] * 0.35 + (quieto ? 0 : Math.sin(ahora * 0.0004) * 0.08);
        const t = quieto ? 2 : (ahora - inicio) / 1000;
        // al entrar, el recorrido se dibuja solo
        e.camino *= quieto ? 1 : 1 - Math.pow(1 - Math.min(Math.max((t - 1.3) / 3.4, 0), 1), 2.4);
        const sube = quieto ? 1 : 1 - Math.pow(1 - Math.min(t / 3.2, 1), 3);
        mundo.pintar(e, t, sube, densidad);
        // si el equipo va justo, menos píxeles antes que tirones
        lentos = dt > 0.03 && t > 4 ? lentos + 1 : Math.max(lentos - 0.25, 0);
        if (lentos > 24 && densidad > 1) {
          densidad = Math.max(1, densidad * 0.75);
          lentos = 0;
          medir();
        }
      }
      if (escala && km) {
        const pasoKm = ESCALAS.find((n) => n / (mundo as Mundo).kmPorPixel / densidad > 62) || 1000;
        escala.style.opacity = String(Math.min(enMapa, 1));
        escala.style.width = `${pasoKm / mundo.kmPorPixel / densidad}px`;
        km.textContent = `${conMiles(pasoKm)} km`;
      }
      const viajando = e.ruta > 0.9 && e.dist < 34 && e.camino < 0.999;
      paradas.forEach((el) => {
        const [desde, hasta] = VENTANAS[el.dataset.parada || ""] || [2, 2];
        const cerca = viajando && e.camino > desde && e.camino < hasta;
        el.classList.toggle("vista", cerca);
        if (cerca || el.dataset.puesta === "si") {
          const [px, py] = (mundo as Mundo).proyectar(Number(el.dataset.x), Number(el.dataset.z), lienzo.clientWidth, lienzo.clientHeight);
          el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
          // si no cabe a la derecha del punto, la etiqueta se abre hacia la izquierda
          el.classList.toggle("izquierda", px > lienzo.clientWidth - (movil ? lienzo.clientWidth * 0.5 : 360));
          el.dataset.puesta = "si";
        }
      });
      if (numeroGas && e.luces > 0 && e.vuelo < 0.01) {
        const n = conMiles(mundo.encendidas(e.onda));
        if (numeroGas.textContent !== n) {
          numeroGas.textContent = n;
        }
      }
    }
    requestAnimationFrame(pintar);
  };

  const alMover = (e: PointerEvent) => {
    raton = [(e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1];
  };
  // en móvil la barra del navegador cambia el alto a cada momento: solo cuenta si cambia el ancho
  let anchoAntes = window.innerWidth;
  const alMedir = () => {
    if (movil && window.innerWidth === anchoAntes) {
      return;
    }
    anchoAntes = window.innerWidth;
    medir();
  };
  if (!quieto && !movil) {
    window.addEventListener("pointermove", alMover, { passive: true });
  }
  window.addEventListener("resize", alMedir);
  ScrollTrigger.addEventListener("refresh", medir);
  sueltas.push(() => {
    window.removeEventListener("pointermove", alMover);
    window.removeEventListener("resize", alMedir);
    ScrollTrigger.removeEventListener("refresh", medir);
  });

  if (lienzo) {
    Mundo.crear(lienzo, "/mapa/mapa.dat", movil)
      .then((creado) => {
        if (!vivo || !creado) {
          return;
        }
        mundo = creado;
        paradas.forEach((el) => {
          const parada = creado.paradas[el.dataset.parada || ""];
          if (parada) {
            Object.assign(el.dataset, { x: parada.x, z: parada.z });
          }
        });
        document.documentElement.classList.add("con-mapa");
        medir();
      })
      // sin WebGL o sin datos, la página se lee igual: todo el texto está en el HTML
      .catch((error) => console.warn(error));
  }
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  requestAnimationFrame(pintar);

  return () => {
    vivo = false;
    sueltas.forEach((soltar) => soltar());
    if (lenis) {
      lenis.destroy();
    }
    contexto.revert();
  };
};
