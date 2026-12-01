import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type MouseEvent as EventoRaton, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { CustomEase } from "gsap/CustomEase";
import { RUTA_IDEAS } from "./rutaIdeas";
import { CIFRAS_BERMEO, METRICAS_BIDE, PAPELES, PIEZAS_PLUSA, SERVICIOS } from "./historia";
import PlusaCalendar from "../components/PlusaCalendar";
import { IDIOMA, IDIOMAS, NOMBRES_IDIOMA, T, type Idioma } from "./textos";
import { EnDirecto, LETRAS_YG, Medicion, MetricasVivas, PieLegal, Visor, inclinarFotos, irConTelon, type Imagen } from "./piezas";
import { C, COLORES_CASO, rutaCaso, rutaInicio, rutaProyectos, type ClaveCaso } from "./casos/casos";

gsap.registerPlugin(ScrollTrigger, SplitText, MorphSVGPlugin, CustomEase);
CustomEase.create("plusa", "M0,0 C0.42,0 0.2,1 1,1");
gsap.defaults({ lazy: false });

const INICIOS = T.p1.inicios;

type Paso = { img: string; img2?: string; etiqueta: string; titulo: string; texto: string; dato: string; largo?: boolean; redes?: number };

const PASOS: Paso[] = [
  { img: "/img/trayecto/bizkaibus-primera.webp", redes: 1 },
  { img: "/img/trayecto/bide-euskadi.webp", redes: 7 },
  { img: "/img/trayecto/bide-05.webp", redes: 16, largo: true },
  { img: "/img/trayecto/bide-01.webp", img2: "/img/trayecto/bide-03.webp" },
  { img: "" },
].map((datos, i) => ({ ...datos, ...T.p5.pasos[i] }));



const PUNTOS = ["urduliz", "romo", "bilbao", "txurdinaga", "zornotza", "elantxobe"].map((clave, i) => ({ clave, ...T.puntos[i] }));

const ORDEN_ETIQUETAS: Record<string, number[][]> = {
  urduliz: [[0, -1], [1, -1], [-1, -1], [1, 0], [1, 1]],
  romo: [[1, 0], [1, -0.5], [1, 1], [1, -1], [0, 1], [-1, 1], [-1, 0], [0, -1]],
  bilbao: [[-1, 1], [-1, 0], [0, 1], [-1, -1], [1, 1]],
  txurdinaga: [[1, -1], [0, -1], [1, 1], [-1, -1], [0, 1]],
  zornotza: [[-1, -1], [1, 1], [0, 1], [-1, 1], [1, -1], [1, 0], [-1, 0]],
  elantxobe: [[-1, 0], [-1, 1], [-1, -1], [0, 1], [1, 1]],
};

const ORDEN_DETRAS: Record<string, number[][]> = {
  elantxobe: [[-1, -1], [-1, 0], [-1, 1], [0, 1], [1, 1]],
};

const FAMILIA: { caso?: ClaveCaso; nombre: string; color: string; texto: string; img: string }[] = [
  { caso: "bideplus", nombre: "Bide+", color: "#3FB68B", texto: C.bideplus.entrada, img: "/img/trayecto/bide-01.webp" },
  { caso: "gasolinera-plus", nombre: "Gasolinera+", color: "#FF7A1A", texto: C.gasolinera.entrada, img: "/img/trayecto/gasolinera-01.webp" },
  { nombre: "Gastro+", color: "#E2577C", texto: T.p7.gastroTexto, img: "/img/trayecto/gastro-plus.webp" },
  { nombre: "Gastro+ Business", color: "#FFFFFF", texto: T.p7.gastroTexto, img: "/img/trayecto/gastro-plus-business.webp" },
];

type OpcionMenu = { destino: string; texto: string; telon?: string };

const SUBMENUS: Record<string, OpcionMenu[]> = {
  "#parada-5": [
    { destino: "#parada-5", texto: "Bide+" },
    { destino: "#parada-6", texto: T.submenu.plusa },
    { destino: "#parada-3", texto: "Galdutakoak" },
    { destino: "#parada-2", texto: "Zalbi" },
    { destino: rutaProyectos(), texto: C.comun.todosProyectos, telon: "#0A0A0C" },
  ],
  "#parada-7": [
    { destino: "#parada-7", texto: T.submenu.recientes },
    { destino: "/papers/", texto: T.p8.todas },
  ],
};

const enlaceOpcion = (opcion: OpcionMenu, alElegir?: () => void) => {
  let alPulsar: ((evento: EventoRaton<HTMLAnchorElement>) => void) | undefined = alElegir;
  const telon = opcion.telon;
  if (telon) {
    alPulsar = (evento) => {
      if (alElegir) {
        alElegir();
      }
      irConTelon(evento, telon);
    };
  }
  return (
    <a key={opcion.destino + opcion.texto} href={opcion.destino} onClick={alPulsar}>
      {opcion.texto}
    </a>
  );
};

const MENU = ["#parada-1", "#parada-5", "#parada-7", "#parada-8", "#contacto"].map((destino, i) => ({ destino, texto: T.menu[i] }));


const recordarIdioma = (codigo: Idioma) => {
  try {
    localStorage.setItem("portfolio_lang", codigo);
    sessionStorage.setItem("trayecto-volver", "si");
  } catch {
  }
};

function Idiomas({ clase }: { clase: string }) {
  return (
    <div className={clase} role="group" aria-label={T.cabecera.idioma}>
      {IDIOMAS.map((codigo) => {
        let activo = "";
        let actual: "true" | undefined;
        if (codigo === IDIOMA) {
          activo = "activo";
          actual = "true";
        }
        return (
          <a key={codigo} className={activo} href={rutaInicio("", codigo)} hrefLang={codigo} lang={codigo} aria-label={NOMBRES_IDIOMA[codigo]} aria-current={actual} onClick={() => recordarIdioma(codigo)}>
            {codigo.toUpperCase()}
          </a>
        );
      })}
    </div>
  );
}

type EstadoEnvio = "listo" | "enviando" | "enviado" | "error";

function FormularioContacto() {
  const [abierto, setAbierto] = useState(false);
  const [estado, setEstado] = useState<EstadoEnvio>("listo");
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [trampa, setTrampa] = useState("");
  const primerCampo = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!abierto) {
      return;
    }
    ScrollTrigger.refresh();
    if (primerCampo.current) {
      primerCampo.current.focus();
    }
  }, [abierto]);

  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    setEstado("enviando");
    fetch("https://plusa.es/api/public/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        app: "yeraygarrido-dev",
        kind: "other",
        locale: IDIOMA,
        email: correo.trim(),
        message: `${nombre.trim()} escribe desde yeraygarrido.dev:\n\n${mensaje.trim()}`,
        website: trampa,
        context: { page: window.location.pathname },
      }),
    })
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error(String(respuesta.status));
        }
        setEstado("enviado");
        setNombre("");
        setCorreo("");
        setMensaje("");
      })
      .catch(() => {
        setEstado("error");
      });
  };

  let textoBoton = T.formulario.enviar;
  if (estado === "enviando") {
    textoBoton = T.formulario.enviando;
  }
  let aviso: ReactNode = null;
  if (estado === "enviado") {
    aviso = <p className="tr-formulario-aviso">{T.formulario.enviado}</p>;
  }
  if (estado === "error") {
    aviso = (
      <p className="tr-formulario-aviso tr-formulario-error">
        {T.formulario.error} <a href="mailto:garridoparrayeraytx@gmail.com">garridoparrayeraytx@gmail.com</a>.
      </p>
    );
  }

  return (
    <>
      <div className="tr-acciones tr-aparece">
        <button type="button" className="tr-boton tr-boton-claro" aria-expanded={abierto} aria-controls="tr-formulario" onClick={() => setAbierto(!abierto)}>
          {T.formulario.escribirme}
        </button>
        <a className="tr-boton tr-boton-borde" href="#plusa-calendar">{T.formulario.reservar}</a>
      </div>
      {abierto && (
        <form className="tr-formulario" id="tr-formulario" onSubmit={enviar}>
          <label className="tr-campo">
            <span>{T.formulario.nombre}</span>
            <input ref={primerCampo} type="text" name="nombre" autoComplete="name" required maxLength={120} value={nombre} onChange={(evento) => setNombre(evento.target.value)} />
          </label>
          <label className="tr-campo">
            <span>{T.formulario.correo}</span>
            <input type="email" name="correo" autoComplete="email" required maxLength={190} value={correo} onChange={(evento) => setCorreo(evento.target.value)} />
          </label>
          <label className="tr-campo tr-campo-entero">
            <span>{T.formulario.mensaje}</span>
            <textarea name="mensaje" required minLength={5} maxLength={4000} rows={5} value={mensaje} onChange={(evento) => setMensaje(evento.target.value)} />
          </label>
          <label className="tr-trampa" aria-hidden="true">
            Web
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={trampa} onChange={(evento) => setTrampa(evento.target.value)} />
          </label>
          <div className="tr-formulario-pie">
            <button type="submit" className="tr-boton tr-boton-claro" disabled={estado === "enviando"}>
              {textoBoton}
            </button>
            <p className="tr-formulario-privacidad">{T.formulario.privacidad}</p>
          </div>
          <div aria-live="polite">{aviso}</div>
        </form>
      )}
    </>
  );
}

function Recorrido({ pasos, clase, dorso, boton, enlace, botonClase, extra, cuenta }: { pasos: Paso[]; clase: string; dorso: ReactNode; boton: string; enlace: string; botonClase: string; extra?: ReactNode; cuenta?: boolean }) {
  return (
    <>
    <div className={`tr-tour ${clase}`}>
      <div className="tr-tour-escenario">
        <div className="tr-tarjeta">
          <div className="tr-cara tr-cara-frente">
            {pasos.filter((paso) => paso.img).map((paso, i) => {
              let claseImagen = "tr-tour-img";
              if (i > 0) {
                claseImagen = "tr-tour-img oculta";
              }
              let largo = "no";
              if (paso.largo) {
                largo = "si";
              }
              return <img key={paso.img} className={claseImagen} src={paso.img} alt={paso.titulo} width={540} data-largo={largo} data-ampliar="si" loading="lazy" decoding="async" />;
            })}
          </div>
          <div className="tr-cara tr-cara-dorso" aria-hidden="true">
            {dorso}
          </div>
        </div>
        {pasos.some((paso) => paso.img2) && (
          <div className="tr-par">
            {pasos.map((paso, k) => {
              if (!paso.img2) {
                return null;
              }
              return <img key={paso.img2} className="tr-par-img" src={paso.img2} alt={paso.titulo} width={540} data-paso={k} data-ampliar="si" loading="lazy" decoding="async" />;
            })}
          </div>
        )}
      </div>
      <div className="tr-tour-textos">
        {pasos.map((paso) => (
          <article key={paso.etiqueta} className="tr-paso" data-redes={paso.redes}>
            <p className="tr-paso-etiqueta">{paso.etiqueta}</p>
            <h3 className="tr-paso-titulo">{paso.titulo}</h3>
            <p className="tr-paso-texto">{paso.texto}</p>
            {paso.dato && <span className="tr-paso-dato">{paso.dato}</span>}
            {!paso.img && <a className={`tr-boton ${botonClase}`} href={enlace}>{boton}</a>}
            {!paso.img && extra}
          </article>
        ))}
      </div>
      {cuenta && (
        <p className="tr-tour-cuenta" aria-hidden="true">
          <span className="tr-tour-cuenta-num">{pasos[0].redes}</span>
          <span className="tr-tour-cuenta-texto">{T.redes(pasos[0].redes || 0)}</span>
        </p>
      )}
      <div className="tr-tour-barra" aria-hidden="true">
        {pasos.map((paso) => (
          <span key={paso.etiqueta}><i /></span>
        ))}
      </div>
    </div>
    {extra && <div className="tr-tour-extra">{extra}</div>}
    </>
  );
}

export default function Trayecto() {
  const raiz = useRef<HTMLDivElement>(null);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [ampliada, setAmpliada] = useState<Imagen | null>(null);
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
    const recta = el.querySelector(".tr-ruta-recta") as SVGPathElement;
    const bola = el.querySelector(".tr-bola") as SVGCircleElement;
    const onda = el.querySelector(".tr-onda") as SVGCircleElement;
    const fondo = el.querySelector(".tr-fondo") as HTMLElement;

    const medida = el.querySelector(".tr-medida") as HTMLElement;
    let ancho = medida.clientWidth;
    let alto = medida.clientHeight;
    let viaX = parseFloat(getComputedStyle(el).getPropertyValue("--via-x"));
    const centrado = new URLSearchParams(window.location.search).get("portada") === "centro";
    if (centrado) {
      el.classList.add("tr-centro");
    }
    const detras = !escritorio && !centrado && conMovimiento;
    if (detras) {
      el.classList.add("tr-detras");
    }
    const tElantxobe = RUTA_IDEAS.paradas.elantxobe.t;
    let largoRuta = 0;
    let enElantxobe = { x: 0, y: 0 };
    const colocarRuta = () => {
      ancho = medida.clientWidth;
      alto = medida.clientHeight;
      viaX = parseFloat(getComputedStyle(el).getPropertyValue("--via-x"));
      const bloque = el.querySelector(".tr-portada-texto") as HTMLElement;
      const contenido = el.querySelector(".tr-portada-contenido") as HTMLElement;
      bloque.style.left = "";
      let agrupado = false;
      if (escritorio && !centrado) {
        const margenAgrupado = (ancho - bloque.offsetWidth - 120 - (alto - 180) / RUTA_IDEAS.aspecto) / 2;
        if (margenAgrupado > bloque.offsetLeft) {
          bloque.style.left = `${Math.round(margenAgrupado)}px`;
          agrupado = true;
        }
      }
      const texto = {
        left: bloque.offsetLeft,
        top: bloque.offsetTop + contenido.offsetTop,
        right: bloque.offsetLeft + bloque.offsetWidth,
        bottom: bloque.offsetTop + contenido.offsetTop + contenido.offsetHeight,
      };
      let x0 = texto.right + 48;
      let x1 = ancho - 72;
      let y0 = 110;
      let y1 = alto - 70;
      if (agrupado) {
        x0 = texto.right + 120;
        x1 = x0 + (y1 - y0) / RUTA_IDEAS.aspecto;
      }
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
      if (detras) {
        y0 = 120;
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
      recta.setAttribute("d", `M${viaX},0 L${viaX},${alto}`);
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
      type Caja = { l: number; t: number; r: number; b: number };
      const etiquetasMapa = gsap.utils.toArray<HTMLElement>("[data-etiqueta]", el);
      const cajas: (Caja | null)[] = etiquetasMapa.map(() => null);
      const elegidas = etiquetasMapa.map(() => ({ x: 0, y: 0, sx: 0 }));
      const elegir = (etiqueta: HTMLElement, indice: number) => {
        const ocupadas = cajas.filter((c, j) => c !== null && j !== indice) as Caja[];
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
          let preferencias = ORDEN_ETIQUETAS[clave] || [[1, 0]];
          if (detras && ORDEN_DETRAS[clave]) {
            preferencias = ORDEN_DETRAS[clave];
          }
          preferencias.forEach(([sx, sy]) => {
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
          let y = py - altoTitulo / 2;
          if (sy < 0) {
            y = py - h - (hueco - 2) * distancia;
          }
          if (sy > 0) {
            y = py + (hueco - 2) * distancia;
          }
          if (sy === -0.5) {
            y = py - h + altoTitulo / 2;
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
          if (!detras && solapan(caja, zonaTexto)) {
            coste += 60;
          }
          if (caja.l < 8 || caja.r > ancho - 8 || caja.t < 84 || caja.b > alto - 8) {
            coste += 200;
          }
          if (coste < mejorCoste) {
            mejorCoste = coste;
            mejor = { x, y, sx, caja };
          }
        });
        return mejor;
      };
      [0, 1, 2].forEach(() => {
        etiquetasMapa.forEach((etiqueta, i) => {
          const mejor = elegir(etiqueta, i);
          cajas[i] = mejor.caja;
          elegidas[i] = mejor;
        });
      });
      etiquetasMapa.forEach((etiqueta, i) => {
        const mejor = elegidas[i];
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
    const salida = { k: 0 };
    const pintarSalida = () => {
      bola.setAttribute("cx", String(enElantxobe.x + (viaX - enElantxobe.x) * salida.k));
      bola.setAttribute("cy", String(enElantxobe.y + (alto - enElantxobe.y) * salida.k));
    };
    const recolocar = () => {
      colocarRuta();
      pintarViaje();
      if (salida.k > 0) {
        pintarSalida();
      }
    };
    const modoEscritorio = window.matchMedia("(min-width: 1024px)");
    const alCambiarModo = () => {
      window.location.reload();
    };
    modoEscritorio.addEventListener("change", alCambiarModo);

    const estado = { ys: [] as number[], yLinea: 0, yFin: 0, yObra: 0 };
    const marcas: HTMLElement[] = [];
    let cancelado = false;
    let lenis: Lenis | null = null;
    let tic: ((tiempo: number) => void) | null = null;
    let entradaActiva: gsap.core.Timeline | null = null;
    const saltarEntrada = () => {
      if (entradaActiva && entradaActiva.progress() < 1) {
        entradaActiva.progress(1);
        gsap.fromTo([portada, el.querySelector(".tr-cab")], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power1.out" });
      }
    };
    let bloqueado = false;
    const TECLAS_SCROLL = [" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"];
    const frenarScroll = (evento: Event) => {
      if (bloqueado && evento.cancelable) {
        evento.preventDefault();
      }
    };
    const frenarTecla = (evento: KeyboardEvent) => {
      if (bloqueado && TECLAS_SCROLL.includes(evento.key)) {
        evento.preventDefault();
      }
    };
    const acelerarEntrada = () => {
      if (entradaActiva && entradaActiva.progress() < 1) {
        entradaActiva.timeScale(3);
      }
    };
    const bloquearScroll = () => {
      bloqueado = true;
      if (lenis) {
        lenis.stop();
      }
    };
    const liberarScroll = () => {
      bloqueado = false;
      if (lenis) {
        lenis.start();
      }
    };
    window.addEventListener("wheel", frenarScroll, { passive: false });
    window.addEventListener("touchmove", frenarScroll, { passive: false });
    window.addEventListener("keydown", frenarTecla);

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
      if (salida.k > 0) {
        pintarSalida();
      }
      const anclas = gsap.utils.toArray<HTMLElement>("[data-ancla]", el);
      const arriba = el.getBoundingClientRect().top + window.scrollY;
      const primerCapitulo = el.querySelector(".tr-capitulo") as HTMLElement;
      estado.yLinea = primerCapitulo.getBoundingClientRect().top + window.scrollY - arriba;
      estado.ys = anclas.map((ancla) => {
        const caja = ancla.getBoundingClientRect();
        return caja.top + window.scrollY - arriba + caja.height / 2;
      });
      let primeraObra = anclas.findIndex((ancla) => ancla.dataset.obra === "si");
      if (primeraObra < 0) {
        primeraObra = anclas.length - 1;
      }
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

    const limpiezas: (() => void)[] = [];
    limpiezas.push(inclinarFotos(el));
    const LADOS: Record<string, number[]> = { izquierda: [-1, 0], derecha: [1, 0], arriba: [0, -1], abajo: [0, 1] };
    const montarPlusa = (conAnimacion: boolean) => {
      const escena = el.querySelector(".tr-plusa-escena") as HTMLElement;
      const rotor = escena.querySelector(".tr-plusa-rotor") as SVGGElement;
      const teselas = gsap.utils.toArray<SVGGElement>(".tr-tesela", escena);
      const piezas = gsap.utils.toArray<SVGRectElement>(".tr-pieza", escena);
      const botones = gsap.utils.toArray<HTMLButtonElement>(".tr-plusa-pieza", escena).filter((boton) => boton.dataset.plusa !== "girar");
      gsap.set(rotor, { rotation: -8, svgOrigin: "0 0" });
      let giro: gsap.core.Timeline | null = null;
      if (conAnimacion) {
        const vuelta = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: "plusa" } });
        teselas.forEach((tesela) => {
          const [dx, dy] = LADOS[tesela.dataset.lado as string];
          gsap.set(tesela, { svgOrigin: "0 0" });
          vuelta.to(tesela, { x: dx * 76, y: dy * 76, scale: 1.06, duration: 0.86 }, 0.22);
          vuelta.to(tesela, { x: -dx * 6, y: -dy * 6, scale: 0.97, duration: 0.7 }, 3.24);
          vuelta.to(tesela, { x: 0, y: 0, scale: 1, duration: 0.49 }, 3.94);
        });
        vuelta.fromTo(rotor, { rotation: -8 }, { rotation: 352, duration: 2.38, immediateRender: false }, 0.86);
        vuelta.to({}, { duration: 10 - vuelta.duration() });
        giro = vuelta;
        ScrollTrigger.create({
          trigger: escena,
          start: "top 85%",
          end: "bottom 15%",
          onToggle: (disparo) => {
            if (disparo.isActive) {
              vuelta.play();
            } else {
              vuelta.pause();
            }
          },
        });
      }
      const encender = (clave: string) => {
        botones.forEach((boton) => {
          boton.setAttribute("aria-pressed", String(boton.dataset.plusa === clave));
        });
        piezas.forEach((pieza) => {
          const [dx, dy] = LADOS[(pieza.parentNode as SVGGElement).dataset.lado as string];
          let color = pieza.dataset.color as string;
          let salir = 0;
          if (clave !== "todas" && pieza.dataset.clave !== clave) {
            color = "#4A443E";
          }
          if (pieza.dataset.clave === clave) {
            salir = 26;
          }
          let duracion = 0;
          if (conAnimacion) {
            duracion = 0.45;
          }
          gsap.to(pieza, { fill: color, x: dx * salir, y: dy * salir, duration: duracion, ease: "power3.out", overwrite: true });
        });
      };
      const alPulsar = (evento: MouseEvent) => {
        const boton = (evento.target as Element).closest("[data-plusa]") as HTMLElement | null;
        if (!boton) {
          return;
        }
        const accion = boton.dataset.plusa as string;
        if (accion === "girar") {
          if (giro) {
            giro.restart();
          }
          return;
        }
        encender(accion);
      };
      escena.addEventListener("click", alPulsar);
      limpiezas.push(() => escena.removeEventListener("click", alPulsar));
    };

    const escribirPanel = (nodo: HTMLElement, texto: string) => {
      if (nodo.dataset.texto === texto) {
        return;
      }
      nodo.dataset.texto = texto;
      gsap.killTweensOf(nodo.querySelectorAll(".tr-letra"));
      if (!conMovimiento || texto === "") {
        nodo.textContent = texto;
        return;
      }
      nodo.textContent = "";
      const lectura = document.createElement("span");
      lectura.className = "tr-sr";
      lectura.textContent = texto;
      nodo.appendChild(lectura);
      const muestra = texto.replace(/\s/g, "");
      [...texto].forEach((caracter, i) => {
        const letra = document.createElement("span");
        letra.className = "tr-letra";
        letra.setAttribute("aria-hidden", "true");
        letra.textContent = caracter;
        nodo.appendChild(letra);
        if (caracter.trim() === "") {
          return;
        }
        const giros = { n: 0 };
        let ultimoGiro = -1;
        gsap.fromTo(letra, { rotationX: -90 }, { rotationX: 0, duration: 0.5, delay: i * 0.035, ease: "back.out(1.7)" });
        gsap.to(giros, {
          n: 3,
          duration: 0.32,
          delay: i * 0.035,
          ease: "none",
          onUpdate: () => {
            const giro = Math.floor(giros.n);
            if (giro !== ultimoGiro) {
              ultimoGiro = giro;
              letra.textContent = muestra[Math.floor(Math.random() * muestra.length)];
            }
          },
          onComplete: () => {
            letra.textContent = caracter;
          },
        });
      });
    };

    const marcarPosicion = () => {
      const etiquetaParada = el.querySelector(".tr-cab-parada") as HTMLElement;
      const numeroParada = el.querySelector(".tr-cab-numero") as HTMLElement;
      const nombreParada = el.querySelector(".tr-cab-nombre") as HTMLElement;
      const enlacesMenu = gsap.utils.toArray<HTMLElement>(".tr-menu-enlace", el);
      const marcarParada = (seccion: HTMLElement | null) => {
        let numero = "";
        let nombre = "";
        let menu = "";
        if (seccion) {
          numero = seccion.dataset.numero || "";
          nombre = seccion.dataset.nombre || "";
          menu = seccion.dataset.menu || "";
        }
        escribirPanel(numeroParada, numero);
        escribirPanel(nombreParada, nombre);
        etiquetaParada.classList.toggle("visible", seccion !== null);
        enlacesMenu.forEach((enlace) => {
          enlace.classList.toggle("actual", menu !== "" && enlace.getAttribute("href") === menu);
        });
      };
      const seccionesParada = gsap.utils.toArray<HTMLElement>("[data-nombre]", el);
      seccionesParada.forEach((seccion, i) => {
        ScrollTrigger.create({
          trigger: seccion,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (disparo) => {
            if (disparo.isActive) {
              marcarParada(seccion);
            }
          },
          onLeaveBack: () => {
            if (i === 0) {
              marcarParada(null);
            }
          },
        });
      });
      const kmCabecera = el.querySelector(".tr-cab-km") as HTMLElement;
      let kmPintado = 0;
      kmCabecera.textContent = T.km(0, RUTA_IDEAS.km);
      gsap.fromTo(".tr-progreso", { scaleX: 0 }, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: "max",
          scrub: true,
          onUpdate: (disparo) => {
            const km = Math.round(disparo.progress * RUTA_IDEAS.km);
            if (km !== kmPintado) {
              kmPintado = km;
              kmCabecera.textContent = T.km(km, RUTA_IDEAS.km);
            }
          },
        },
      });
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
      (enlace as HTMLElement).blur();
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
    const alPulsarImagen = (evento: MouseEvent) => {
      const imagen = (evento.target as Element).closest("img[data-ampliar]") as HTMLImageElement | null;
      if (!imagen) {
        return;
      }
      setAmpliada({ src: imagen.currentSrc || imagen.src, alt: imagen.alt });
    };
    el.addEventListener("click", alPulsarImagen);
    el.querySelectorAll<HTMLAnchorElement>('a[href^="http"], a[href^="/papers"], a[href$=".pdf"]').forEach((enlace) => {
      enlace.target = "_blank";
      enlace.rel = "noopener noreferrer";
    });

    const guardarPosicion = () => {
      try {
        sessionStorage.setItem("trayecto-y", String(Math.round(window.scrollY)));
      } catch {
      }
    };
    window.addEventListener("pagehide", guardarPosicion);
    const posicionGuardada = () => {
      const navegacion = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      let volver = false;
      try {
        volver = sessionStorage.getItem("trayecto-volver") === "si";
        sessionStorage.removeItem("trayecto-volver");
      } catch {
        volver = false;
      }
      if (!volver && (!navegacion || (navegacion.type !== "reload" && navegacion.type !== "back_forward"))) {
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
      let volverA = posicionGuardada();
      const destinoInicial = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (volverA === 0 && destinoInicial) {
        volverA = 1;
      }
      ctx.add(() => {
        ScrollTrigger.create({ start: 0, end: "max", onUpdate: pintar });

        if (!conMovimiento) {
          viaje.p = tElantxobe;
          pintarViaje();
          gsap.set(".tr-entrada", { autoAlpha: 0 });
          marcarPosicion();
          montarPlusa(false);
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
        const inicioRuta = ruta.getPointAtLength(0);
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

        const destinoVuelo = () => {
          if (volverA === 0) {
            return { x: inicioRuta.x, y: inicioRuta.y };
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
        entrada.set(".tr-cab .tr-menu, .tr-cab .tr-idiomas, .tr-cab-accion", { autoAlpha: 0 }, 0);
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
        entrada.to(".tr-cab .tr-menu, .tr-cab .tr-idiomas, .tr-cab-accion", { autoAlpha: 1, duration: 0.6, stagger: 0.05 }, 2.4);

        if (volverA > 0) {
          viaje.p = tElantxobe;
          pintarViaje();
        } else {
          entrada.from(fantasma, { opacity: 0, duration: 1.2 }, 1.8);
          const salidaViaje = 2.5;
          const duracionViaje = 4.2;
          const momento = (t: number) => {
            let u = 1 - Math.cbrt(2 * (1 - t)) / 2;
            if (t < 0.5) {
              u = Math.cbrt(t / 4);
            }
            return salidaViaje + u * duracionViaje;
          };
          entrada.to(viaje, { p: tElantxobe, duration: duracionViaje, ease: "power2.inOut", onUpdate: pintarViaje }, salidaViaje);
          if (!detras) {
            gsap.utils.toArray<HTMLElement>("[data-etiqueta]", el).forEach((etiqueta) => {
              const clave = etiqueta.dataset.etiqueta as keyof typeof RUTA_IDEAS.paradas;
              entrada.from(etiqueta, { autoAlpha: 0, y: 10, duration: 0.6 }, momento(RUTA_IDEAS.paradas[clave].t));
            });
          }
          gsap.utils.toArray<SVGCircleElement>("[data-marca]", el).forEach((marca) => {
            const clave = marca.dataset.marca as keyof typeof RUTA_IDEAS.paradas;
            entrada.fromTo(
              marca,
              { autoAlpha: 0, attr: { r: 0 } },
              { autoAlpha: 1, attr: { r: Number(marca.getAttribute("r")) }, duration: 0.45, ease: "back.out(2.5)" },
              momento(RUTA_IDEAS.paradas[clave].t)
            );
          });
          entrada.fromTo(onda, { attr: { r: 9 }, opacity: 0.9 }, { attr: { r: 90 }, opacity: 0, duration: 1.6, ease: "power2.out", immediateRender: false }, salidaViaje + duracionViaje);
        }
        bloquearScroll();
        entrada.eventCallback("onComplete", liberarScroll);
        window.addEventListener("wheel", acelerarEntrada, { passive: true });
        window.addEventListener("touchstart", acelerarEntrada, { passive: true });
        window.addEventListener("keydown", acelerarEntrada);
        window.addEventListener("pointerdown", acelerarEntrada);
        const etiquetas = gsap.utils.toArray<HTMLElement>("[data-etiqueta]", el);
        let inicioRecta = 0.2;
        let finPortada = "+=85%";
        if (detras) {
          inicioRecta = 1.3;
          finPortada = "+=170%";
          gsap.set(".tr-mapa-trazo", { opacity: 0.28 });
          gsap.set(etiquetas, { autoAlpha: 0 });
        }
        const enderezar = gsap.timeline({
          scrollTrigger: { trigger: portada, start: "top top", end: finPortada, pin: true, scrub: true, invalidateOnRefresh: true },
        });
        enderezar.fromTo(".tr-portada-texto", { x: 0, autoAlpha: 1 }, { x: -90, autoAlpha: 0, duration: 0.35, ease: "power2.in", immediateRender: false }, 0.02);
        if (detras) {
          enderezar.fromTo(".tr-mapa-trazo", { opacity: 0.28 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, 0.15);
          enderezar.fromTo(etiquetas, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.18, stagger: 0.08, ease: "power2.out", immediateRender: false }, 0.32);
        }
        enderezar.fromTo(".tr-mapa-textos", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, immediateRender: false }, inicioRecta - 0.18);
        enderezar.fromTo(".tr-capa-fantasma, .tr-marcas-mapa", { opacity: 1 }, { opacity: 0, duration: 0.25, immediateRender: false }, inicioRecta - 0.18);
        enderezar.set(morfo, { opacity: 1 }, inicioRecta);
        enderezar.set(ruta, { opacity: 0 }, inicioRecta);
        enderezar.to(morfo, { morphSVG: { shape: recta, shapeIndex: 0 }, duration: 0.7, ease: "power3.inOut" }, inicioRecta);
        enderezar.to(salida, {
          k: 1,
          duration: 0.7,
          ease: "power3.inOut",
          onUpdate: pintarSalida,
        }, inicioRecta);
        enderezar.to({}, { duration: 0.1 });
      });

      const pasosMontaje = [() => {
        const giro = el.querySelector(".tr-giro") as HTMLElement;
        const palabras = SplitText.create(".tr-giro-frase", { type: "words", aria: "none" });
        const giroTl = gsap.timeline({
          scrollTrigger: { trigger: giro, start: "top top", end: "+=90%", pin: true, scrub: true },
        });
        giroTl.fromTo(palabras.words, { opacity: 0.5 }, { opacity: 1, stagger: 0.08, duration: 0.4, ease: "none" });
        giroTl.from(".tr-giro-nota", { autoAlpha: 0, y: 20, duration: 0.5 });

        const pantallaZalbi = el.querySelector(".tr-navegador-pantalla") as HTMLElement;
        const imagenZalbi = el.querySelector(".tr-navegador-img") as HTMLElement;
        gsap.fromTo(imagenZalbi, { y: 0 }, {
          y: () => pantallaZalbi.offsetHeight - imagenZalbi.offsetHeight,
          ease: "none",
          scrollTrigger: { trigger: pantallaZalbi, start: "top 85%", end: "center 35%", scrub: true, invalidateOnRefresh: true },
        });

        const folleto = el.querySelector(".tr-folleto") as HTMLElement;
        const panelIzq = folleto.querySelector(".tr-panel-izq") as HTMLElement;
        const panelDer = folleto.querySelector(".tr-panel-der") as HTMLElement;
        const sombras = gsap.utils.toArray<HTMLElement>(".tr-panel-sombra", folleto);
        const pasosFolleto = gsap.utils.toArray<HTMLElement>(".tr-folleto-paso", folleto);
        const lupa = folleto.querySelector(".tr-lupa") as HTMLElement;
        const [lupaJava] = gsap.utils.toArray<HTMLElement>(".tr-lupa-img", folleto);
        const recorridoLupa = (imagen: HTMLElement) => Math.min(0, lupa.offsetHeight - imagen.offsetHeight);
        gsap.set(lupa, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.55 });
        gsap.set(panelDer, { rotationY: -180, z: 2 });
        gsap.set(panelIzq, { rotationY: 180, z: 1 });
        gsap.set(pasosFolleto, { autoAlpha: 0, y: 30 });
        gsap.set(pasosFolleto[0], { autoAlpha: 1, y: 0 });
        const desplegar = gsap.timeline({
          scrollTrigger: { trigger: folleto, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
        });
        const pasarFolleto = (k: number, momento: number) => {
          desplegar.to(pasosFolleto[k - 1], { autoAlpha: 0, y: -24, duration: 0.15, ease: "none" }, momento);
          desplegar.fromTo(pasosFolleto[k], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: "power2.out", immediateRender: false }, momento + 0.15);
        };
        desplegar.to(panelDer, { rotationY: 0, z: 0, duration: 1, ease: "power2.inOut" }, 0.35);
        desplegar.to(panelIzq, { rotationY: 0, z: 0, duration: 1, ease: "power2.inOut" }, 1.1);
        pasarFolleto(1, 1.9);
        desplegar.to(sombras, { opacity: 0.72, duration: 0.3, ease: "none" }, 2.1);
        desplegar.to(lupa, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "power2.out" }, 2.1);
        desplegar.fromTo(lupaJava, { y: 0 }, { y: () => recorridoLupa(lupaJava), duration: 1, ease: "none", immediateRender: false }, 2.5);
        desplegar.to({}, { duration: 0.4 });

        gsap.utils.toArray<HTMLElement>(".tr-carril i", el).forEach((linea, k) => {
          gsap.fromTo(linea, { scaleX: 0 }, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: ".tr-paralelo", start: "top " + (92 - k * 4) + "%", end: "top 45%", scrub: true },
          });
        });
      }, () => {
        gsap.utils.toArray<HTMLElement>(".tr-tour", el).forEach((tour) => {
          const tarjeta = tour.querySelector(".tr-tarjeta") as HTMLElement;
          const imagenes = gsap.utils.toArray<HTMLElement>(".tr-tour-img", tour);
          const pasos = gsap.utils.toArray<HTMLElement>(".tr-paso", tour);
          const segmentos = gsap.utils.toArray<HTMLElement>(".tr-tour-barra i", tour);
          const cuenta = tour.querySelector(".tr-tour-cuenta") as HTMLElement | null;
          const cuentaNumero = tour.querySelector(".tr-tour-cuenta-num") as HTMLElement | null;
          const cuentaTexto = tour.querySelector(".tr-tour-cuenta-texto") as HTMLElement | null;
          const valorCuenta = { n: Number(pasos[0].dataset.redes || 0) };
          let cuentaOculta = false;
          const escribirCuenta = () => {
            if (!cuentaNumero || !cuentaTexto) {
              return;
            }
            const n = Math.round(valorCuenta.n);
            cuentaNumero.textContent = String(n);
            cuentaTexto.textContent = T.redes(n);
          };
          const par = tour.querySelector(".tr-par") as HTMLElement | null;
          const imagenesPar = gsap.utils.toArray<HTMLElement>(".tr-par-img", tour);
          const parVisible = { autoAlpha: 1, "--par": 1 };
          const parOculto = { autoAlpha: 0, "--par": 0 };
          const imagenPar = (k: number) => imagenesPar.find((imagen) => imagen.dataset.paso === String(k));
          gsap.set(imagenesPar, { autoAlpha: 0 });
          if (par) {
            gsap.set(par, parOculto);
          }
          const primeraPar = imagenPar(0);
          if (par && primeraPar) {
            gsap.set(primeraPar, { autoAlpha: 1 });
            gsap.set(par, parVisible);
          }
          gsap.set(imagenes, { autoAlpha: 0 });
          gsap.set(imagenes[0], { autoAlpha: 1 });
          gsap.set(pasos, { autoAlpha: 0, y: 40 });
          gsap.set(pasos[0], { autoAlpha: 1, y: 0 });
          gsap.set(segmentos, { scaleX: 0 });
          gsap.set(segmentos[0], { scaleX: 1 });
          const recorridoTour = gsap.timeline({
            scrollTrigger: { trigger: tour, start: "top top", end: `+=${pasos.length * 45}%`, pin: true, scrub: true },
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
            if (par && imagenPar(k - 1)) {
              recorridoTour.to(par, { ...parOculto, duration: 0.3, ease: "power2.in" }, inicio);
            }
            const siguientePar = imagenPar(k);
            if (par && siguientePar) {
              recorridoTour.set(imagenesPar, { autoAlpha: 0 }, cambio);
              recorridoTour.set(siguientePar, { autoAlpha: 1 }, cambio);
              recorridoTour.fromTo(par, parOculto, { ...parVisible, duration: 0.4, ease: "power2.out", immediateRender: false }, cambio + 0.3);
            }
            recorridoTour.to(pasos[k - 1], { autoAlpha: 0, y: -24, duration: 0.08, ease: "none" }, cambio - 0.08);
            recorridoTour.fromTo(paso, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.1, ease: "power2.out", immediateRender: false }, cambio);
            recorridoTour.to(segmentos[k], { scaleX: 1, duration: 0.5, ease: "none" }, cambio);
            if (cuenta) {
              const redes = Number(paso.dataset.redes || 0);
              if (redes > 0) {
                recorridoTour.to(valorCuenta, { n: redes, duration: 0.5, ease: "power1.inOut", onUpdate: escribirCuenta }, cambio - 0.2);
              }
              if (redes === 0 && !cuentaOculta) {
                cuentaOculta = true;
                recorridoTour.to(cuenta, { autoAlpha: 0, y: -24, duration: 0.3, ease: "power2.in" }, cambio - 0.3);
              }
            }
            if (k < imagenes.length) {
              recorridoTour.set(imagenes, { autoAlpha: 0 }, cambio);
              recorridoTour.set(imagenes[k], { autoAlpha: 1 }, cambio);
              recorridoTour.to(tarjeta, { rotationY: giroMedio - 180, duration: 0.5, ease: "power2.out" }, cambio);
            }
            if (k < imagenes.length && imagenes[k].dataset.largo === "si") {
              recorridoTour.fromTo(imagenes[k], { yPercent: 0 }, { yPercent: -64, duration: 1.2, ease: "none", immediateRender: false }, cambio + 0.5);
            }
            recorridoTour.to({}, { duration: 0.6 });
          });
        });
      }, () => {
        const papeles = el.querySelector(".tr-papeles") as HTMLElement;
        const fichas = gsap.utils.toArray<HTMLElement>(".tr-papel", papeles);
        const abanico = gsap.timeline({
          scrollTrigger: { trigger: papeles, start: "top 90%", end: "top 45%", scrub: true, invalidateOnRefresh: true },
        });
        fichas.forEach((ficha, k) => {
          abanico.from(ficha, {
            y: 90 + Math.abs(k - 2) * 24,
            rotation: (k - 2) * 2.5,
            duration: 1,
            ease: "power2.out",
          }, 0);
          abanico.from(ficha.querySelector(".tr-papel-datos"), { autoAlpha: 0, duration: 0.4, ease: "none" }, 0.6);
        });

        montarPlusa(true);

        gsap.utils.toArray<HTMLElement>(".tr-cifra").forEach((cifra) => {
          const numero = cifra.querySelector(".tr-cifra-num") as HTMLElement;
          const meta = Number(cifra.dataset.valor);
          const cuenta = { n: 0 };
          numero.textContent = "0";
          gsap.to(cuenta, {
            n: meta,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: cifra, start: "top 92%" },
            onUpdate: () => {
              numero.textContent = String(Math.round(cuenta.n));
            },
          });
        });
      }, () => {
        gsap.utils.toArray<HTMLElement>(".tr-titulo, .tr-remate, .tr-caso-titulo").forEach((titulo) => {
          const partido = SplitText.create(titulo, { type: "lines", mask: "lines", aria: "none" });
          gsap.from(partido.lines, {
            yPercent: 110,
            duration: 0.8,
            stagger: 0.07,
            ease: "power4.out",
            scrollTrigger: { trigger: titulo, start: "top 90%" },
          });
        });

        gsap.utils.toArray<HTMLElement>(".tr-aparece").forEach((bloque) => {
          gsap.from(bloque, {
            autoAlpha: 0,
            y: 28,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: bloque, start: "top 92%" },
          });
        });

        gsap.utils.toArray<HTMLElement>(".tr-servicio").forEach((servicio) => {
          ScrollTrigger.create({ trigger: servicio, start: "top 50%", end: "bottom 50%", toggleClass: "encendido" });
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
          scrollTrigger: { trigger: ".tr-plusa", start: "top 70%", end: "top 25%", scrub: true },
        });

        marcarPosicion();
      }];

      const terminar = () => {
        ScrollTrigger.addEventListener("refreshInit", recolocar);
        ScrollTrigger.addEventListener("refresh", medir);
        ScrollTrigger.refresh();

        if (volverA > 0) {
          if (volverA === 1 && destinoInicial) {
            volverA = Math.round(destinoInicial.getBoundingClientRect().top + window.scrollY);
          }
          if (lenis) {
            lenis.resize();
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
      };

      if (!conMovimiento) {
        terminar();
        return;
      }

      const seguir = () => {
        if (cancelado) {
          return;
        }
        const paso = pasosMontaje.shift();
        if (!paso) {
          terminar();
          return;
        }
        ctx.add(paso);
        setTimeout(seguir);
      };
      setTimeout(seguir);
    });

    return () => {
      cancelado = true;
      window.removeEventListener("wheel", acelerarEntrada);
      window.removeEventListener("touchstart", acelerarEntrada);
      window.removeEventListener("keydown", acelerarEntrada);
      window.removeEventListener("pointerdown", acelerarEntrada);
      window.removeEventListener("wheel", frenarScroll);
      window.removeEventListener("touchmove", frenarScroll);
      window.removeEventListener("keydown", frenarTecla);
      window.removeEventListener("pagehide", guardarPosicion);
      el.removeEventListener("click", alPulsarEnlace);
      el.removeEventListener("click", alPulsarImagen);
      el.classList.remove("tr-centro");
      el.classList.remove("tr-detras");
      ScrollTrigger.removeEventListener("refresh", medir);
      ScrollTrigger.removeEventListener("refreshInit", recolocar);
      limpiezas.forEach((limpiar) => limpiar());
      modoEscritorio.removeEventListener("change", alCambiarModo);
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
      <div className="tr-medida" aria-hidden="true" />

      <div className="tr-entrada" aria-hidden="true">
        <svg className="tr-entrada-logo" viewBox="-87.8 -859.8 2196.3 969.7">
          <path fill="#F5F3EE" d={LETRAS_YG} />
          <path className="tr-entrada-punto" fill="#D5C6B1" d="M1834.8,-73.9a89.9,89.9 0 1,0 179.8,0a89.9,89.9 0 1,0 -179.8,0z" />
        </svg>
      </div>
      <div className="tr-vuelo" aria-hidden="true" />

      <header className="tr-cab">
        <a className="tr-logo" href="/" aria-label={T.cabecera.inicio}>
          <svg viewBox="-87.8 -859.8 2196.3 969.7" aria-hidden="true">
            <path fill="#F5F3EE" d={LETRAS_YG} />
            <circle cx="1924.7" cy="-73.9" r="89.9" fill="#D5C6B1" />
          </svg>
        </a>
        <p className="tr-cab-parada">
          <span className="tr-cab-numero" />
          <span className="tr-cab-nombre" />
          <span className="tr-cab-km" />
        </p>
        <nav className="tr-menu" aria-label={T.cabecera.secciones}>
          {MENU.map((enlace) => {
            const opciones = SUBMENUS[enlace.destino];
            if (!opciones) {
              return <a key={enlace.texto} className="tr-menu-enlace" href={enlace.destino}>{enlace.texto}</a>;
            }
            return (
              <div key={enlace.texto} className="tr-menu-grupo">
                <a className="tr-menu-enlace" href={enlace.destino}>{enlace.texto}</a>
                <div className="tr-submenu">
                  {opciones.map((opcion) => enlaceOpcion(opcion))}
                </div>
              </div>
            );
          })}
        </nav>
        <Idiomas clase="tr-idiomas" />
        <a className="tr-boton tr-boton-claro tr-cab-accion" href="#contacto">{T.cabecera.contacto}</a>
        <button
          type="button"
          className="tr-hamburguesa"
          aria-label={T.cabecera.menu}
          aria-expanded={menuAbierto}
          aria-controls="tr-cajon"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          <span />
          <span />
        </button>
        <span className="tr-progreso" aria-hidden="true" />
      </header>

      <div id="tr-cajon" className={claseCajon} aria-hidden={!menuAbierto}>
        <div className="tr-cajon-velo" onClick={() => setMenuAbierto(false)} />
        <div className="tr-cajon-panel" role="dialog" aria-modal={menuAbierto} aria-label={T.cabecera.menu}>
          <div className="tr-cajon-cabeza">
            <span>{T.cabecera.menu}</span>
            <span className="tr-gris">Bilbao</span>
          </div>
          <nav className="tr-cajon-enlaces">
            {MENU.map((entrada, i) => {
              const opciones = SUBMENUS[entrada.destino];
              return (
                <div key={entrada.texto} className="tr-cajon-grupo">
                  <a href={entrada.destino} style={{ transitionDelay: `${60 + i * 35}ms` }} onClick={() => setMenuAbierto(false)}>
                    <span className="tr-cajon-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="tr-cajon-texto">{entrada.texto}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14m0 0l-6-6m6 6l-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </a>
                  {opciones && (
                    <div className="tr-cajon-sub">
                      {opciones.map((opcion) => enlaceOpcion(opcion, () => setMenuAbierto(false)))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="tr-cajon-pie">
            <span className="tr-gris">{T.cabecera.idioma}</span>
            <Idiomas clase="tr-cajon-idiomas" />
            <a className="tr-boton tr-boton-claro" href="#contacto" onClick={() => setMenuAbierto(false)}>{T.cabecera.contacto}</a>
            <a className="tr-cv" href={`/CV_YerayGarrido_${IDIOMA}.pdf`}>{T.portada.cv}</a>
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
            <g className="tr-mapa-trazo">
              <g className="tr-capa-fantasma">
                <path className="tr-ruta-fantasma" />
              </g>
              <path className="tr-ruta" />
              <path className="tr-ruta-morfo" />
              <path className="tr-ruta-recta" />
              <g className="tr-marcas-mapa">
                {PUNTOS.map((punto, i) => {
                  let radio = 5;
                  if (i === 0) {
                    radio = 7;
                  }
                  return <circle key={punto.clave} data-marca={punto.clave} r={radio} />;
                })}
              </g>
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
            <div className="tr-portada-contenido">
            <p className="tr-antetitulo">{T.portada.antetitulo}</p>
            <h1 className="tr-nombre">
              <span className="tr-sr">Yeray Garrido</span>
              <span className="tr-nombre-visible" aria-hidden="true">Yeray</span>
              <span className="tr-nombre-visible" aria-hidden="true">Garrido</span>
            </h1>
            <p className="tr-lema">
              {T.portada.lema} <strong>{T.portada.lemaFuerte}</strong>
            </p>
            <div className="tr-acciones">
              <a className="tr-boton tr-boton-claro" href="#parada-5">{T.portada.verProductos}</a>
              <a className="tr-boton tr-boton-borde" href="#parada-1">{T.portada.leerHistoria}</a>
            </div>
            <a className="tr-cv" href={`/CV_YerayGarrido_${IDIOMA}.pdf`}>{T.portada.cv}</a>
            </div>
          </div>
        </section>

        <section className="tr-capitulo" id="parada-1" data-numero={T.parada(1)} data-nombre={T.nombresParada[0]} data-menu="#parada-1">
          <div className="tr-cap-cab tr-cap-primera tr-cap-retrato">
            <div className="tr-cap-texto">
              <p className="tr-parada" data-ancla="si">{T.parada(1)}</p>
              <h2 className="tr-titulo">{T.p1.titulo}</h2>
              <p className="tr-texto tr-aparece">{T.p1.texto1}</p>
              <p className="tr-texto tr-aparece">{T.p1.texto2}</p>
            </div>
            <div className="tr-retratos tr-aparece">
              <figure className="tr-retrato">
                <img data-ampliar="si" src="/img/trayecto/retrato.webp" alt={T.p1.retrato} width={720} height={900} loading="lazy" decoding="async" />
                <figcaption>
                  <a href="https://archive.yeraygarrido.dev/">{T.p1.fotos}</a>
                </figcaption>
              </figure>
              <figure className="tr-retrato">
                <img data-ampliar="si" src="/img/trayecto/42-urduliz.webp" alt={T.p1.foto42} width={640} height={800} loading="lazy" decoding="async" />
                <figcaption>
                  <strong>{T.p1.pie42}</strong>
                  <span>{T.p1.credito42}</span>
                </figcaption>
              </figure>
            </div>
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

        <section className="tr-capitulo" id="parada-2" data-numero={T.parada(2)} data-nombre={T.nombresParada[1]} data-menu="#parada-1">
          <div className="tr-cap-cab tr-cap-corta">
            <p className="tr-parada" data-ancla="si">{T.parada(2)}</p>
          </div>
          <div className="tr-giro">
            <p className="tr-giro-contexto">{T.p2.contexto}</p>
            <p className="tr-giro-frase">{T.p2.frase}</p>
            <p className="tr-giro-nota">{T.p2.nota}</p>
          </div>
          <div className="tr-caso">
            <div className="tr-caso-texto">
              <p className="tr-caso-cuando tr-aparece">{T.p2.zalbiCuando}</p>
              <h3 className="tr-caso-titulo">Zalbi Aisia eta Abentura</h3>
              <p className="tr-texto tr-aparece">{T.p2.zalbiTexto}</p>
              <dl className="tr-claves">
                {T.p2.claves.map((clave) => (
                  <div key={clave.que} className="tr-clave tr-aparece">
                    <dt>{clave.que}</dt>
                    <dd>{clave.como}</dd>
                  </div>
                ))}
              </dl>
              <figure className="tr-cita tr-aparece">
                <blockquote>
                  <p>{T.p2.cita}</p>
                </blockquote>
                <figcaption>{T.p2.citaAutor}</figcaption>
              </figure>
              <a className="tr-boton tr-boton-borde tr-aparece" href="https://zalbi.eu/">{T.p2.verZalbi}</a>
            </div>
            <figure className="tr-navegador">
              <div className="tr-navegador-barra" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>zalbi.eu</span>
              </div>
              <div className="tr-navegador-pantalla">
                <img className="tr-navegador-img" data-ampliar="si" src="/img/trayecto/zalbi-web.webp" alt={T.p2.zalbiAlt} width={1100} height={2968} loading="lazy" decoding="async" />
              </div>
            </figure>
          </div>
        </section>

        <section className="tr-capitulo tr-bermeo" id="parada-3" data-numero={T.parada(3)} data-nombre={T.nombresParada[2]} data-menu="#parada-1">
          <div className="tr-cap-cab">
            <p className="tr-parada" data-ancla="si">{T.parada(3)}</p>
            <h2 className="tr-titulo">Galdutakoak</h2>
            <p className="tr-texto tr-aparece">{T.p3.texto}</p>
          </div>
          <div className="tr-folleto">
            <div className="tr-folleto-escena">
              <div className="tr-folleto-textos">
                {T.p3.folletoCorto.map((paso) => (
                  <article key={paso.titulo} className="tr-folleto-paso">
                    <h3 className="tr-folleto-titulo">{paso.titulo}</h3>
                    <p className="tr-folleto-texto">{paso.texto}</p>
                  </article>
                ))}
              </div>
              <div className="tr-folleto-visor">
                <div className="tr-triptico" role="img" aria-label={T.p3.triptico}>
                  <div className="tr-panel tr-panel-izq">
                    <img className="tr-cara-panel" data-ampliar="si" src="/img/trayecto/triptico-arquitectura.webp" alt="" width={700} height={1624} loading="lazy" decoding="async" />
                    <img className="tr-cara-panel tr-panel-dorso" data-ampliar="si" src="/img/trayecto/triptico-equipo.webp" alt="" width={700} height={1620} loading="lazy" decoding="async" />
                    <span className="tr-panel-sombra" />
                  </div>
                  <div className="tr-panel tr-panel-centro">
                    <img className="tr-cara-panel" data-ampliar="si" src="/img/trayecto/triptico-java.webp" alt="" width={700} height={1620} loading="lazy" decoding="async" />
                    <span className="tr-panel-sombra" />
                  </div>
                  <div className="tr-panel tr-panel-der">
                    <img className="tr-cara-panel" data-ampliar="si" src="/img/trayecto/triptico-portal.webp" alt="" width={700} height={1624} loading="lazy" decoding="async" />
                    <img className="tr-cara-panel tr-panel-dorso" data-ampliar="si" src="/img/trayecto/triptico-portada.webp" alt="" width={700} height={1624} loading="lazy" decoding="async" />
                    <span className="tr-panel-sombra" />
                  </div>
                </div>
                <div className="tr-lupa" aria-hidden="true">
                  <img className="tr-lupa-img" data-ampliar="si" src="/img/trayecto/triptico-java.webp" alt="" width={700} height={1620} loading="lazy" decoding="async" />
                </div>
              </div>
            </div>
          </div>
          <div className="tr-bermeo-cierre">
            <ul className="tr-cifras">
              {CIFRAS_BERMEO.map((cifra) => (
                <li key={cifra.texto} className="tr-cifra" data-valor={cifra.valor}>
                  <span className="tr-cifra-num">{cifra.valor}</span>
                  <span className="tr-cifra-texto">{cifra.texto}</span>
                </li>
              ))}
            </ul>
            <div className="tr-acciones tr-aparece">
              <a className="tr-boton tr-boton-claro" href={rutaCaso("galdutakoak")} onClick={(evento) => irConTelon(evento, COLORES_CASO["galdutakoak"])}>{C.comun.verCaso}</a>
            </div>
          </div>
        </section>

        <section className="tr-capitulo tr-horion" id="parada-4" data-numero={T.parada(4)} data-nombre={T.nombresParada[3]} data-menu="#parada-1">
          <div className="tr-cap-cab">
            <p className="tr-parada" data-ancla="si">{T.parada(4)}</p>
            <h2 className="tr-titulo">Horión</h2>
            <p className="tr-texto tr-aparece">{T.p4.texto}</p>
          </div>
          <div className="tr-paralelo" aria-hidden="true">
            <div className="tr-carril">
              <span>{T.p4.carrilHorion}</span>
              <i />
            </div>
            <div className="tr-carril tr-carril-propio">
              <span>{T.p4.carrilPropio}</span>
              <i />
            </div>
          </div>
          <div className="tr-paralelo-nota">
            <p className="tr-texto tr-aparece">{T.p4.paralelo}</p>
          </div>
          <p className="tr-remate">{T.p4.remate}</p>
        </section>

        <section className="tr-capitulo tr-bide" id="parada-5" data-numero={T.parada(5)} data-nombre={T.nombresParada[4]} data-menu="#parada-5">
          <div className="tr-cap-cab">
            <p className="tr-parada" data-ancla="si">
              {T.parada(5)}
              <span className="tr-marca-producto">Bideplus (Bide<span className="tr-mas">+</span>)</span>
            </p>
            <h2 className="tr-titulo">{T.p5.titulo}</h2>
            <p className="tr-texto tr-aparece">
              {T.p5.texto1}
            </p>
            <EnDirecto />
            <p className="tr-texto tr-aparece">{T.p5.texto2}</p>
          </div>
          <Recorrido
            pasos={PASOS}
            clase="tr-tour-bide"
            dorso={<span className="tr-dorso-logo">B<span className="tr-mas">+</span></span>}
            boton={T.p5.boton}
            enlace="https://www.bideplus.eus/"
            botonClase="tr-boton-claro"
            cuenta
            extra={<MetricasVivas app="bide-plus" fijas={METRICAS_BIDE} />}
          />
          <div className="tr-caso-enlace tr-aparece">
            <a className="tr-boton tr-boton-claro" href={rutaCaso("bideplus")} onClick={(evento) => irConTelon(evento, COLORES_CASO["bideplus"])}>{C.comun.verCaso}</a>
          </div>
        </section>

        <section className="tr-capitulo tr-plusa" id="parada-6" data-numero={T.parada(6)} data-nombre={T.nombresParada[5]} data-menu="#parada-5">
          <div className="tr-cap-cab">
            <p className="tr-parada" data-ancla="si">{T.parada(6)}</p>
            <h2 className="tr-titulo">Plusa</h2>
            <p className="tr-texto tr-aparece">{T.p7.texto}</p>
          </div>
          <div className="tr-plusa-escena">
            <button type="button" className="tr-plusa-logo-boton" data-plusa="girar" aria-label={T.p7.girarLogo}>
              <svg className="tr-plusa-logo" viewBox="-340 -340 680 680" aria-hidden="true" focusable="false">
                <g className="tr-plusa-rotor">
                  {PIEZAS_PLUSA.map((pieza) => (
                    <g key={pieza.clave} className="tr-tesela" data-lado={pieza.lado}>
                      <rect className="tr-pieza" data-clave={pieza.clave} data-color={pieza.color} x={pieza.x} y={pieza.y} width={pieza.w} height={pieza.h} rx="8" fill={pieza.color} />
                    </g>
                  ))}
                </g>
              </svg>
            </button>
            <div className="tr-plusa-texto">
              <p className="tr-texto">{T.p7.logoTexto}</p>
              <p className="tr-plusa-prueba">{T.p7.prueba}</p>
              <div className="tr-plusa-botones">
                <button type="button" className="tr-plusa-pieza" data-plusa="todas" aria-pressed="true">{T.p7.todas}</button>
                {PIEZAS_PLUSA.map((pieza) => (
                  <button key={pieza.clave} type="button" className="tr-plusa-pieza" data-plusa={pieza.clave} aria-pressed="false">
                    <i style={{ backgroundColor: pieza.color }} />
                    {pieza.app}
                  </button>
                ))}
                <button type="button" className="tr-plusa-pieza tr-plusa-girar" data-plusa="girar">{T.p7.girar}</button>
              </div>
              <div className="tr-acciones">
                <a className="tr-boton tr-boton-borde" href="https://plusa.es/">{T.p7.conocer}</a>
              </div>
            </div>
          </div>
          <ul className="tr-familia">
            {FAMILIA.map((app) => {
              const caso = app.caso;
              return (
                <li key={app.nombre} className="tr-app tr-aparece" style={{ borderTopColor: app.color }}>
                  <figure className="tr-movil">
                    <img src={app.img} alt={app.nombre} width={540} loading="lazy" decoding="async" />
                  </figure>
                  <h3 className="tr-app-nombre">{app.nombre}</h3>
                  <p className="tr-app-texto">{app.texto}</p>
                  {caso && (
                    <a className="tr-boton tr-boton-borde" href={rutaCaso(caso)} onClick={(evento) => irConTelon(evento, COLORES_CASO[caso])}>{C.comun.verCaso}</a>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="tr-capitulo tr-investigacion" id="parada-7" data-numero={T.parada(7)} data-nombre={T.nombresParada[6]} data-menu="#parada-7">
          <div className="tr-cap-cab">
            <p className="tr-parada" data-ancla="si">{T.parada(7)}</p>
            <h2 className="tr-titulo">{T.p8.titulo}</h2>
            <p className="tr-texto tr-aparece">{T.p8.texto}</p>
          </div>
          <ul className="tr-papeles">
            {PAPELES.slice(-4).map((papel) => (
              <li key={papel.doi} className="tr-papel">
                <a className="tr-papel-portada" href={papel.enlace} aria-label={T.p8.leer(papel.texto)}>
                  <img src={papel.img} alt="" width={760} height={984} loading="lazy" decoding="async" />
                </a>
                <div className="tr-papel-datos">
                  <p className="tr-papel-fecha">{papel.fecha}</p>
                  <p className="tr-papel-texto">{papel.texto}</p>
                  <a className="tr-papel-doi" href={`https://doi.org/${papel.doi}`}>DOI {papel.doi}</a>
                </div>
              </li>
            ))}
            <li className="tr-papel tr-papel-todos">
              <a className="tr-papel-portada tr-todos" href="/papers/">
                <span className="tr-todos-num">{T.p8.publicaciones(PAPELES.length)}</span>
                <span className="tr-todos-texto">{T.p8.todas}</span>
              </a>
              <div className="tr-papel-datos">
                <p className="tr-papel-texto">{T.p8.archivo}</p>
              </div>
            </li>
          </ul>
          <div className="tr-investigacion-pie">
            <p className="tr-texto tr-aparece">{T.p8.pie}</p>
            <div className="tr-acciones tr-aparece">
              <a className="tr-boton tr-boton-borde" href="https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A%220009-0008-0459-0294%22">{T.p8.zenodo}</a>
            </div>
          </div>
        </section>

        <section className="tr-capitulo tr-servicios" id="parada-8" data-numero={T.parada(8)} data-nombre={T.nombresParada[7]} data-menu="#parada-8">
          <div className="tr-cap-cab">
            <p className="tr-parada" data-ancla="si">{T.parada(8)}</p>
            <h2 className="tr-titulo">{T.p9.titulo}</h2>
          </div>
          <ul className="tr-servicios-lista">
            {SERVICIOS.map((servicio) => (
              <li key={servicio.que} className="tr-servicio">
                <a href={servicio.destino}>
                  <span className="tr-servicio-que">{servicio.que}</span>
                  <span className="tr-servicio-como">{servicio.como}</span>
                  <span className="tr-servicio-fotos">
                    <img className="tr-servicio-img" src={servicio.img} alt="" loading="lazy" decoding="async" />
                    {servicio.img2 && <img className="tr-servicio-img tr-servicio-img2" src={servicio.img2} alt="" loading="lazy" decoding="async" />}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="tr-proyectos-enlace tr-aparece">
            <a className="tr-boton tr-boton-borde" href={rutaProyectos()} onClick={(evento) => irConTelon(evento, "#0A0A0C")}>{C.comun.todosProyectos}</a>
          </div>
        </section>

        <section className="tr-contacto" id="contacto" data-numero="" data-nombre={T.contacto.nombre} data-menu="#contacto">
          <p className="tr-parada" data-ancla="si">{T.contacto.nombre}</p>
          <h2 className="tr-titulo">{T.contacto.titulo}</h2>
          <p className="tr-texto tr-aparece">{T.contacto.texto}</p>
          <FormularioContacto />
          <div className="tr-calendario">
            <PlusaCalendar locale={IDIOMA} />
          </div>
        </section>
      </main>
      <PieLegal />
      <Medicion />
      {ampliada && <Visor imagen={ampliada} alCerrar={setAmpliada} />}
    </div>
  );
}
