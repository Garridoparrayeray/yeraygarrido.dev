import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RUTA_IDEAS } from "../rutaIdeas";
import { T } from "../textos";

gsap.registerPlugin(ScrollTrigger);

const PARADAS = Object.values(RUTA_IDEAS.paradas);

// El recorrido se dibuja una vez al entrar: la bola avanza, las paradas se encienden a su paso
const dibujarRuta = (raiz: HTMLElement) => {
  const linea = raiz.querySelector<SVGPathElement>(".po-linea-viva");
  const bola = raiz.querySelector<SVGCircleElement>(".po-bola");
  const km = raiz.querySelector<HTMLElement>(".po-km");
  const pie = raiz.querySelector<HTMLElement>(".po-mapa-pie");
  const paradas = gsap.utils.toArray<HTMLElement>("[data-parada]", raiz);
  const puntos = gsap.utils.toArray<SVGCircleElement>("[data-punto]", raiz);
  if (!linea || !bola || !km || !pie) {
    return;
  }
  const largo = linea.getTotalLength();
  const viaje = { p: 0 };
  let ultima = -1;
  const pintar = () => {
    const sitio = linea.getPointAtLength(largo * viaje.p);
    linea.style.strokeDashoffset = String(1 - viaje.p);
    bola.setAttribute("cx", String(sitio.x));
    bola.setAttribute("cy", String(sitio.y));
    km.textContent = T.km(Math.round(RUTA_IDEAS.km * viaje.p), RUTA_IDEAS.km);
    const actual = PARADAS.filter((parada) => parada.t <= viaje.p + 0.004).length - 1;
    if (actual !== ultima) {
      ultima = actual;
      paradas.forEach((parada, i) => parada.classList.toggle("vista", i <= actual));
      puntos.forEach((punto, i) => punto.classList.toggle("vista", i <= actual));
      const texto = T.puntos[Math.max(actual, 0)];
      pie.replaceChildren(Object.assign(document.createElement("strong"), { textContent: texto.nombre }), ` ${texto.texto}`);
    }
  };
  pintar();
  bola.style.opacity = "1";
  gsap.to(viaje, { p: 1, duration: 4.6, delay: 0.25, ease: "power1.inOut", onUpdate: pintar });
};

// La bola llega a Elantxobe, donde empezaron las ideas, y al bajar crece hasta llenarlo todo de verde
const crecerBola = (raiz: HTMLElement) => {
  const pista = raiz.querySelector<HTMLElement>(".po-inicio");
  const escena = raiz.querySelector<HTMLElement>(".po-inicio-escena");
  const mapa = raiz.querySelector<SVGSVGElement>(".po-mapa svg");
  const ola = raiz.querySelector<HTMLElement>(".po-ola");
  if (!pista || !escena || !mapa || !ola) {
    return;
  }
  const colocar = () => {
    const caja = mapa.getBoundingClientRect();
    const marco = escena.getBoundingClientRect();
    const fin = RUTA_IDEAS.paradas.elantxobe;
    const x = caja.left - marco.left + fin.x * caja.width;
    const y = caja.top - marco.top + (fin.y / RUTA_IDEAS.aspecto) * caja.height;
    const radio = Math.ceil(Math.hypot(Math.max(x, marco.width - x), Math.max(y, marco.height - y))) + 4;
    ola.style.left = `${x - radio}px`;
    ola.style.top = `${y - radio}px`;
    ola.style.width = `${radio * 2}px`;
    ola.style.height = `${radio * 2}px`;
  };
  colocar();
  ScrollTrigger.addEventListener("refreshInit", colocar);
  gsap.fromTo(ola, { scale: 0 }, {
    scale: 1,
    ease: "power2.in",
    scrollTrigger: { trigger: pista, start: "top top", end: "bottom bottom", scrub: 0.25 },
  });
  return () => ScrollTrigger.removeEventListener("refreshInit", colocar);
};

// 1, 7 y 16 redes: el número, el texto y la pantalla del móvil cambian a la vez
const pasosBide = (raiz: HTMLElement) => {
  const pista = raiz.querySelector<HTMLElement>(".po-bide");
  const numero = raiz.querySelector<HTMLElement>(".po-bide-num");
  if (!pista || !numero) {
    return;
  }
  const pasos = gsap.utils.toArray<HTMLElement>("[data-paso]", pista);
  const pantallas = gsap.utils.toArray<HTMLElement>("[data-pantalla]", pista);
  const cuenta = { n: 1 };
  let actual = 0;
  numero.textContent = "1";
  const ir = (i: number) => {
    if (i === actual) {
      return;
    }
    actual = i;
    pasos.forEach((paso, k) => paso.classList.toggle("activo", k === i));
    pantallas.forEach((pantalla, k) => pantalla.classList.toggle("activo", k === i));
    gsap.to(cuenta, {
      n: Number(pasos[i].dataset.paso),
      duration: 0.7,
      ease: "power2.out",
      overwrite: true,
      onUpdate: () => {
        numero.textContent = String(Math.round(cuenta.n));
      },
    });
  };
  ScrollTrigger.create({
    trigger: pista,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (disparo) => ir(Math.min(pasos.length - 1, Math.floor(disparo.progress * pasos.length))),
  });
};

// El signo «+», que es la familia, crece hasta teñirlo todo del naranja de Gasolinera+
const crecerMas = (raiz: HTMLElement) => {
  const pista = raiz.querySelector<HTMLElement>(".po-mas");
  const signo = raiz.querySelector<HTMLElement>(".po-mas-signo");
  if (!pista || !signo) {
    return;
  }
  const escala = () => (Math.max(window.innerWidth, window.innerHeight) * 1.15) / (signo.offsetWidth / 3);
  gsap.timeline({
    scrollTrigger: {
      trigger: pista,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.25,
      invalidateOnRefresh: true,
      onUpdate: (disparo) => {
        let tono = "oscuro";
        if (disparo.progress > 0.9) {
          tono = "claro";
        }
        pista.dataset.tono = tono;
      },
    },
  })
    .to(signo, { rotation: 90, duration: 0.35, ease: "power1.inOut" })
    .to(signo, { scale: escala, duration: 0.65, ease: "power3.in" });
};

const relieves = (raiz: HTMLElement) => {
  // Los tres móviles de Gasolinera+ suben a distinto ritmo
  gsap.utils.toArray<HTMLElement>("[data-ritmo]", raiz).forEach((movil) => {
    gsap.fromTo(movil, { y: () => Number(movil.dataset.ritmo) * window.innerHeight }, {
      y: 0,
      ease: "none",
      scrollTrigger: { trigger: ".po-gas-moviles", start: "top bottom", end: "bottom bottom", scrub: 0.3, invalidateOnRefresh: true },
    });
  });
  // Las cuatro piezas llegan cada una de su lado y encajan
  gsap.utils.toArray<SVGRectElement>("[data-pieza]", raiz).forEach((pieza) => {
    const [x, y] = (pieza.dataset.pieza || "0,0").split(",").map(Number);
    gsap.from(pieza, {
      x: x * 420,
      y: y * 420,
      ease: "power2.out",
      scrollTrigger: { trigger: ".po-plusa", start: "top 80%", end: "top 12%", scrub: 0.3 },
    });
  });
  // Los artículos salen en un montón y se reparten sobre la mesa
  const hojas = gsap.utils.toArray<HTMLElement>(".po-papel", raiz);
  const primera = hojas[0];
  if (primera && window.matchMedia("(min-width: 900px)").matches) {
    hojas.forEach((hoja, i) => {
      gsap.from(hoja, {
        x: () => primera.offsetLeft - hoja.offsetLeft + i * 14,
        rotation: (i - 1.5) * 3,
        ease: "power1.out",
        scrollTrigger: { trigger: ".po-papeles", start: "top 92%", end: "top 38%", scrub: 0.3, invalidateOnRefresh: true },
      });
    });
  }
};

// El color de la cabecera sigue al de la sección que tiene debajo
const tintarCabecera = (raiz: HTMLElement) => {
  const cabecera = raiz.querySelector<HTMLElement>(".po-cab");
  const secciones = gsap.utils.toArray<HTMLElement>("[data-tono]", raiz);
  if (!cabecera) {
    return () => undefined;
  }
  let pendiente = 0;
  const mirar = () => {
    pendiente = 0;
    const altura = cabecera.offsetHeight / 2;
    const debajo = secciones.find((seccion) => {
      const caja = seccion.getBoundingClientRect();
      return caja.top <= altura && caja.bottom > altura;
    });
    if (debajo) {
      cabecera.dataset.sobre = debajo.dataset.tono;
      cabecera.dataset.zona = debajo.dataset.zona || "";
    }
  };
  const pedir = () => {
    if (!pendiente) {
      pendiente = requestAnimationFrame(mirar);
    }
  };
  mirar();
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", pedir);
  return () => {
    cancelAnimationFrame(pendiente);
    window.removeEventListener("scroll", pedir);
    window.removeEventListener("resize", pedir);
  };
};

export const animarPortada = (raiz: HTMLElement) => {
  const soltarCabecera = tintarCabecera(raiz);
  if (!document.documentElement.classList.contains("anima")) {
    return soltarCabecera;
  }
  let soltarBola: (() => void) | undefined;
  const contexto = gsap.context(() => {
    dibujarRuta(raiz);
    soltarBola = crecerBola(raiz);
    pasosBide(raiz);
    crecerMas(raiz);
    relieves(raiz);
  }, raiz);
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  return () => {
    soltarCabecera();
    if (soltarBola) {
      soltarBola();
    }
    contexto.revert();
  };
};
