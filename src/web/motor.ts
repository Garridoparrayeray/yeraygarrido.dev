import type { Clave } from "./rutas";
import { COLORES, PUNTO, trazo } from "./punto";

// Todo lo que se mueve al bajar: la entrada por el punto del logo, las fotos, los móviles y la línea del recorrido.
// React pinta las páginas; aquí solo se tocan estilos y clases.
const $ = <E extends Element = HTMLElement>(selector: string, dentro: ParentNode = document) => dentro.querySelector<E>(selector);
const $$ = <E extends Element = HTMLElement>(selector: string, dentro: ParentNode = document) => [...dentro.querySelectorAll<E>(selector)];
const tope = (x: number) => Math.min(Math.max(x, 0), 1);
const suave = (x: number) => x * x * (3 - 2 * x);

export const quieto = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// La bola del logo se hace cruz, da una vuelta y vuelve a ser bola
const CRUZAR = 1100;
const turnos = new WeakMap<Element, number>();
const cruzar = (logo: Element, pausa = 0) => {
  const punto = $<SVGElement>(".punto", logo)!;
  const bola = $<SVGElement>(".bola", punto)!;
  const cuatro = $$<SVGElement>(".cuatro path", punto);
  const turno = (turnos.get(logo) || 0) + 1;
  turnos.set(logo, turno);
  const empieza = performance.now() + pausa;
  const paso = (ahora: number) => {
    if (turnos.get(logo) !== turno) {
      return;
    }
    const p = tope((ahora - empieza) / CRUZAR);
    const forma = suave(tope(p / 0.24)) * (1 - suave(tope((p - 0.76) / 0.24)));
    bola.setAttribute("d", trazo(forma));
    cuatro.forEach((pieza, i) => pieza.setAttribute("d", trazo(forma, i)));
    punto.setAttribute("transform", `rotate(${(360 * suave(tope((p - 0.1) / 0.76))).toFixed(2)}) scale(${(1 + 0.16 * forma).toFixed(4)})`);
    if (p < 1) {
      requestAnimationFrame(paso);
    }
  };
  requestAnimationFrame(paso);
};

type Entrada = { inicio: HTMLElement; escena: HTMLElement; letras: SVGElement; ventana: HTMLElement; dentro: HTMLElement; firma: HTMLElement; titular: HTMLElement };

// El carrete se desliza con el dedo, con la rueda o arrastrando con el ratón. Desde ese momento ya no se mueve solo.
const soltar = (tira: HTMLElement) => {
  let desde = 0;
  let base = 0;
  let coger = false;
  const libre = () => tira.classList.add("suelto");
  tira.addEventListener("touchmove", libre, { passive: true });
  tira.addEventListener("keydown", libre);
  tira.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        libre();
      }
    },
    { passive: true },
  );
  tira.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) {
      return;
    }
    coger = true;
    desde = e.clientX;
    base = tira.scrollLeft;
  });
  tira.addEventListener("pointermove", (e) => {
    if (!coger || (!tira.classList.contains("cogido") && Math.abs(e.clientX - desde) < 6)) {
      return;
    }
    if (!tira.classList.contains("cogido")) {
      libre();
      tira.classList.add("cogido");
      tira.setPointerCapture(e.pointerId); // desde aquí es arrastre: al soltar no cuenta como toque
    }
    tira.scrollLeft = base - (e.clientX - desde);
  });
  const dejar = () => {
    coger = false;
    tira.classList.remove("cogido");
  };
  tira.addEventListener("pointerup", dejar);
  tira.addEventListener("pointercancel", dejar);
};

export const arrancar = () => {
  const cabecera = $("#cabecera")!;
  const marca = $("#marca")!;
  const sinMover = quieto();
  let libre = 0;
  let tramos: HTMLElement[] = [];
  let entrada: Entrada | null = null;
  let paralajes: HTMLElement[] = [];
  let moviles: HTMLElement[] = [];
  let oscuros: HTMLElement[] = [];
  let listas: { pasos: HTMLElement[]; pantallas: HTMLElement[] }[] = [];
  let via: HTMLElement | null = null;
  let testigos: { img: HTMLElement; hito: HTMLElement }[] = [];
  let rollo: HTMLElement | null = null;
  let giros: HTMLElement[] = [];
  let Y = window.scrollY;
  let antes = 0;
  let sucio = true;
  let mx = 0;
  let my = 0;
  let sx = 0;
  let sy = 0;
  let marco = 0;

  const vigia = new IntersectionObserver(
    (lista) =>
      lista.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("ver");
          vigia.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -14% 0px" },
  );

  // De qué proyecto se está hablando: en su página, siempre él; en la portada, el que ocupa la pantalla
  const proyecto = () => {
    const mitad = window.innerHeight * 0.45;
    const tramo = tramos.find((t) => {
      const b = t.getBoundingClientRect();
      return t.tagName === "MAIN" || (b.top < mitad && b.bottom > mitad);
    });
    return tramo?.dataset.punto || "";
  };
  const vestir = (de: string) => {
    marca.dataset.de = de;
    marca.style.setProperty("--punto", COLORES[de as Clave] || "var(--arena)");
  };
  // Al llegar a una página, el punto saluda: el grande de la portada o el de la cabecera
  const saludar = (pausa: number) => {
    if (sinMover) {
      return;
    }
    if (entrada && window.scrollY < 3) {
      cruzar(entrada.escena, pausa);
      libre = performance.now() + pausa + CRUZAR;
      return;
    }
    libre = 0;
    cruzar(marca, pausa);
  };

  // Se llama cada vez que cambia la página
  const preparar = () => {
    const inicio = $("#inicio");
    entrada = null;
    if (inicio) {
      entrada = { inicio, escena: $(".escena")!, letras: $<SVGElement>("#letras")!, ventana: $(".ventana")!, dentro: $(".dentro")!, firma: $(".firma")!, titular: $(".titular")! };
    }
    libre = Infinity;
    tramos = $$("[data-punto]");
    vestir(proyecto());
    paralajes = $$(".marco:not(.fija) > img");
    moviles = $$(".caja .movil, .lamina .movil");
    oscuros = $$("[data-claro], .pieweb");
    listas = $$(".hace-app").map((h) => ({ pasos: $$("li", h), pantallas: $$(".grande img", h) }));
    via = $(".linea-t");
    const hitos = $$(".linea-t > li:not(.hecho)");
    testigos = $$(".testigo img").map((img) => ({ img, hito: hitos[Number(img.dataset.hito)] }));
    giros = $$(".rotor, h1 .signo");
    rollo = $(".rollo ul");
    if (rollo) {
      soltar(rollo);
    }
    $$(".marco, .sube").forEach((e) => vigia.observe(e));
    Y = window.scrollY;
    sucio = true;
  };

  const pintarEntrada = (e: Entrada, p: number) => {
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
    // La cabecera coge su fondo justo cuando la foto va a pasar por debajo del menú
    const llega = y - r < cabecera.offsetHeight;
    marca.classList.toggle("on", llega);
    cabecera.classList.toggle("barra", llega);
  };

  const pintar = (t: number) => {
    marco = requestAnimationFrame(pintar);
    const dt = Math.min((t - antes) / 1000, 0.05);
    antes = t;
    const real = window.scrollY;
    if (!sucio && Math.abs(Y - real) < 0.3 && Math.abs(mx - sx) + Math.abs(my - sy) < 0.002) {
      return;
    }
    sucio = false;
    Y += (real - Y) * (1 - Math.exp(-dt * 9));
    if (sinMover || Math.abs(Y - real) < 0.3) {
      Y = real;
    }
    sx += (mx - sx) * (1 - Math.exp(-dt * 4));
    sy += (my - sy) * (1 - Math.exp(-dt * 4));
    const h = window.innerHeight;
    if (entrada) {
      const largo = entrada.inicio.offsetHeight - entrada.escena.clientHeight;
      if (sinMover) {
        cabecera.classList.toggle("barra", real > h * 0.4);
        marca.classList.toggle("on", real > h * 0.4);
        entrada.titular.classList.add("ver");
      } else if (real < largo + h * 1.5) {
        // Primero el punto saluda; cuando termina, o si se baja antes, lo lleva el desplazamiento
        if (real > 2 || t > libre) {
          entrada.escena.classList.add("viva");
          pintarEntrada(entrada, tope(Y / largo));
        } else {
          sucio = true;
        }
      } else {
        // Se ha llegado de golpe más abajo (al volver atrás, por ejemplo): la cabecera ya va con su logo y su fondo
        entrada.escena.classList.add("viva");
        cabecera.classList.add("barra");
        marca.classList.add("on");
      }
    }
    if (!sinMover) {
      // El logo de Plusa y el «+» de las apps giran con el desplazamiento
      giros.forEach((g) => {
        g.style.rotate = `${(Y * 0.16).toFixed(2)}deg`;
      });
      paralajes.forEach((img) => {
        const b = img.parentElement!.getBoundingClientRect();
        if (b.bottom > -80 && b.top < h + 80) {
          img.style.transform = `translateY(${(-15.2 * tope((h - b.top) / (h + b.height))).toFixed(2)}%)`;
        }
      });
      const estrecho = window.innerWidth <= 860;
      moviles.forEach((m) => {
        // En el móvil las pantallas se pasan con el dedo: quietas, para no estorbar
        if (estrecho && m.parentElement!.className === "carril") {
          m.style.transform = "";
          return;
        }
        const b = m.parentElement!.getBoundingClientRect();
        if (b.bottom > -80 && b.top < h + 80) {
          m.style.transform = `translateY(${((0.5 - tope((h - b.top) / (h + b.height))) * -70).toFixed(1)}px) rotate(${(sx * 2.4).toFixed(2)}deg)`;
        }
      });
    }
    listas.forEach(({ pasos, pantallas }) => {
      let actual = 0;
      pasos.forEach((paso, i) => {
        if (paso.getBoundingClientRect().top < h * 0.55) {
          actual = i;
        }
      });
      pasos.forEach((paso, i) => paso.classList.toggle("on", i === actual));
      pantallas.forEach((pantalla, i) => pantalla.classList.toggle("on", i === actual));
    });
    // En el recorrido, la foto de cada momento acompaña a la línea
    let quien = -1;
    testigos.forEach(({ hito }, i) => {
      if (hito.getBoundingClientRect().top < h * 0.6) {
        quien = i;
      }
    });
    testigos.forEach(({ img }, i) => img.classList.toggle("on", i === quien));
    // El carrete de fotos pasa de lado mientras se baja, hasta que alguien lo mueve con la mano
    if (rollo && !sinMover && !rollo.classList.contains("suelto")) {
      const b = rollo.parentElement!.getBoundingClientRect();
      if (b.bottom > -80 && b.top < h + 80) {
        rollo.scrollLeft = (rollo.scrollWidth - rollo.clientWidth) * tope((h - b.top) / (h + b.height));
      }
    }
    if (via) {
      const b = via.getBoundingClientRect();
      const hasta = $(".hoy", via)!.getBoundingClientRect().top - b.top + 24;
      const lleno = Math.min(Math.max(h * 0.62 - b.top, 0), hasta);
      $(".hecho", via)!.style.transform = `scaleY(${(lleno / b.height).toFixed(4)})`;
    }
    const de = proyecto();
    if (de !== marca.dataset.de) {
      vestir(de);
      if (!sinMover) {
        cruzar(marca);
      }
    }
    cabecera.classList.toggle(
      "claro",
      oscuros.some((o) => {
        const b = o.getBoundingClientRect();
        return b.top < 46 && b.bottom > 46;
      }),
    );
  };

  const alMover = (e: PointerEvent) => {
    if (e.pointerType === "touch") {
      return;
    }
    mx = e.clientX / window.innerWidth - 0.5;
    my = e.clientY / window.innerHeight - 0.5;
  };
  const alMedir = () => {
    sucio = true;
  };
  // En las listas de proyectos, la foto asoma junto al ratón
  const asoma = $(".asoma")!;
  const alEntrar = (e: PointerEvent) => {
    const enlace = (e.target as Element).closest<HTMLElement>("[data-foto]");
    asoma.classList.toggle("on", Boolean(enlace) && e.pointerType === "mouse");
    if (enlace) {
      const img = $<HTMLImageElement>("img", asoma)!;
      if (img.getAttribute("src") !== enlace.dataset.foto) {
        img.src = enlace.dataset.foto || "";
      }
    }
  };
  const alSeguir = (e: PointerEvent) => {
    asoma.style.transform = `translate(${Math.min(e.clientX + 30, window.innerWidth * 0.74)}px,${Math.min(Math.max(e.clientY - window.innerHeight * 0.2, 90), window.innerHeight * 0.5)}px)`;
  };
  const talla = new ResizeObserver(alMedir);
  talla.observe(document.body);
  window.addEventListener("pointermove", alMover);
  window.addEventListener("resize", alMedir);
  document.addEventListener("pointerover", alEntrar);
  document.addEventListener("pointermove", alSeguir);
  marco = requestAnimationFrame((t) => {
    antes = t;
    pintar(t);
  });

  const parar = () => {
    cancelAnimationFrame(marco);
    vigia.disconnect();
    talla.disconnect();
    window.removeEventListener("pointermove", alMover);
    window.removeEventListener("resize", alMedir);
    document.removeEventListener("pointerover", alEntrar);
    document.removeEventListener("pointermove", alSeguir);
  };
  return { preparar, saludar, parar, esconderFoto: () => asoma.classList.remove("on") };
};

// El punto del logo hace de telón: crece desde donde se ha pulsado, tapa, y vuelve a ser el punto de la página nueva.
// Devuelve si ha llegado al final: otro toque mientras se recoge lo corta y empieza de nuevo.
export const telon = async (x: number, y: number, color: string, cambiar: () => void) => {
  const tela = $(".telon")!;
  const raiz = document.documentElement;
  const circulo = (radio: number, cx: number, cy: number) => ({ clipPath: `circle(${radio}px at ${cx}px ${cy}px)` });
  const lejos = (cx: number, cy: number) => Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));
  const mover = (fases: Keyframe[], duration: number, easing: string) =>
    tela.animate(fases, { duration, easing, fill: "forwards" }).finished.then(
      () => true,
      () => false,
    );
  tela.getAnimations().forEach((anterior) => anterior.cancel());
  raiz.classList.add("cambiando");
  tela.style.background = color;
  tela.style.visibility = "visible";
  if (!(await mover([circulo(0, x, y), circulo(lejos(x, y), x, y)], 460, "cubic-bezier(.6,0,.3,1)"))) {
    return false;
  }
  cambiar();
  // En la portada vuelve al punto grande; en las demás, al de la cabecera
  let bola = $<SVGElement>("#marca .bola")!;
  const grande = $<SVGElement>(".logo-fijo .bola");
  if (grande && window.scrollY < 3) {
    bola = grande;
  }
  const c = bola.getBoundingClientRect();
  const px = c.left + c.width / 2;
  const py = c.top + c.height / 2;
  if (!(await mover([circulo(lejos(px, py), px, py), circulo(c.width / 2, px, py)], 720, "cubic-bezier(.7,0,.2,1)"))) {
    return false;
  }
  tela.style.visibility = "hidden";
  tela.getAnimations().forEach((hecha) => hecha.cancel());
  raiz.classList.remove("cambiando");
  return true;
};
