import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type MouseEvent as EventoRaton, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { CustomEase } from "gsap/CustomEase";
import { RUTA_IDEAS } from "./rutaIdeas";
import { CIFRAS_BERMEO, METRICAS_BIDE, METRICAS_GAS, PAPELES, PIEZAS_PLUSA, SERVICIOS } from "./historia";
import { Anuncio } from "./Anuncio";
import { APARICIONES, ETIQUETAS_TIPO, formatearFecha } from "./medios";
import PlusaCalendar from "../components/PlusaCalendar";
import { IDIOMA, IDIOMAS, NOMBRES_IDIOMA, T, type Idioma } from "./textos";
import { EnDirecto, LETRAS_YG, Medicion, MetricasVivas, PieLegal, PruebasPortada, Visor, esperarDatosPortada, etiquetaAmpliar, inclinarFotos, irConTelon, type Imagen } from "./piezas";
import { C, COLORES_CASO, rutaCaso, rutaInicio, rutaProyectos, type ClaveCaso } from "./casos/casos";

gsap.registerPlugin(ScrollTrigger, SplitText, MorphSVGPlugin, CustomEase);
ScrollTrigger.config({ ignoreMobileResize: true });
CustomEase.create("plusa", "M0,0 C0.42,0 0.2,1 1,1");
gsap.defaults({ lazy: false });

const ANGULOS_TOUR = [
  { y: -6, x: 2 },
  { y: 7, x: -2 },
  { y: -7, x: 2 },
  { y: 5, x: -1 },
];

const INICIOS = T.p1.inicios;

type Paso = { img: string; img2?: string; etiqueta: string; titulo: string; texto: string; dato: string; largo?: boolean; redes?: number };

// El paso de las 7 redes se resume en el de las 16: menos scroll sin perder la historia.
const PASOS: Paso[] = [
  { img: "/img/trayecto/bizkaibus-primera.webp", redes: 1 },
  { img: "/img/trayecto/bide-05.webp", redes: 16, largo: true },
  { img: "/img/trayecto/bide-01.webp", img2: "/img/trayecto/bide-03.webp" },
  { img: "" },
].map((datos, i) => {
  const original = [0, 2, 3, 4][i];
  const textos = T.p5.pasos[original];
  return { ...datos, ...textos, etiqueta: textos.etiqueta.replace(/^\d+/, String(i + 1).padStart(2, "0")) };
});



const PUNTOS = ["urduliz", "romo", "bilbao", "txurdinaga", "zornotza", "elantxobe"].map((clave, i) => ({ clave, ...T.puntos[i] }));

const ORDEN_ETIQUETAS: Record<string, number[][]> = {
  urduliz: [[0, -1], [1, -1], [-1, -1], [1, 0], [1, 1]],
  romo: [[1, 0], [1, -0.5], [1, 1], [1, -1], [0, 1], [-1, 1], [-1, 0], [0, -1]],
  bilbao: [[-1, 1], [-1, 0], [0, 1], [-1, -1], [1, 1]],
  txurdinaga: [[1, -1], [0, -1], [1, 1], [-1, -1], [0, 1]],
  zornotza: [[-1, -1], [1, 1], [0, 1], [-1, 1], [1, -1], [1, 0], [-1, 0]],
  elantxobe: [[-1, 0], [-1, 1], [-1, -1], [0, 1], [1, 1]],
};

// Tras las posiciones preferidas de cada etiqueta se prueban todas las demás, por si en pantallas
// estrechas ninguna preferida queda libre de la línea o de otras etiquetas.
// sx fraccionario (0.8) = bajo/sobre el punto pero desplazado hacia ese lado.
const DIRECCIONES_ETIQUETA = [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [-1, -1], [1, 1], [-1, 1], [0.8, 1], [-0.8, 1], [0.8, -1], [-0.8, -1]];

const ORDEN_DETRAS: Record<string, number[][]> = {
  elantxobe: [[-1, -1], [-1, 0], [-1, 1], [0, 1], [1, 1]],
};

const FAMILIA: { caso?: ClaveCaso; nombre: string; color: string }[] = [
  { caso: "bideplus", nombre: "Bide+", color: "#3FB68B" },
  { caso: "gasolinera-plus", nombre: "Gasolinera+", color: "#FF7A1A" },
  { nombre: "Gastro+", color: "#E2577C" },
  { nombre: "Gastro+ Business", color: "#FFFFFF" },
];

type OpcionMenu = { destino: string; texto: string; telon?: string };

const SUBMENUS: Record<string, OpcionMenu[]> = {
  "#parada-5": [
    { destino: "#parada-5", texto: "Bide+" },
    { destino: "#gasolinera", texto: "Gasolinera+" },
    { destino: "#parada-6", texto: T.submenu.plusa },
    { destino: "#parada-3", texto: "Galdutakoak" },
    { destino: rutaCaso("ygarchive"), texto: "YGArchive", telon: COLORES_CASO["ygarchive"] },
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

// Los más vistos en Zenodo (95 y 61 visitas a 22/12/2026): informe técnico de predicción y evaluación emparejada.
const PAPELES_DESTACADOS = PAPELES.filter((papel) => ["10.5281/zenodo.24041572", "10.5281/zenodo.24286027"].includes(papel.doi));

const MENU = ["#parada-1", "#parada-5", "#parada-7", "#parada-8"].map((destino, i) => ({ destino, texto: T.menu[i] }));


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

function Recorrido({ pasos, clase, dorso, boton, enlace, botonClase, extra, cuenta, saltar }: { pasos: Paso[]; clase: string; dorso: ReactNode; boton: string; enlace: string; botonClase: string; extra?: ReactNode; cuenta?: boolean; saltar?: { texto: string; destino: string } }) {
  return (
    <>
    <div className={`tr-tour ${clase}`}>
      <div className="tr-tour-escenario">
        <div className="tr-tour-aura" aria-hidden="true" />
        <div className="tr-tarjeta">
          <div className="tr-cara tr-cara-frente">
            <div className="tr-reflejo" aria-hidden="true" />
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
      <div className="tr-tour-movil-controles">
        <div className="tr-tour-pildoras" role="group" aria-label={T.cabecera.secciones}>
          {pasos.map((paso, i) => (
            <button key={paso.etiqueta} type="button" aria-pressed={i === 0} data-tour-ir={i}>
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
        <div className="tr-tour-flechas">
          <span className="tr-tour-movil-indicador">{`01 / ${String(pasos.length).padStart(2, "0")}`}</span>
          <div className="tr-tour-flechas-grupo">
            <button type="button" data-tour-dir="-1" aria-label="Anterior" disabled>←</button>
            <button type="button" data-tour-dir="1" aria-label="Siguiente">→</button>
          </div>
        </div>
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
      {saltar && (
        <a className="tr-tour-saltar" href={saltar.destino}>{saltar.texto} ↓</a>
      )}
      <div className="tr-tour-barra" aria-label="Pasos">
        {pasos.map((paso, i) => (
          <button key={paso.etiqueta} type="button" data-tour-barra-ir={i} aria-label={paso.etiqueta}>
            <span><i /></span>
          </button>
        ))}
      </div>
    </div>
    {extra && <div className="tr-tour-extra">{extra}</div>}
    </>
  );
}

export default function Trayecto() {
  const raiz = useRef<HTMLDivElement>(null);
  const crecimientoRef = useRef<HTMLDivElement>(null);
  const introFolletoRef = useRef<gsap.core.Timeline | null>(null);
  const folletoAnimadoRef = useRef(false);
  const enCrecimientoRef = useRef(false);
  const proyectoCrecimientoRef = useRef<0 | 1>(0);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [ampliada, setAmpliada] = useState<Imagen | null>(null);
  const [proyectoCrecimiento, setProyectoCrecimiento] = useState<0 | 1>(0);
  const [caraFolleto, setCaraFolleto] = useState<"portada" | "contraportada" | "interior">("portada");

  const cambiarProyectoCrecimiento = (indice: 0 | 1, ajustarScroll: boolean) => {
    setProyectoCrecimiento(indice);
    if (ajustarScroll && crecimientoRef.current) {
      const caja = crecimientoRef.current.getBoundingClientRect();
      if (caja.top < 84 || caja.top > window.innerHeight * 0.65) {
        const destinoY = caja.top + window.scrollY - 96;
        let comportamiento: ScrollBehavior = "auto";
        if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
          comportamiento = "smooth";
        }
        window.scrollTo({ top: Math.max(0, destinoY), behavior: comportamiento });
      }
    }
  };

  useEffect(() => {
    if (window.location.hash === "#parada-3") {
      setProyectoCrecimiento(1);
    }
  }, []);

  useEffect(() => {
    proyectoCrecimientoRef.current = proyectoCrecimiento;
    const cab = raiz.current?.querySelector(".tr-cab");
    if (cab) {
      cab.classList.toggle("en-bermeo", enCrecimientoRef.current && proyectoCrecimiento === 1);
    }
    const idFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const contenedor = crecimientoRef.current;
    if (!contenedor) {
      return () => window.cancelAnimationFrame(idFrame);
    }
    const conMovimiento = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (proyectoCrecimiento === 1) {
      const panelDer = contenedor.querySelector(".tr-panel-der") as HTMLElement | null;
      const panelIzq = contenedor.querySelector(".tr-panel-izq") as HTMLElement | null;
      const triptico = contenedor.querySelector(".tr-triptico") as HTMLElement | null;
      if (panelDer && panelIzq && triptico) {
        if (!folletoAnimadoRef.current && conMovimiento) {
          folletoAnimadoRef.current = true;
          gsap.set(panelDer, { rotationY: -180, z: 3 });
          gsap.set(panelIzq, { rotationY: 180, z: 1 });
          gsap.set(triptico, { scale: 1.06 });
          setCaraFolleto("portada");
          const tl = gsap.timeline();
          tl.to(triptico, { scale: 1, duration: 0.65, ease: "power2.inOut" }, 0.35);
          tl.to(panelDer, { rotationY: 0, z: 0, duration: 0.8, ease: "power3.inOut", onStart: () => setCaraFolleto("contraportada") }, 0.35);
          tl.to(panelIzq, { rotationY: 0, z: 0, duration: 0.8, ease: "power3.inOut", onStart: () => setCaraFolleto("interior") }, 1.35);
          introFolletoRef.current = tl;
        }
      }
      if (conMovimiento) {
        gsap.utils.toArray<HTMLElement>(".tr-cifra", contenedor).forEach((cifra) => {
          const numero = cifra.querySelector(".tr-cifra-num") as HTMLElement | null;
          const meta = Number(cifra.dataset.valor);
          if (!numero || !Number.isFinite(meta)) {
            return;
          }
          const cuenta = { n: 0 };
          numero.textContent = "0";
          gsap.to(cuenta, {
            n: meta,
            duration: 0.9,
            ease: "power3.out",
            onUpdate: () => {
              numero.textContent = String(Math.round(cuenta.n));
            },
            onComplete: () => {
              numero.textContent = String(meta);
            },
          });
        });
      }
    }
    return () => {
      window.cancelAnimationFrame(idFrame);
    };
  }, [proyectoCrecimiento]);

  const elegirCaraFolleto = (cara: "portada" | "contraportada" | "interior") => {
    if (introFolletoRef.current) {
      introFolletoRef.current.kill();
      introFolletoRef.current = null;
    }
    folletoAnimadoRef.current = true;
    setCaraFolleto(cara);
    const contenedor = crecimientoRef.current;
    if (!contenedor) {
      return;
    }
    const panelDer = contenedor.querySelector(".tr-panel-der") as HTMLElement | null;
    const panelIzq = contenedor.querySelector(".tr-panel-izq") as HTMLElement | null;
    const triptico = contenedor.querySelector(".tr-triptico") as HTMLElement | null;
    if (!panelDer || !panelIzq || !triptico) {
      return;
    }
    let dur = 0.72;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      dur = 0;
    }
    if (cara === "portada") {
      gsap.to(panelDer, { rotationY: -180, z: 4, duration: dur, ease: "power3.inOut", overwrite: true });
      gsap.to(panelIzq, { rotationY: 180, z: 1, duration: dur, ease: "power3.inOut", overwrite: true });
      gsap.to(triptico, { scale: 1.06, duration: dur, ease: "power3.inOut", overwrite: true });
    } else if (cara === "contraportada") {
      gsap.to(panelDer, { rotationY: -180, z: 0, duration: dur, ease: "power3.inOut", overwrite: true });
      gsap.to(panelIzq, { rotationY: 180, z: 4, duration: dur, ease: "power3.inOut", overwrite: true });
      gsap.to(triptico, { scale: 1.06, duration: dur, ease: "power3.inOut", overwrite: true });
    } else {
      gsap.to(panelDer, { rotationY: 0, z: 0, duration: dur, ease: "power3.inOut", overwrite: true });
      gsap.to(panelIzq, { rotationY: 0, z: 0, duration: dur, ease: "power3.inOut", overwrite: true });
      gsap.to(triptico, { scale: 1, duration: dur, ease: "power3.inOut", overwrite: true });
    }
  };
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
    const cabecera = el.querySelector(".tr-cab") as HTMLElement;
    const botonSubir = el.querySelector(".tr-subir") as HTMLButtonElement | null;
    const via = el.querySelector(".tr-via") as HTMLElement;
    const base = el.querySelector(".tr-via-base") as HTMLElement;
    const traza = el.querySelector(".tr-via-traza") as HTMLElement;
    const obras = el.querySelector(".tr-via-obras") as HTMLElement;
    const punto = el.querySelector(".tr-punto") as HTMLElement;
    const portada = el.querySelector(".tr-portada") as HTMLElement;
    const mapa = el.querySelector(".tr-mapa") as SVGSVGElement;
    const fantasma = el.querySelector(".tr-ruta-fantasma") as SVGPathElement;
    const rutaHalo = el.querySelector(".tr-ruta-halo") as SVGPathElement;
    const ruta = el.querySelector(".tr-ruta") as SVGPathElement;
    const morfo = el.querySelector(".tr-ruta-morfo") as SVGPathElement;
    const recta = el.querySelector(".tr-ruta-recta") as SVGPathElement;
    const bola = el.querySelector(".tr-bola") as SVGCircleElement;
    const onda = el.querySelector(".tr-onda") as SVGCircleElement;
    const ondaDos = el.querySelector(".tr-onda-dos") as SVGCircleElement;
    const fondo = el.querySelector(".tr-fondo") as HTMLElement;
    const bideEl = el.querySelector(".tr-bide") as HTMLElement;
    const gasEl = el.querySelector(".tr-gas") as HTMLElement;
    const parada2El = el.querySelector("#parada-2") as HTMLElement;
    const hitosDom = gsap.utils.toArray<HTMLElement>(".tr-hito", el);
    const verde = getComputedStyle(el).getPropertyValue("--bide-fondo").trim();
    const noche = getComputedStyle(el).getPropertyValue("--noche").trim();
    const mezclarFondo = gsap.utils.interpolate(noche, verde);

    const medida = el.querySelector(".tr-medida") as HTMLElement;
    let ancho = medida.clientWidth;
    let alto = medida.clientHeight;
    let viaX = parseFloat(getComputedStyle(el).getPropertyValue("--via-x"));
    const centrado = new URLSearchParams(window.location.search).get("portada") === "centro";
    if (centrado) {
      el.classList.add("tr-centro");
    }
    const detras = false;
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
        x0 = 20;
        x1 = ancho - 20;
        y0 = texto.bottom + 26;
        y1 = alto - 26;
        // La ruta depende del ancho: la altura que sobra se deja libre abajo para las etiquetas
        // (así no se salen de la pantalla) en vez de repartirla arriba, junto a las cifras.
        const sobra = y1 - y0 - (x1 - x0) * RUTA_IDEAS.aspecto;
        y1 -= Math.min(Math.max(sobra - 12, 0), 38);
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
      rutaHalo.setAttribute("d", trazo);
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
        [1, 2.4, 3.8].forEach((distancia) => {
          let preferencias = ORDEN_ETIQUETAS[clave] || [[1, 0]];
          if (detras && ORDEN_DETRAS[clave]) {
            preferencias = ORDEN_DETRAS[clave];
          }
          const restantes = DIRECCIONES_ETIQUETA.filter(([dx, dy]) => !preferencias.some(([sx, sy]) => sx === dx && sy === dy));
          preferencias = [...preferencias, ...restantes];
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
          if (Math.abs(sx) < 1 && sx !== 0) {
            x = px - w / 2 + sx * (w / 2);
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
      el.classList.add("tr-etq-listas");
      const punto = ruta.getPointAtLength(largoRuta * tElantxobe);
      enElantxobe = { x: punto.x, y: punto.y };
      onda.setAttribute("cx", String(enElantxobe.x));
      onda.setAttribute("cy", String(enElantxobe.y));
      ondaDos.setAttribute("cx", String(enElantxobe.x));
      ondaDos.setAttribute("cy", String(enElantxobe.y));
      ruta.style.strokeDasharray = String(largoRuta);
      rutaHalo.style.strokeDasharray = String(largoRuta);
    };
    colocarRuta();
    const viaje = { p: 0 };
    const pintarViaje = () => {
      const sitio = ruta.getPointAtLength(largoRuta * viaje.p);
      bola.setAttribute("cx", String(sitio.x));
      bola.setAttribute("cy", String(sitio.y));
      const desplazamiento = String(largoRuta * (1 - viaje.p));
      ruta.style.strokeDashoffset = desplazamiento;
      rutaHalo.style.strokeDashoffset = desplazamiento;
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

    const estado = {
      ys: [] as number[],
      hitosY: [] as number[],
      yLinea: 0,
      finPin: 0,
      yFin: 0,
      yObra: 0,
      yParada2: 0,
      yBide: 0,
      ySalidaBide: 0,
    };
    const marcas: HTMLElement[] = [];
    let cancelado = false;
    let datosListos = false;
    let saltarAlCerrar = false;
    let lenis: Lenis | null = null;
    let tic: ((tiempo: number) => void) | null = null;
    let introActiva: gsap.core.Timeline | null = null;
    let giroActivo: gsap.core.Tween | null = null;
    let telonActivo: gsap.core.Timeline | null = null;
    let mapaActivo: gsap.core.Timeline | null = null;
    esperarDatosPortada().then(() => {
      datosListos = true;
    });
    const saltarEntrada = () => {
      saltarAlCerrar = true;
      if (introActiva && introActiva.progress() < 1) {
        introActiva.progress(1);
      }
      if (giroActivo && giroActivo.progress() < 1) {
        giroActivo.progress(1);
      }
      if (telonActivo && telonActivo.progress() < 1) {
        telonActivo.progress(1);
      }
      if (mapaActivo && mapaActivo.progress() < 1) {
        mapaActivo.progress(1);
      }
    };
    const acelerarEntrada = () => {
      if (telonActivo && telonActivo.progress() < 1) {
        telonActivo.timeScale(2.8);
      }
      if (mapaActivo && mapaActivo.progress() < 1) {
        mapaActivo.timeScale(4.5);
      }
    };

    let rafPintar = 0;
    let ultimoDeltaPositivo: boolean | null = null;
    let ultimoFactorVerde = -1;
    let ultimoEnBide: boolean | null = null;
    let ultimoSubir: boolean | null = null;
    let ultimoHitoActivo = -2;
    let ultimoPasoParada2: boolean | null = null;
    let ultimasMarcasActivas = -1;

    const pintar = () => {
      rafPintar = 0;
      if (estado.ys.length === 0) {
        return;
      }
      const scrollY = window.scrollY;
      const delta = scrollY - estado.finPin;
      const solido = Math.max(estado.yObra - estado.yLinea, 1);
      let hecho = 0;

      // Relevo exacto sin salto ni zona muerta entre la bola del mapa y el punto de la vía lateral.
      const deltaPositivo = delta > 0;
      if (deltaPositivo) {
        const mezcla = Math.min(delta / Math.max(alto * 0.78, 1), 1);
        const fraccion = 1 - 0.45 * mezcla;
        const objetivo = scrollY + alto * fraccion;
        hecho = Math.min(Math.max(objetivo - estado.yLinea, 0.5), estado.yFin - estado.yLinea);
      }
      if (deltaPositivo !== ultimoDeltaPositivo) {
        ultimoDeltaPositivo = deltaPositivo;
        punto.style.opacity = deltaPositivo ? "1" : "0";
        bola.style.opacity = deltaPositivo ? "0" : "1";
      }

      const yPunto = estado.yLinea + hecho;
      const proporcion = Math.min(Math.max(hecho / solido, 0), 1);
      traza.style.transform = `scaleY(${proporcion.toFixed(5)})`;
      punto.style.transform = `translate3d(0, ${yPunto.toFixed(1)}px, 0)`;

      let marcasActivas = 0;
      for (let i = 0; i < estado.ys.length; i += 1) {
        if (estado.ys[i] <= yPunto + 2) {
          marcasActivas = i + 1;
        }
      }
      if (marcasActivas !== ultimasMarcasActivas) {
        ultimasMarcasActivas = marcasActivas;
        marcas.forEach((marca, i) => {
          marca.classList.toggle("activa", i < marcasActivas);
        });
      }

      // Hitos con 3 estados limpios: próximo, encendido (activo) y recorrido (legible sin desaparecer).
      let hitoActivo = -1;
      for (let i = 0; i < estado.hitosY.length; i += 1) {
        if (estado.hitosY[i] <= yPunto + 16) {
          hitoActivo = i;
        }
      }
      const pasoParada2 = yPunto >= estado.yParada2 - alto * 0.15;
      if (hitoActivo !== ultimoHitoActivo || pasoParada2 !== ultimoPasoParada2) {
        ultimoHitoActivo = hitoActivo;
        ultimoPasoParada2 = pasoParada2;
        hitosDom.forEach((hito, i) => {
          if (i === hitoActivo && !pasoParada2) {
            hito.classList.add("encendido");
            hito.classList.remove("recorrido");
          } else if (i < hitoActivo || (i === hitoActivo && pasoParada2)) {
            hito.classList.remove("encendido");
            hito.classList.add("recorrido");
          } else {
            hito.classList.remove("encendido");
            hito.classList.remove("recorrido");
          }
        });
      }

      // Interpolación cromática única y determinista (noche <-> verde Bide+).
      const tramo = Math.max(alto * 0.5, 1);
      const entradaVerde = Math.min(Math.max((scrollY + alto * 0.72 - estado.yBide) / tramo, 0), 1);
      const salidaVerde = Math.min(Math.max((scrollY + alto * 0.65 - estado.ySalidaBide) / tramo, 0), 1);
      const factorVerde = Math.round(Math.min(Math.max(entradaVerde * (1 - salidaVerde), 0), 1) * 200) / 200;
      if (factorVerde !== ultimoFactorVerde) {
        ultimoFactorVerde = factorVerde;
        fondo.style.backgroundColor = mezclarFondo(factorVerde);
      }
      const enBide = factorVerde > 0.45;
      if (enBide !== ultimoEnBide) {
        ultimoEnBide = enBide;
        cabecera.classList.toggle("en-bide", enBide);
      }
      if (botonSubir) {
        const subir = scrollY > alto * 0.85;
        if (subir !== ultimoSubir) {
          ultimoSubir = subir;
          botonSubir.classList.toggle("visible", subir);
        }
      }
    };

    const pedirPintar = () => {
      if (!rafPintar) {
        rafPintar = window.requestAnimationFrame(pintar);
      }
    };

    const medir = () => {
      if (salida.k > 0) {
        pintarSalida();
      }
      const anclas = gsap.utils.toArray<HTMLElement>("[data-ancla]", el);
      const arriba = el.getBoundingClientRect().top + window.scrollY;
      const primerCapitulo = el.querySelector(".tr-capitulo") as HTMLElement;
      estado.yLinea = primerCapitulo.getBoundingClientRect().top + window.scrollY - arriba;
      estado.finPin = Math.max(estado.yLinea - alto, 0);
      estado.yParada2 = parada2El.getBoundingClientRect().top + window.scrollY - arriba;
      estado.yBide = bideEl.getBoundingClientRect().top + window.scrollY - arriba;
      estado.ySalidaBide = gasEl.getBoundingClientRect().top + window.scrollY - arriba;
      estado.ys = anclas.map((ancla) => {
        const caja = ancla.getBoundingClientRect();
        return caja.top + window.scrollY - arriba + caja.height / 2;
      });
      estado.hitosY = hitosDom.map((hito) => {
        const caja = hito.getBoundingClientRect();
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
      base.style.height = `${Math.max(estado.yObra - estado.yLinea, 0)}px`;
      traza.style.top = `${estado.yLinea}px`;
      traza.style.height = `${Math.max(estado.yObra - estado.yLinea, 0)}px`;
      obras.style.top = `${estado.yObra}px`;
      obras.style.height = `${Math.max(estado.yFin - estado.yObra, 0)}px`;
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
      ultimasMarcasActivas = -1;
      pintar();
    };

    const limpiezas: (() => void)[] = [];
    limpiezas.push(inclinarFotos(el));
    limpiezas.push(etiquetaAmpliar(el));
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

    // Animación mecánica limpia de cabecera: siempre mata tweens previos y jamás corrompe letras.
    const tweensPanel = new WeakMap<HTMLElement, gsap.core.Tween>();
    const escribirPanel = (nodo: HTMLElement, texto: string) => {
      if (nodo.dataset.texto === texto) {
        return;
      }
      nodo.dataset.texto = texto;
      const previo = tweensPanel.get(nodo);
      if (previo) {
        previo.kill();
      }
      nodo.textContent = texto;
      if (!conMovimiento || texto === "") {
        return;
      }
      const nuevo = gsap.fromTo(
        nodo,
        { y: -8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.32, ease: "power3.out", clearProps: "transform,opacity" }
      );
      tweensPanel.set(nodo, nuevo);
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
        cabecera.classList.toggle("en-plusa", seccion?.id === "parada-6");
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
      const crecimientoEl = el.querySelector("#parada-3") as HTMLElement | null;
      if (crecimientoEl) {
        ScrollTrigger.create({
          trigger: crecimientoEl,
          start: "top 58%",
          end: "bottom 38%",
          onToggle: (disparo) => {
            enCrecimientoRef.current = disparo.isActive;
            cabecera.classList.toggle("en-bermeo", disparo.isActive && proyectoCrecimientoRef.current === 1);
          },
        });
      }
      const kmCabecera = el.querySelector(".tr-cab-km") as HTMLElement;
      let kmPintado = 0;
      if (escritorio) {
        kmCabecera.textContent = T.km(0, RUTA_IDEAS.km);
      }
      gsap.fromTo(".tr-progreso", { scaleX: 0 }, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: "max",
          scrub: true,
          onUpdate: escritorio
            ? (disparo) => {
                const km = Math.round(disparo.progress * RUTA_IDEAS.km);
                if (km !== kmPintado) {
                  kmPintado = km;
                  kmCabecera.textContent = T.km(km, RUTA_IDEAS.km);
                }
              }
            : undefined,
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

    const alSubirInicio = () => {
      saltarEntrada();
      document.body.style.overflow = "";
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.1 });
        return;
      }
      let comportamiento: ScrollBehavior = "auto";
      if (conMovimiento) {
        comportamiento = "smooth";
      }
      window.scrollTo({ top: 0, behavior: comportamiento });
    };

    const alPulsarEnlace = (evento: MouseEvent) => {
      const enlace = (evento.target as Element).closest('a[href^="#"]');
      if (!enlace) {
        return;
      }
      const href = enlace.getAttribute("href") as string;
      if (href === "#inicio") {
        evento.preventDefault();
        (enlace as HTMLElement).blur();
        alSubirInicio();
        return;
      }
      if (href === "#parada-3") {
        setProyectoCrecimiento(1);
      }
      if (href === "#parada-2") {
        setProyectoCrecimiento(0);
      }
      const destino = el.querySelector(href) as HTMLElement | null;
      if (!destino) {
        return;
      }
      evento.preventDefault();
      (enlace as HTMLElement).blur();
      saltarEntrada();
      document.body.style.overflow = "";
      let desplazamiento = 0;
      if (href === "#parada-3") {
        desplazamiento = -84;
      }
      if (lenis) {
        lenis.scrollTo(destino, { offset: desplazamiento, duration: 1.5 });
        return;
      }
      let comportamiento: ScrollBehavior = "auto";
      if (conMovimiento) {
        comportamiento = "smooth";
      }
      if (desplazamiento !== 0) {
        const y = Math.max(0, destino.getBoundingClientRect().top + window.scrollY + desplazamiento);
        window.scrollTo({ top: y, behavior: comportamiento });
        return;
      }
      destino.scrollIntoView({ behavior: comportamiento });
    };
    el.addEventListener("click", alPulsarEnlace);
    if (botonSubir) {
      botonSubir.addEventListener("click", alSubirInicio);
      limpiezas.push(() => botonSubir.removeEventListener("click", alSubirInicio));
    }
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

    const acelerarSiScroll = () => {
      if (window.scrollY > 24) {
        acelerarEntrada();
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
        window.addEventListener("scroll", pedirPintar, { passive: true });
        limpiezas.push(() => window.removeEventListener("scroll", pedirPintar));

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
        const circulo = "M1834.8,-73.9a89.9,89.9 0 1,0 179.8,0a89.9,89.9 0 1,0 -179.8,0z";
        const cruz = "M1897.7,-178.9h54v78h78v54h-78v78h-54v-78h-78v-54h78z";
        const escalaFinalVuelo = 18 / Math.max(cajaPunto.width, 1);
        gsap.set(vuelo, {
          x: cajaPunto.left + cajaPunto.width / 2,
          y: cajaPunto.top + cajaPunto.height / 2,
          xPercent: -50,
          yPercent: -50,
          width: cajaPunto.width,
          height: cajaPunto.height,
          scale: 1,
          autoAlpha: 0,
        });

        let salidaLanzada = false;
        const lanzarSalida = () => {
          if (cancelado || salidaLanzada) {
            return;
          }
          salidaLanzada = true;
          colocarRuta();
          pintarViaje();
          const inicioRuta = ruta.getPointAtLength(0);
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

          ctx.add(() => {
            const salidaEntrada = gsap.timeline({ defaults: { ease: "power3.out" } });
            telonActivo = salidaEntrada;
            salidaEntrada.to(puntoEntrada, { scale: 1, svgOrigin: "1924.7 -73.9", duration: 0.18 }, 0);
            salidaEntrada.to(puntoEntrada, { morphSVG: circulo, duration: 0.2, ease: "power2.inOut" }, 0.02);
            salidaEntrada.set(vuelo, { autoAlpha: 1 }, 0.24);
            salidaEntrada.set(puntoEntrada, { autoAlpha: 0 }, 0.24);
            salidaEntrada.to(vuelo, { x: () => destinoVuelo().x, duration: 0.72, ease: "power3.inOut" }, 0.24);
            salidaEntrada.to(vuelo, { y: () => destinoVuelo().y, duration: 0.72, ease: "power2.in" }, 0.24);
            salidaEntrada.to(vuelo, { scale: escalaFinalVuelo, duration: 0.72, ease: "power3.inOut" }, 0.24);
            salidaEntrada.to(logoEntrada, {
              x: cajaCabecera.left - cajaLogo.left,
              y: cajaCabecera.top - cajaLogo.top,
              scale: cajaCabecera.width / cajaLogo.width,
              transformOrigin: "0 0",
              duration: 0.72,
              ease: "power3.inOut",
            }, 0.24);
            salidaEntrada.to(capaEntrada, { backgroundColor: "rgba(10, 10, 12, 0)", duration: 0.65, ease: "power2.out" }, 0.32);
            salidaEntrada.set(logoCabecera, { autoAlpha: 1 }, 0.96);
            salidaEntrada.set(capaEntrada, { autoAlpha: 0 }, 0.96);
            salidaEntrada.set(vuelo, { autoAlpha: 0 }, 0.96);
            salidaEntrada.set([bola, punto], { visibility: "visible" }, 0.96);
            salidaEntrada.to(".tr-cab .tr-menu, .tr-cab .tr-idiomas, .tr-cab-accion", { autoAlpha: 1, duration: 0.5, stagger: 0.04 }, 0.88);

            if (volverA > 0) {
              viaje.p = tElantxobe;
              pintarViaje();
            } else {
              const tlMapa = gsap.timeline({ delay: 0.92, defaults: { ease: "power3.out" } });
              mapaActivo = tlMapa;
              tlMapa.from(fantasma, { opacity: 0, duration: 0.9 }, 0);
              tlMapa.fromTo(
                ".tr-nombre-visible",
                { clipPath: "inset(-12% 100% -28% 0%)", x: -32 },
                { clipPath: "inset(-12% 0% -28% 0%)", x: 0, duration: 1.0, stagger: 0.14, ease: "expo.out" },
                0.04
              );
              tlMapa.from(".tr-antetitulo, .tr-subtitulo, .tr-lema, .tr-portada .tr-acciones, .tr-portada-enlaces, .tr-pruebas", {
                autoAlpha: 0,
                y: 16,
                duration: 0.68,
                stagger: 0.08,
              }, 0.18);

              const duracionViaje = escritorio ? 3.2 : 2.6;
              const momento = (t: number) => {
                let u = 1 - Math.cbrt(2 * (1 - t)) / 2;
                if (t < 0.5) {
                  u = Math.cbrt(t / 4);
                }
                return 0.06 + u * duracionViaje;
              };
              tlMapa.to(viaje, { p: tElantxobe, duration: duracionViaje, ease: "power2.inOut", onUpdate: pintarViaje }, 0.06);
              gsap.utils.toArray<HTMLElement>("[data-etiqueta]", el).forEach((etiqueta) => {
                const clave = etiqueta.dataset.etiqueta as keyof typeof RUTA_IDEAS.paradas;
                tlMapa.from(etiqueta, { autoAlpha: 0, y: 10, duration: 0.5, clearProps: "transform" }, momento(RUTA_IDEAS.paradas[clave].t));
              });
              gsap.utils.toArray<SVGCircleElement>("[data-marca]", el).forEach((marca) => {
                const clave = marca.dataset.marca as keyof typeof RUTA_IDEAS.paradas;
                tlMapa.fromTo(
                  marca,
                  { autoAlpha: 0, attr: { r: 0 } },
                  { autoAlpha: 1, attr: { r: Number(marca.getAttribute("r")) }, duration: 0.45, ease: "back.out(2.5)" },
                  momento(RUTA_IDEAS.paradas[clave].t)
                );
              });
              const finViaje = 0.06 + duracionViaje;
              tlMapa.fromTo(onda, { attr: { r: 9 }, opacity: 0.9 }, { attr: { r: 84 }, opacity: 0, duration: 1.4, ease: "power2.out", immediateRender: false }, finViaje);
              tlMapa.fromTo(ondaDos, { attr: { r: 9 }, opacity: 0.6 }, { attr: { r: 130 }, opacity: 0, duration: 1.65, ease: "power2.out", immediateRender: false }, finViaje + 0.14);
            }

            if (saltarAlCerrar) {
              salidaEntrada.progress(1);
              if (mapaActivo) {
                mapaActivo.progress(1);
              }
            }
          });
        };

        const girarCruz = () => {
          if (cancelado) {
            return;
          }
          giroActivo = gsap.to(puntoEntrada, {
            rotation: "+=360",
            svgOrigin: "1924.7 -73.9",
            duration: 0.48,
            ease: "power2.inOut",
            onComplete: () => {
              if (cancelado) {
                return;
              }
              if (!datosListos && !saltarAlCerrar) {
                girarCruz();
              } else {
                lanzarSalida();
              }
            },
          });
        };

        const entrada = gsap.timeline({ defaults: { ease: "power3.out" } });
        introActiva = entrada;
        entrada.set(logoCabecera, { autoAlpha: 0 }, 0);
        entrada.set([bola, punto], { visibility: "hidden" }, 0);
        entrada.set(".tr-cab .tr-menu, .tr-cab .tr-idiomas, .tr-cab-accion", { autoAlpha: 0 }, 0);
        entrada.to(puntoEntrada, { morphSVG: cruz, duration: 0.24, ease: "power2.inOut" }, 0);
        entrada.to(puntoEntrada, { scale: 1.16, svgOrigin: "1924.7 -73.9", duration: 0.22, ease: "power2.out" }, 0.06);
        entrada.call(girarCruz, [], 0.1);

        window.addEventListener("wheel", acelerarEntrada, { passive: true });
        window.addEventListener("scroll", acelerarSiScroll, { passive: true });
        window.addEventListener("keydown", acelerarEntrada);

        if (escritorio) {
          const inicioRecta = 0.2;
          const enderezar = gsap.timeline({
            scrollTrigger: { trigger: portada, start: "top top", end: "+=85%", pin: true, scrub: 0.55, invalidateOnRefresh: true },
          });
          enderezar.fromTo(".tr-portada-texto", { x: 0, autoAlpha: 1 }, { x: -80, autoAlpha: 0, duration: 0.34, ease: "power2.in", immediateRender: false }, 0.02);
          enderezar.fromTo(".tr-mapa-textos", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, immediateRender: false }, inicioRecta - 0.18);
          enderezar.fromTo(".tr-capa-fantasma, .tr-marcas-mapa, .tr-ruta-halo", { opacity: 1 }, { opacity: 0, duration: 0.24, immediateRender: false }, inicioRecta - 0.18);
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
        } else {
          // En móvil: transición GPU ligera sin MorphSVG en scrub para mantener 60fps durante el scroll táctil.
          const salirPortada = gsap.timeline({
            scrollTrigger: { trigger: portada, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
          });
          salirPortada.fromTo(".tr-portada-texto", { y: 0, autoAlpha: 1 }, { y: -36, autoAlpha: 0, duration: 0.38, ease: "power2.in", immediateRender: false }, 0);
          salirPortada.fromTo(".tr-mapa-textos, .tr-mapa-trazo", { opacity: 1 }, { opacity: 0, duration: 0.42, ease: "none", immediateRender: false }, 0.08);
          salirPortada.to(salida, { k: 1, duration: 0.85, ease: "power2.inOut", onUpdate: pintarSalida }, 0.1);
          salirPortada.to({}, { duration: 0.05 });
        }
      });

        const pasosMontaje = [() => {
          if (!escritorio) {
            const retratos = gsap.utils.toArray<HTMLElement>(".tr-retrato", el);
            gsap.from(retratos, {
              autoAlpha: 0,
              y: 26,
              duration: 0.72,
              stagger: 0.14,
              ease: "power3.out",
              scrollTrigger: { trigger: ".tr-retratos", start: "top 88%", once: true },
            });
          }

          const giro = el.querySelector(".tr-giro") as HTMLElement;
          if (escritorio) {
            const palabras = SplitText.create(".tr-giro-frase", { type: "words", aria: "none" });
            const giroTl = gsap.timeline({
              scrollTrigger: { trigger: giro, start: "top top", end: "+=28%", pin: true, scrub: 0.5, invalidateOnRefresh: true },
            });
            giroTl.fromTo(".tr-giro-foco", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1.04, duration: 1.0, ease: "none" }, 0);
            giroTl.fromTo(palabras.words, { opacity: 0.5, y: 14 }, { opacity: 1, y: 0, stagger: 0.075, duration: 0.42, ease: "power2.out" }, 0.04);
            giroTl.fromTo(".tr-giro-regla", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.out" }, ">-0.1");
            giroTl.from(".tr-giro-nota", { autoAlpha: 0, y: 20, duration: 0.5, ease: "power2.out" }, ">-0.25");
            giroTl.to({}, { duration: 0.2 });
          } else {
            const palabras = SplitText.create(".tr-giro-frase", { type: "words", aria: "none" });
            const giroMovil = gsap.timeline({
              scrollTrigger: { trigger: giro, start: "top 86%", once: true },
            });
            giroMovil.fromTo(".tr-giro-foco", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.65, ease: "power2.out" }, 0);
            giroMovil.fromTo(palabras.words, { opacity: 0.5, y: 12 }, { opacity: 1, y: 0, stagger: 0.028, duration: 0.36, ease: "power3.out" }, 0.04);
            giroMovil.fromTo(".tr-giro-regla", { scaleX: 0 }, { scaleX: 1, duration: 0.48, ease: "power3.out" }, 0.32);
            giroMovil.from(".tr-giro-nota", { autoAlpha: 0, y: 14, duration: 0.45, ease: "power3.out" }, 0.42);
          }

          const pantallaZalbi = el.querySelector(".tr-navegador-pantalla") as HTMLElement | null;
          const imagenZalbi = el.querySelector(".tr-navegador-img") as HTMLElement | null;
          if (pantallaZalbi && imagenZalbi) {
            if (escritorio) {
              gsap.fromTo(imagenZalbi, { y: 0 }, {
                y: () => Math.min(0, pantallaZalbi.offsetHeight - imagenZalbi.offsetHeight),
                ease: "none",
                scrollTrigger: { trigger: pantallaZalbi, start: "top 85%", end: "center 35%", scrub: true, invalidateOnRefresh: true },
              });
            } else {
              gsap.from(pantallaZalbi, {
                autoAlpha: 0,
                y: 22,
                duration: 0.7,
                ease: "power3.out",
                scrollTrigger: { trigger: pantallaZalbi, start: "top 88%", once: true },
              });
            }
          }
        }, () => {
        gsap.utils.toArray<HTMLElement>(".tr-tour", el).forEach((tour) => {
          const escenario = tour.querySelector(".tr-tour-escenario") as HTMLElement;
          const tarjeta = tour.querySelector(".tr-tarjeta") as HTMLElement;
          const reflejo = tour.querySelector(".tr-reflejo") as HTMLElement;
          const imagenes = gsap.utils.toArray<HTMLElement>(".tr-tour-img", tour);
          const pasos = gsap.utils.toArray<HTMLElement>(".tr-paso", tour);
          const segmentos = gsap.utils.toArray<HTMLElement>(".tr-tour-barra i", tour);
          const botonesBarra = gsap.utils.toArray<HTMLButtonElement>("[data-tour-barra-ir]", tour);
          const botonesMovil = gsap.utils.toArray<HTMLButtonElement>("[data-tour-ir]", tour);
          const indicadorMovil = tour.querySelector(".tr-tour-movil-indicador") as HTMLElement | null;
          const btnAnt = tour.querySelector('[data-tour-dir="-1"]') as HTMLButtonElement | null;
          const btnSig = tour.querySelector('[data-tour-dir="1"]') as HTMLButtonElement | null;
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

          imagenes.forEach((img, idx) => {
            img.style.zIndex = String(idx + 1);
            if (idx === 0) {
              gsap.set(img, { autoAlpha: 1, clipPath: escritorio ? "inset(0% 0% 0% 0%)" : "none", scale: 1, yPercent: 0 });
            } else {
              gsap.set(img, {
                autoAlpha: escritorio ? 1 : 0,
                clipPath: escritorio ? "inset(100% 0% 0% 0%)" : "none",
                scale: 1.04,
                yPercent: 0,
              });
            }
          });
          gsap.set(tarjeta, { rotationY: ANGULOS_TOUR[0].y, rotationX: ANGULOS_TOUR[0].x });
          gsap.set(pasos, { autoAlpha: 0, y: 30 });
          gsap.set(pasos[0], { autoAlpha: 1, y: 0 });
          gsap.set(segmentos, { scaleX: 0 });
          gsap.set(segmentos[0], { scaleX: 1 });

          if (!escritorio) {
            // En móvil: escenario interactivo táctil (swipe + píldoras + flechas), cero trampa de scroll vertical.
            let pasoActual = 0;
            let inicioToqueX = 0;
            let inicioToqueY = 0;
            const totalPasos = pasos.length;

            const irAPasoMovil = (destino: number) => {
              const clamped = Math.max(0, Math.min(totalPasos - 1, destino));
              if (clamped === pasoActual) {
                return;
              }
              const anterior = pasoActual;
              pasoActual = clamped;

              botonesMovil.forEach((b, idx) => {
                b.setAttribute("aria-pressed", String(idx === clamped));
              });
              if (indicadorMovil) {
                indicadorMovil.textContent = `${String(clamped + 1).padStart(2, "0")} / ${String(totalPasos).padStart(2, "0")}`;
              }
              if (btnAnt) {
                btnAnt.disabled = clamped === 0;
              }
              if (btnSig) {
                btnSig.disabled = clamped === totalPasos - 1;
              }

              gsap.to(pasos[anterior], { autoAlpha: 0, y: -18, duration: 0.22, ease: "power2.in", overwrite: true });
              gsap.fromTo(pasos[clamped], { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.36, delay: 0.12, ease: "power3.out", overwrite: true });

              const esUltimo = clamped >= imagenes.length;
              if (par) {
                const sigPar = imagenPar(clamped);
                if (sigPar) {
                  gsap.set(imagenesPar, { autoAlpha: 0 });
                  gsap.set(sigPar, { autoAlpha: 1 });
                  gsap.to(par, { ...parVisible, duration: 0.45, ease: "power3.out", overwrite: true });
                } else {
                  gsap.to(par, { ...parOculto, duration: 0.25, ease: "power2.in", overwrite: true });
                }
              }

              if (!esUltimo) {
                const ang = ANGULOS_TOUR[clamped % ANGULOS_TOUR.length];
                gsap.to(tarjeta, { rotationY: ang.y, rotationX: ang.x, duration: 0.62, ease: "power3.out", overwrite: true });
                gsap.fromTo(reflejo, { xPercent: -120, opacity: 0.85 }, { xPercent: 140, opacity: 0, duration: 0.65, ease: "power2.inOut", overwrite: true });
                imagenes.forEach((img, idx) => {
                  if (idx === clamped) {
                    gsap.to(img, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", overwrite: true });
                  } else {
                    gsap.to(img, { autoAlpha: 0, scale: 1.03, duration: 0.3, ease: "power2.out", overwrite: true });
                  }
                });
                if (imagenes[clamped].dataset.largo === "si") {
                  gsap.fromTo(imagenes[clamped], { yPercent: 0 }, { yPercent: -52, duration: 3.4, delay: 0.5, ease: "power1.inOut", overwrite: "auto" });
                } else {
                  imagenes.forEach((img) => {
                    if (img.dataset.largo === "si") {
                      gsap.set(img, { yPercent: 0 });
                    }
                  });
                }
              } else {
                gsap.to(tarjeta, { rotationY: -180, rotationX: 0, duration: 0.72, ease: "power3.inOut", overwrite: true });
              }
            };

            const alClickMovil = (ev: MouseEvent) => {
              const target = ev.target as Element;
              const pill = target.closest("[data-tour-ir]") as HTMLElement | null;
              if (pill) {
                irAPasoMovil(Number(pill.dataset.tourIr));
                return;
              }
              const dir = target.closest("[data-tour-dir]") as HTMLElement | null;
              if (dir) {
                irAPasoMovil(pasoActual + Number(dir.dataset.tourDir));
              }
            };
            const alIniciarToque = (ev: TouchEvent) => {
              if (ev.touches.length === 1) {
                inicioToqueX = ev.touches[0].clientX;
                inicioToqueY = ev.touches[0].clientY;
              }
            };
            const alSoltarToque = (ev: TouchEvent) => {
              if (ev.changedTouches.length !== 1) {
                return;
              }
              const dx = ev.changedTouches[0].clientX - inicioToqueX;
              const dy = ev.changedTouches[0].clientY - inicioToqueY;
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                if (dx < 0) {
                  irAPasoMovil(pasoActual + 1);
                } else {
                  irAPasoMovil(pasoActual - 1);
                }
              }
            };
            tour.addEventListener("click", alClickMovil);
            escenario.addEventListener("touchstart", alIniciarToque, { passive: true });
            escenario.addEventListener("touchend", alSoltarToque, { passive: true });
            limpiezas.push(() => {
              tour.removeEventListener("click", alClickMovil);
              escenario.removeEventListener("touchstart", alIniciarToque);
              escenario.removeEventListener("touchend", alSoltarToque);
            });
            return;
          }

          // En escritorio: recorrido 3D cinematográfico por scroll (cortina vertical + brillo + inclinación + giro 180° final).
          const marcasPasos: number[] = [0];
          const recorridoTour = gsap.timeline({
            scrollTrigger: { trigger: tour, start: "top top", end: `+=${pasos.length * 24}%`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
          });
          recorridoTour.to({}, { duration: 0.5 });

          pasos.forEach((paso, k) => {
            if (k === 0) {
              return;
            }
            const inicio = recorridoTour.duration();
            const esUltimo = k >= imagenes.length;

            recorridoTour.to(pasos[k - 1], { autoAlpha: 0, y: -24, duration: 0.25, ease: "power2.in" }, inicio);
            recorridoTour.fromTo(paso, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.38, ease: "power3.out", immediateRender: false }, inicio + 0.18);
            recorridoTour.to(segmentos[k], { scaleX: 1, duration: 0.5, ease: "none" }, inicio + 0.12);

            if (par && imagenPar(k - 1)) {
              recorridoTour.to(par, { ...parOculto, duration: 0.28, ease: "power2.in" }, inicio);
            }
            const siguientePar = imagenPar(k);
            if (par && siguientePar) {
              recorridoTour.set(imagenesPar, { autoAlpha: 0 }, inicio + 0.28);
              recorridoTour.set(siguientePar, { autoAlpha: 1 }, inicio + 0.28);
              recorridoTour.fromTo(par, parOculto, { ...parVisible, duration: 0.45, ease: "power3.out", immediateRender: false }, inicio + 0.32);
            }

            if (cuenta) {
              const redes = Number(paso.dataset.redes || 0);
              if (redes > 0) {
                recorridoTour.to(valorCuenta, { n: redes, duration: 0.55, ease: "power2.inOut", onUpdate: escribirCuenta }, inicio + 0.12);
              }
              if (redes === 0 && !cuentaOculta) {
                cuentaOculta = true;
                recorridoTour.to(cuenta, { autoAlpha: 0, y: -24, duration: 0.32, ease: "power2.in" }, inicio + 0.08);
              }
            }

            if (!esUltimo) {
              const ang = ANGULOS_TOUR[k % ANGULOS_TOUR.length];
              recorridoTour.to(imagenes[k], { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.62, ease: "power3.inOut" }, inicio + 0.08);
              recorridoTour.to(imagenes[k - 1], { autoAlpha: 0, duration: 0.16, ease: "none" }, inicio + 0.58);
              recorridoTour.fromTo(reflejo, { xPercent: -120, opacity: 0.85 }, { xPercent: 140, opacity: 0, duration: 0.66, ease: "power2.inOut", immediateRender: false }, inicio + 0.08);
              recorridoTour.to(tarjeta, { rotationY: ang.y, rotationX: ang.x, duration: 0.62, ease: "power2.inOut" }, inicio + 0.08);
              marcasPasos.push(inicio + 0.72);
              if (imagenes[k].dataset.largo === "si") {
                recorridoTour.fromTo(imagenes[k], { yPercent: 0 }, { yPercent: -64, duration: 1.15, ease: "none", immediateRender: false }, inicio + 0.76);
              }
              recorridoTour.to({}, { duration: 0.5 });
            } else {
              recorridoTour.to(tarjeta, { rotationY: -180, rotationX: 0, duration: 0.82, ease: "power3.inOut" }, inicio + 0.08);
              marcasPasos.push(inicio + 0.92);
              recorridoTour.to({}, { duration: 0.55 });
            }
          });

          const totalDur = Math.max(recorridoTour.duration(), 0.01);
          botonesBarra.forEach((btn, idx) => {
            const alSaltar = () => {
              const st = recorridoTour.scrollTrigger;
              if (!st || idx >= marcasPasos.length) {
                return;
              }
              const destinoY = st.start + (st.end - st.start) * (marcasPasos[idx] / totalDur);
              if (lenis) {
                lenis.scrollTo(destinoY, { duration: 1.0 });
                return;
              }
              window.scrollTo({ top: destinoY, behavior: "smooth" });
            };
            btn.addEventListener("click", alSaltar);
            limpiezas.push(() => btn.removeEventListener("click", alSaltar));
          });

          if (ratonFino) {
            const inclinarY = gsap.quickTo(escenario, "rotationY", { duration: 0.6, ease: "power3.out" });
            const inclinarX = gsap.quickTo(escenario, "rotationX", { duration: 0.6, ease: "power3.out" });
            const alMoverEscena = (ev: MouseEvent) => {
              const caja = tour.getBoundingClientRect();
              const nx = ((ev.clientX - caja.left) / Math.max(caja.width, 1) - 0.5) * 2;
              const ny = ((ev.clientY - caja.top) / Math.max(caja.height, 1) - 0.5) * 2;
              inclinarY(nx * 5);
              inclinarX(-ny * 4);
            };
            const alSalirEscena = () => {
              inclinarY(0);
              inclinarX(0);
            };
            tour.addEventListener("mousemove", alMoverEscena);
            tour.addEventListener("mouseleave", alSalirEscena);
            limpiezas.push(() => {
              tour.removeEventListener("mousemove", alMoverEscena);
              tour.removeEventListener("mouseleave", alSalirEscena);
            });
          }
        });
      }, () => {
        const papeles = el.querySelector(".tr-papeles") as HTMLElement;
        const fichas = gsap.utils.toArray<HTMLElement>(".tr-papel", papeles);
        if (escritorio) {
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
        } else {
          fichas.forEach((ficha, k) => {
            let angulo = -2.2;
            if (k % 2 === 1) {
              angulo = 2.2;
            }
            gsap.from(ficha, {
              autoAlpha: 0,
              y: 28,
              rotation: angulo,
              duration: 0.68,
              ease: "power3.out",
              scrollTrigger: { trigger: ficha, start: "top 90%", once: true },
            });
          });
        }

        montarPlusa(true);
      }, () => {
        gsap.utils.toArray<HTMLElement>(".tr-titulo, .tr-remate, .tr-caso-titulo").forEach((titulo) => {
          if (!titulo.offsetParent) {
            return;
          }
          if (escritorio) {
            const partido = SplitText.create(titulo, { type: "lines", mask: "lines", aria: "none" });
            gsap.from(partido.lines, {
              yPercent: 110,
              duration: 0.8,
              stagger: 0.07,
              ease: "power4.out",
              scrollTrigger: { trigger: titulo, start: "top 90%", once: true },
            });
          } else {
            gsap.from(titulo, {
              autoAlpha: 0,
              y: 26,
              duration: 0.68,
              ease: "power3.out",
              scrollTrigger: { trigger: titulo, start: "top 90%", once: true },
            });
          }
        });

        gsap.utils.toArray<HTMLElement>(".tr-aparece").forEach((bloque) => {
          gsap.from(bloque, {
            autoAlpha: 0,
            y: 24,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: { trigger: bloque, start: "top 92%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>(".tr-servicio").forEach((servicio) => {
          ScrollTrigger.create({ trigger: servicio, start: "top 58%", end: "bottom 42%", toggleClass: "encendido" });
        });

        gsap.utils.toArray<HTMLElement>(".tr-parada").forEach((rotulo) => {
          ScrollTrigger.create({
            trigger: rotulo,
            start: "center 58%",
            onEnter: () => rotulo.classList.add("llegada"),
            onLeaveBack: () => rotulo.classList.remove("llegada"),
          });
        });

        marcarPosicion();
      }];

      const terminar = () => {
        ScrollTrigger.addEventListener("refreshInit", recolocar);
        ScrollTrigger.addEventListener("refresh", medir);
        // Las cifras de la portada llegan después (visitas en vivo) y cambian la altura del bloque:
        // las etiquetas del mapa se recolocan para no pisarlas.
        const contenidoPortada = el.querySelector(".tr-portada-contenido") as HTMLElement;
        let alturaPortada = contenidoPortada.offsetHeight;
        const vigilaPortada = new ResizeObserver(() => {
          if (contenidoPortada.offsetHeight === alturaPortada) {
            return;
          }
          alturaPortada = contenidoPortada.offsetHeight;
          recolocar();
        });
        vigilaPortada.observe(contenidoPortada);
        limpiezas.push(() => vigilaPortada.disconnect());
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
      if (giroActivo) {
        giroActivo.kill();
      }
      if (rafPintar) {
        window.cancelAnimationFrame(rafPintar);
      }
      window.removeEventListener("wheel", acelerarEntrada);
      window.removeEventListener("scroll", acelerarSiScroll);
      window.removeEventListener("keydown", acelerarEntrada);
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

  let numeroServicios = 8;
  if (APARICIONES.length > 0) {
    numeroServicios = 9;
  }
  let clasePistaCrecimiento = "";
  if (proyectoCrecimiento === 1) {
    clasePistaCrecimiento = "tr-crecimiento-activo-2";
  }

  return (
    <div className="tr" ref={raiz}>
      <div className="tr-fondo" aria-hidden="true" />
      <div className="tr-luz" aria-hidden="true" />
      <div className="tr-grano" aria-hidden="true" />
      <div className="tr-medida" aria-hidden="true" />

      <div className="tr-entrada" aria-hidden="true">
        <svg className="tr-entrada-logo" viewBox="-87.8 -859.8 2196.3 969.7">
          <path fill="#F5F3EE" d={LETRAS_YG} />
          <path className="tr-entrada-punto" fill="#D5C6B1" d="M1834.8,-73.9a89.9,89.9 0 1,0 179.8,0a89.9,89.9 0 1,0 -179.8,0z" />
        </svg>
      </div>
      <div className="tr-vuelo" aria-hidden="true" />

      <header className="tr-cab">
        <a className="tr-logo" href="#inicio" aria-label={T.cabecera.inicio}>
          <svg viewBox="-87.8 -859.8 2196.3 969.7" aria-hidden="true">
            <path fill="#F5F3EE" d={LETRAS_YG} />
            <circle className="tr-logo-punto" cx="1924.7" cy="-73.9" r="89.9" fill="#D5C6B1" />
            <g className="tr-logo-quesitos" transform="rotate(-53 1924.7 -73.9)">
              <path fill="#FFFFFF" d="M1924.7,-73.9 L1924.7,-163.8 A89.9,89.9 0 0,1 2014.6,-73.9 Z" />
              <path fill="#FF7A1A" d="M1924.7,-73.9 L2014.6,-73.9 A89.9,89.9 0 0,1 1924.7,16.0 Z" />
              <path fill="#E2577C" d="M1924.7,-73.9 L1924.7,16.0 A89.9,89.9 0 0,1 1834.8,-73.9 Z" />
              <path fill="#3FB68B" d="M1924.7,-73.9 L1834.8,-73.9 A89.9,89.9 0 0,1 1924.7,-163.8 Z" />
            </g>
          </svg>
        </a>
        <p className="tr-cab-parada">
          <span className="tr-cab-numero" />
          <span className="tr-cab-nombre" />
          <span className="tr-cab-km" />
        </p>
        <nav className="tr-menu" aria-label={T.cabecera.secciones}>
          <a className="tr-menu-enlace" href="#inicio">{T.cabecera.home}</a>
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

      <div id="tr-cajon" className={claseCajon} aria-hidden={!menuAbierto} inert={!menuAbierto}>
        <div className="tr-cajon-velo" onClick={() => setMenuAbierto(false)} />
        <div className="tr-cajon-panel" role="dialog" aria-modal={menuAbierto} aria-label={T.cabecera.menu}>
          <div className="tr-cajon-cabeza">
            <span>{T.cabecera.menu}</span>
            <span className="tr-gris">Bilbao</span>
          </div>
          <nav className="tr-cajon-enlaces" aria-label={T.cabecera.menu}>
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
        <section className="tr-portada" id="inicio">
          <div className="tr-portada-escena">
          <svg className="tr-mapa" aria-hidden="true">
            <g className="tr-mapa-trazo">
              <g className="tr-capa-fantasma">
                <path className="tr-ruta-fantasma" />
              </g>
              <path className="tr-ruta-halo" />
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
            <circle className="tr-onda tr-onda-dos" r="9" />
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
            <p className="tr-subtitulo">{T.portada.subtitulo}</p>
            <p className="tr-lema">
              {T.portada.lema} <strong>{T.portada.lemaFuerte}</strong>
            </p>
            <div className="tr-acciones">
              <a className="tr-boton tr-boton-claro" href="#parada-5">{T.portada.verProductos}</a>
              <a className="tr-boton tr-boton-borde" href="#parada-1">{T.portada.leerHistoria}</a>
            </div>
            <p className="tr-portada-enlaces">
              <a href={`/CV_YerayGarrido_${IDIOMA}.pdf`} target="_blank" rel="noopener noreferrer">{T.portada.cv}</a>
              <span className="tr-portada-enlaces-movil" aria-hidden="true">·</span>
              <a className="tr-portada-enlaces-movil" href="#contacto">{T.cabecera.contacto}</a>
            </p>
            <PruebasPortada />
            {APARICIONES.some((item) => item.tipo !== "redes") && (
              <p className="tr-salio-en">
                <span>{T.medios.salioEn}</span>
                {Array.from(new Set(APARICIONES.filter((item) => item.tipo !== "redes").map((item) => item.medio))).slice(0, 3).map((medio) => (
                  <a key={medio} href="#medios">{medio}</a>
                ))}
              </p>
            )}
            </div>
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
                  <a href={rutaCaso("ygarchive")} onClick={(evento) => irConTelon(evento, COLORES_CASO["ygarchive"])}>{T.p1.fotos}</a>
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
            <div className="tr-giro-foco" aria-hidden="true" />
            <p className="tr-giro-contexto">{T.p2.contexto}</p>
            <h2 className="tr-giro-frase">{T.p2.frase}</h2>
            <div className="tr-giro-regla" aria-hidden="true" />
            <p className="tr-giro-nota">{T.p2.nota}</p>
          </div>
          <div className="tr-crecimiento" id="parada-3" ref={crecimientoRef}>
            <div className="tr-crecimiento-cabeza" data-ancla="si" data-tipo="sub">
              <div className="tr-crecimiento-tabs" role="tablist" aria-label={T.p2.selectorProyectos}>
                <button
                  type="button"
                  role="tab"
                  id="tab-zalbi"
                  aria-selected={proyectoCrecimiento === 0}
                  aria-controls="panel-zalbi"
                  onClick={() => cambiarProyectoCrecimiento(0, false)}
                >
                  <span className="tr-crecimiento-num">01</span>
                  <span className="tr-crecimiento-etq">
                    <strong>Zalbi</strong>
                    <small>{T.p2.tabZalbi}</small>
                  </span>
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-galdutakoak"
                  aria-selected={proyectoCrecimiento === 1}
                  aria-controls="panel-galdutakoak"
                  onClick={() => cambiarProyectoCrecimiento(1, false)}
                >
                  <span className="tr-crecimiento-num">02</span>
                  <span className="tr-crecimiento-etq">
                    <strong>Galdutakoak</strong>
                    <small>{T.p2.tabBermeo}</small>
                  </span>
                </button>
              </div>
              <div className="tr-crecimiento-progreso" aria-hidden="true">
                <span>{`0${proyectoCrecimiento + 1}`}</span>
                <span className="tr-crecimiento-pista">
                  <i className={clasePistaCrecimiento} />
                </span>
                <span>02</span>
              </div>
            </div>

            <div
              id="panel-zalbi"
              role="tabpanel"
              aria-labelledby="tab-zalbi"
              className="tr-crecimiento-panel"
              hidden={proyectoCrecimiento !== 0}
            >
              <div className="tr-caso">
                <div className="tr-caso-texto">
                  <p className="tr-caso-cuando">{T.p2.zalbiCuando}</p>
                  <h3 className="tr-caso-titulo">Zalbi Aisia eta Abentura</h3>
                  <p className="tr-texto">{T.p2.zalbiTexto}</p>
                  <dl className="tr-claves">
                    {T.p2.claves.map((clave) => (
                      <div key={clave.que} className="tr-clave">
                        <dt>{clave.que}</dt>
                        <dd>{clave.como}</dd>
                      </div>
                    ))}
                  </dl>
                  <figure className="tr-cita">
                    <blockquote>
                      <p>{`“${T.p2.cita}”`}</p>
                    </blockquote>
                    <figcaption>{T.p2.citaAutor}</figcaption>
                  </figure>
                  <a className="tr-boton tr-boton-borde" href="https://zalbi.eu/">{T.p2.verZalbi}</a>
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
            </div>

            <div
              id="panel-galdutakoak"
              role="tabpanel"
              aria-labelledby="tab-galdutakoak"
              className="tr-crecimiento-panel"
              hidden={proyectoCrecimiento !== 1}
            >
              <div className="tr-crecimiento-bermeo">
                <div className="tr-bermeo-texto">
                  <p className="tr-caso-cuando">{T.p2.bermeoCuando}</p>
                  <h3 className="tr-caso-titulo">Galdutakoak</h3>
                  <p className="tr-texto">{T.p3.texto}</p>
                  <div className="tr-bermeo-puntos">
                    {T.p3.folletoCorto.map((paso) => (
                      <article key={paso.titulo} className="tr-bermeo-punto">
                        <h4>{paso.titulo}</h4>
                        <p>{paso.texto}</p>
                      </article>
                    ))}
                  </div>
                  <ul className="tr-cifras tr-cifras-compactas">
                    {CIFRAS_BERMEO.map((cifra) => (
                      <li key={cifra.texto} className="tr-cifra" data-valor={cifra.valor}>
                        <span className="tr-cifra-num">{cifra.valor}</span>
                        <span className="tr-cifra-texto">{cifra.texto}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="tr-acciones">
                    <a className="tr-boton tr-boton-claro" href={rutaCaso("galdutakoak")} onClick={(evento) => irConTelon(evento, COLORES_CASO["galdutakoak"])}>{C.comun.verCaso}</a>
                  </div>
                </div>
                <div className="tr-folleto-visor tr-folleto-carrusel">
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
                  <div className="tr-folleto-controles" role="group" aria-label={T.p3.triptico}>
                    <button type="button" aria-pressed={caraFolleto === "portada"} onClick={() => elegirCaraFolleto("portada")}>{T.p3.carasFolleto[0]}</button>
                    <button type="button" aria-pressed={caraFolleto === "contraportada"} onClick={() => elegirCaraFolleto("contraportada")}>{T.p3.carasFolleto[1]}</button>
                    <button type="button" aria-pressed={caraFolleto === "interior"} onClick={() => elegirCaraFolleto("interior")}>{T.p3.carasFolleto[2]}</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="tr-crecimiento-pie">
              {proyectoCrecimiento === 0 && (
                <button type="button" className="tr-crecimiento-siguiente" onClick={() => cambiarProyectoCrecimiento(1, true)}>
                  <span className="tr-crecimiento-sig-texto">
                    <span className="tr-crecimiento-sig-etq">{T.p2.verSiguiente}</span>
                    <strong>Galdutakoak</strong>
                    <small>{T.p2.bermeoCuando}</small>
                  </span>
                  <span className="tr-crecimiento-sig-flecha" aria-hidden="true">→</span>
                </button>
              )}
              {proyectoCrecimiento === 1 && (
                <button type="button" className="tr-crecimiento-siguiente tr-crecimiento-anterior" onClick={() => cambiarProyectoCrecimiento(0, true)}>
                  <span className="tr-crecimiento-sig-flecha" aria-hidden="true">←</span>
                  <span className="tr-crecimiento-sig-texto">
                    <span className="tr-crecimiento-sig-etq">{T.p2.verAnterior}</span>
                    <strong>Zalbi Aisia eta Abentura</strong>
                    <small>{T.p2.zalbiCuando}</small>
                  </span>
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="tr-capitulo tr-horion" id="parada-4" data-numero={T.parada(3)} data-nombre={T.nombresParada[2]} data-menu="#parada-1">
          <div className="tr-cap-cab">
            <p className="tr-parada" data-ancla="si">{T.parada(3)}</p>
            <h2 className="tr-titulo">Horión</h2>
            <p className="tr-texto tr-aparece">{T.p4.texto}</p>
            <ul className="tr-horion-logros">
              {T.p4.logros.map((logro, idx) => (
                <li key={logro.que} className="tr-horion-logro tr-aparece">
                  <span className="tr-horion-num">{String(idx + 1).padStart(2, "0")}</span>
                  <h3>{logro.que}</h3>
                  <p>{logro.como}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="tr-acto-corte">
            <p className="tr-remate">{T.p4.remate}</p>
            <div className="tr-acto-banda tr-aparece">
              <span className="tr-acto-linea" aria-hidden="true" />
              <p className="tr-acto-etiqueta">{T.p4.actoEtiqueta}</p>
              <p className="tr-acto-texto">{T.p4.actoTexto}</p>
            </div>
          </div>
        </section>

        <section className="tr-capitulo tr-bide" id="parada-5" data-numero={T.parada(4)} data-nombre={T.nombresParada[3]} data-menu="#parada-5">
          <div className="tr-cap-cab">
            <p className="tr-parada" data-ancla="si">
              {T.parada(4)}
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
            saltar={{ texto: T.p5.saltar, destino: "#gasolinera" }}
            extra={<MetricasVivas app="bide-plus" fijas={METRICAS_BIDE} />}
          />
          <div className="tr-caso-enlace tr-aparece">
            <a className="tr-boton tr-boton-claro" href={rutaCaso("bideplus")} onClick={(evento) => irConTelon(evento, COLORES_CASO["bideplus"])}>{C.comun.verCaso}</a>
          </div>
        </section>

        <section className="tr-capitulo tr-gas" id="gasolinera" data-numero={T.parada(5)} data-nombre={T.nombresParada[4]} data-menu="#parada-5">
          <div className="tr-cap-cab">
            <p className="tr-parada" data-ancla="si">
              {T.parada(5)}
              <span className="tr-marca-producto">Gasolinera<span className="tr-mas">+</span></span>
            </p>
            <h2 className="tr-titulo">Gasolinera+</h2>
            <p className="tr-texto tr-aparece">{T.p6.texto}</p>
          </div>
          <div className="tr-gas-escena">
            <div className="tr-gas-moviles tr-aparece">
              {["/img/trayecto/gasolinera-01.webp", "/img/trayecto/gasolinera-02.webp"].map((img) => (
                <figure key={img} className="tr-movil">
                  <img src={img} alt="Gasolinera+" width={540} loading="lazy" decoding="async" />
                </figure>
              ))}
            </div>
            <div className="tr-gas-texto">
              <MetricasVivas app="gasolinera-plus" fijas={METRICAS_GAS} />
              <a className="tr-gas-play tr-aparece" href="https://play.google.com/store/apps/details?id=app.vercel.gasolineraplus&referrer=utm_source%3Dyeraygarrido%26utm_medium%3Dhome" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.6 2.3c-.3.3-.6.9-.6 1.6v16.2c0 .7.3 1.3.6 1.6l.1.1 9.1-9.1v-.2L3.7 2.2l-.1.1z" fill="#3FB68B" />
                  <path d="M15.8 15.7l-3-3v-.2l3-3 .1.1 3.6 2c1 .6 1 1.5 0 2.1l-3.6 2-.1 0z" fill="#FFD166" />
                  <path d="M15.9 15.6L12.8 12.5 3.6 21.7c.3.4.9.4 1.6 0l10.7-6.1z" fill="#E2577C" />
                  <path d="M15.9 9.4L5.2 3.3c-.7-.4-1.3-.4-1.6 0l9.2 9.2 3.1-3.1z" fill="#FF7A1A" />
                </svg>
                <span>
                  <small>{C.gasolinera.playInsigniaSub}</small>
                  <strong>{C.gasolinera.playInsigniaTienda}</strong>
                </span>
              </a>
              {APARICIONES.some((item) => item.producto === "gasolinera-plus") && (
                <p className="tr-salio-en tr-aparece">
                  <span>{T.medios.salioEn}</span>
                  {Array.from(new Set(APARICIONES.filter((item) => item.producto === "gasolinera-plus").map((item) => item.medio))).map((medio) => (
                    <a key={medio} href="#medios">{medio}</a>
                  ))}
                </p>
              )}
              <div className="tr-acciones tr-aparece">
                <a className="tr-boton tr-boton-claro" href={rutaCaso("gasolinera-plus")} onClick={(evento) => irConTelon(evento, COLORES_CASO["gasolinera-plus"])}>{C.comun.verCaso}</a>
                <a className="tr-boton tr-boton-borde" href="https://gasolineraplus.app/">{T.p6.boton}</a>
              </div>
            </div>
          </div>
        </section>

        <section className="tr-capitulo tr-plusa" id="parada-6" data-numero={T.parada(6)} data-nombre={T.nombresParada[5]} data-menu="#parada-5">
          <div className="tr-cap-cab">
            <p className="tr-parada" data-ancla="si">{T.parada(6)}</p>
            <h2 className="tr-titulo">Plusa</h2>
            <p className="tr-texto tr-aparece">{T.p7.texto}</p>
            <p className="tr-ahora tr-aparece">
              <span className="tr-ahora-punto" aria-hidden="true" />
              <strong>{T.p7.ahoraEtiqueta}</strong>
              <span>{T.p7.ahoraTexto}</span>
            </p>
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
                <a className="tr-boton tr-boton-claro" href={rutaCaso("plusa")} onClick={(evento) => irConTelon(evento, COLORES_CASO["plusa"])}>{C.comun.verCaso}</a>
                <a className="tr-boton tr-boton-borde" href="https://plusa.es/">{T.p7.conocer}</a>
              </div>
            </div>
          </div>
          <ul className="tr-familia-lista">
            {FAMILIA.map((app) => {
              const caso = app.caso;
              const contenido = (
                <>
                  <i style={{ backgroundColor: app.color }} aria-hidden="true" />
                  {app.nombre}
                  {caso && <span aria-hidden="true">↗</span>}
                </>
              );
              return (
                <li key={app.nombre} className="tr-aparece">
                  {caso ? (
                    <a href={rutaCaso(caso)} onClick={(evento) => irConTelon(evento, COLORES_CASO[caso])}>{contenido}</a>
                  ) : (
                    <span>{contenido}</span>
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
            {PAPELES_DESTACADOS.map((papel) => (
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

        {APARICIONES.length > 0 && (
          <section className="tr-capitulo tr-medios" id="medios" data-numero={T.parada(8)} data-nombre={T.medios.nombre} data-menu="#parada-7">
            <div className="tr-cap-cab">
              <p className="tr-parada" data-ancla="si">{T.parada(8)}</p>
              <h2 className="tr-titulo">{T.medios.titulo}</h2>
              <p className="tr-texto tr-aparece">{T.medios.texto}</p>
            </div>
            <ul className="tr-medios-lista">
              {APARICIONES.slice(0, 1).map((item) => (
                <li key={item.id} className="tr-medio-tarjeta tr-aparece">
                  {item.imagen && (
                    <div className="tr-medio-foto">
                      <img data-ampliar="si" src={item.imagen} alt={item.titulo[IDIOMA]} loading="lazy" decoding="async" />
                    </div>
                  )}
                  <div className="tr-medio-cuerpo">
                    <p className="tr-medio-meta">
                      <span className="tr-medio-tipo">{ETIQUETAS_TIPO[IDIOMA][item.tipo]}</span>
                      <span>{item.medio}</span>
                      <span>{formatearFecha(item.fecha, IDIOMA)}</span>
                    </p>
                    <h3 className="tr-medio-titulo">{item.titulo[IDIOMA]}</h3>
                    {item.resumen[IDIOMA] && <p className="tr-medio-resumen">{item.resumen[IDIOMA]}</p>}
                    {item.credito && <p className="tr-medio-credito">{item.credito}</p>}
                    {item.enlace && (
                      <a className="tr-boton tr-boton-borde tr-medio-enlace" href={item.enlace} target="_blank" rel="noopener noreferrer">
                        {T.medios.ver} ↗
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {APARICIONES.length > 1 && (
              <ul className="tr-medios-resto">
                {APARICIONES.slice(1).map((item) => {
                  const contenido = (
                    <>
                      <span className="tr-medio-tipo">{ETIQUETAS_TIPO[IDIOMA][item.tipo]}</span>
                      <span className="tr-medio-resto-medio">{item.medio}</span>
                      <strong className="tr-medio-resto-titulo">{item.titulo[IDIOMA]}</strong>
                      <span className="tr-medio-resto-fecha">{formatearFecha(item.fecha, IDIOMA)}</span>
                      {item.enlace && <span className="tr-medio-resto-flecha" aria-hidden="true">↗</span>}
                    </>
                  );
                  return (
                    <li key={item.id} className="tr-aparece">
                      {item.enlace ? (
                        <a href={item.enlace} target="_blank" rel="noopener noreferrer">{contenido}</a>
                      ) : (
                        <div>{contenido}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        )}

        <section className="tr-capitulo tr-servicios" id="parada-8" data-numero={T.parada(numeroServicios)} data-nombre={T.nombresParada[7]} data-menu="#parada-8">
          <div className="tr-cap-cab">
            <p className="tr-parada" data-ancla="si">{T.parada(numeroServicios)}</p>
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
          <nav className="tr-redes tr-aparece" aria-label={T.contacto.redesEtiqueta}>
            <a href="https://plusa.es/" target="_blank" rel="noopener noreferrer">
              <svg className="tr-red-ico" viewBox="-240 -240 480 480" aria-hidden="true">
                <g transform="rotate(-8)">
                  {PIEZAS_PLUSA.map((pieza) => (
                    <rect key={pieza.clave} x={pieza.x} y={pieza.y} width={pieza.w} height={pieza.h} rx="18" fill={pieza.color} />
                  ))}
                </g>
              </svg>
              <span>Plusa</span>
              <span className="tr-red-flecha" aria-hidden="true">↗</span>
            </a>
            <a href="https://www.linkedin.com/in/yeray-garrido" target="_blank" rel="noopener noreferrer">
              <svg className="tr-red-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>LinkedIn</span>
              <span className="tr-red-flecha" aria-hidden="true">↗</span>
            </a>
            <a href="https://github.com/Garridoparrayeray" target="_blank" rel="noopener noreferrer">
              <svg className="tr-red-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.475 2 2 6.475 2 12c0 4.425 2.862 8.162 6.837 9.488.5.087.688-.213.688-.475 0-.238-.013-1.025-.013-1.863-2.512.463-3.162-.612-3.362-1.175-.113-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.013-.663.788-.012 1.35.725 1.538 1.025.9 1.513 2.337 1.088 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.087.387-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .837-.263 2.75 1.025a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.113 2.5.338 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.338 4.688-4.563 4.938.363.312.675.912.675 1.85 0 1.337-.012 2.412-.012 2.75 0 .262.187.575.687.475A10.013 10.013 0 0 0 22 12c0-5.525-4.475-10-10-10z" />
              </svg>
              <span>GitHub</span>
              <span className="tr-red-flecha" aria-hidden="true">↗</span>
            </a>
            <a href="https://orcid.org/0009-0008-0459-0294" target="_blank" rel="noopener noreferrer">
              <svg className="tr-red-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-3.65 5.65a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8zm-.72 3h1.44v6.6H7.63v-6.6zm3.33 0h2.77c2.3 0 3.74 1.38 3.74 3.3 0 1.94-1.44 3.3-3.74 3.3h-2.77v-6.6zm1.44 1.27v4.06h1.26c1.56 0 2.34-.82 2.34-2.03s-.78-2.03-2.34-2.03H12.4z" />
              </svg>
              <span>ORCID</span>
              <span className="tr-red-flecha" aria-hidden="true">↗</span>
            </a>
            <a href="https://archive.yeraygarrido.dev/" target="_blank" rel="noopener noreferrer">
              <svg className="tr-red-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" aria-hidden="true">
                <rect x="3" y="4" width="18" height="16" />
                <circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" stroke="none" />
                <path d="M21 16l-5.5-5.5L8 18" />
              </svg>
              <span>YGArchive</span>
              <span className="tr-red-flecha" aria-hidden="true">↗</span>
            </a>
            <a className="tr-red-cv" href={`/CV_YerayGarrido_${IDIOMA}.pdf`} target="_blank" rel="noopener noreferrer">
              <svg className="tr-red-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" aria-hidden="true">
                <path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 19h16" />
              </svg>
              <span>{T.portada.cv}</span>
            </a>
          </nav>
          <div className="tr-calendario">
            <PlusaCalendar locale={IDIOMA} />
          </div>
        </section>
      </main>
      <PieLegal />
      <Medicion />
      <Anuncio />
      <button type="button" className="tr-subir" aria-label={T.cabecera.subir} title={T.cabecera.subir}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5m0 0l-6 6m6-6l6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {ampliada && <Visor imagen={ampliada} alCerrar={setAmpliada} />}
    </div>
  );
}
