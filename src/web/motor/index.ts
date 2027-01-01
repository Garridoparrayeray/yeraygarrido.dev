import { proyecto } from "../proyectos";
import { soltar } from "./carrete";
import { CRUZAR, cruzar } from "./cruz";
import { buscarEntrada, pintarEntrada, type Entrada } from "./entrada";
import { $, $$, quieto, tope } from "./util";

export { quieto } from "./util";
export { telon } from "./telon";

// Todo lo que se mueve al bajar: la entrada por el punto del logo, las fotos, los móviles y la línea del recorrido.
// React pinta las páginas; aquí solo se tocan estilos y clases.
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
  const actual = () => {
    const mitad = window.innerHeight * 0.45;
    const tramo = tramos.find((t) => {
      const b = t.getBoundingClientRect();
      return t.tagName === "MAIN" || (b.top < mitad && b.bottom > mitad);
    });
    return tramo?.dataset.punto || "";
  };
  // La cabecera de la portada empieza sin fondo ni logo; los coge justo cuando la foto va a pasar por debajo del menú
  const poner = (fondo: boolean) => {
    marca.classList.toggle("on", fondo);
    cabecera.classList.toggle("barra", fondo);
  };
  const vestir = (de: string) => {
    const p = proyecto(de);
    marca.dataset.de = de;
    marca.dataset.familia = String(Boolean(p?.familia));
    marca.style.setProperty("--punto", p?.punto || "var(--arena)");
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
    entrada = buscarEntrada();
    libre = Infinity;
    tramos = $$("[data-punto]");
    vestir(actual());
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
        poner(real > h * 0.4);
        entrada.titular.classList.add("ver");
      } else if (real < largo + h * 1.5) {
        // Primero el punto saluda; cuando termina, o si se baja antes, lo lleva el desplazamiento
        if (real > 2 || t > libre) {
          entrada.escena.classList.add("viva");
          poner(pintarEntrada(entrada, tope(Y / largo), sx, sy, cabecera.offsetHeight));
        } else {
          sucio = true;
        }
      } else {
        // Se ha llegado de golpe más abajo (al volver atrás, por ejemplo): la cabecera ya va con su logo y su fondo
        entrada.escena.classList.add("viva");
        poner(true);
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
    const de = actual();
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
