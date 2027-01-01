import { useEffect, useRef, useState, type CSSProperties } from "react";
import PlusaCalendar from "../../components/PlusaCalendar";
import mapa from "../../data/mapa.json";
import { FormularioContacto } from "../Contacto";
import { rutaCaso, rutaInicio, rutaMedios, rutaProyectos, rutaTrayecto } from "../casos/casos";
import { PAPELES, PIEZAS_PLUSA } from "../historia";
import { APARICIONES, ETIQUETAS_TIPO, formatearFecha } from "../medios";
import { LETRAS_YG, Medicion, PieLegal, conMiles, useUsuariosDelMes } from "../piezas";
import { RUTA_IDEAS } from "../rutaIdeas";
import { IDIOMA, IDIOMAS, NOMBRES_IDIOMA, T, type Idioma } from "../textos";
import { animarPortada, rodar } from "./movimiento";
import { PROYECTOS } from "./proyectos";
import { P } from "./textos";

const BIDE = "https://www.bideplus.eus/";
const GASOLINERA = "https://gasolineraplus.app/";
const PLAY = "https://play.google.com/store/apps/details?id=app.vercel.gasolineraplus&referrer=utm_source%3Dyeraygarrido%26utm_medium%3Dportada";

// La prensa y la tele mandan en la franja de la portada; las redes sociales se quedan en su sección
const SALIO_EN = Array.from(new Set(APARICIONES.filter((item) => item.tipo !== "redes").map((item) => item.medio))).slice(0, 3);
// Huecos de la tele: solo en local y en la preview, hasta que haya enlace
const POR_SALIR = __BORRADORES__ ? ["ETB1", "ETB2"].filter((medio) => !SALIO_EN.includes(medio)) : [];
const MEDIOS_EN_MENU = APARICIONES.filter((item) => item.tipo !== "redes").length >= 2;

const MENU = [
  { destino: "#servicios", texto: P.menu.servicios },
  { destino: "#proyectos", texto: P.menu.proyectos },
  { destino: rutaTrayecto(""), texto: P.menu.trayecto },
  { destino: "#investigacion", texto: P.menu.investigacion },
  { destino: rutaMedios(), texto: T.medios.menu, visible: MEDIOS_EN_MENU },
].filter((opcion) => opcion.visible !== false);

const ENLACES_SERVICIO = ["https://zalbi.eu/", rutaCaso("gasolinera-plus"), "", rutaCaso("galdutakoak")];

const recordarIdioma = (codigo: Idioma) => {
  try {
    localStorage.setItem("portfolio_lang", codigo);
  } catch {
  }
};

function Boton({ href, clase = "", children }: { href: string; clase?: string; children: string }) {
  let destino: "_blank" | undefined;
  if (href.startsWith("http")) {
    destino = "_blank";
  }
  return (
    <a className={`mv-boton ${clase}`} href={href} target={destino} rel="noopener">
      <span data-texto={children}>{children}</span>
    </a>
  );
}

// Un cuentakilómetros: «valor» es lo que se lee sin JavaScript y lo que oyen los lectores de pantalla
function Rodillo({ cifras, valor, clase = "" }: { cifras: number; valor: number; clase?: string }) {
  const texto = String(valor).padStart(cifras, " ");
  const partes: string[] = [];
  Array.from(texto).forEach((c, i) => {
    if (i > 0 && (cifras - i) % 3 === 0) {
      partes.push(conMiles(1000)[1]);
    }
    partes.push(c);
  });
  return (
    <span className={`mv-rodillo ${clase}`} role="img" aria-label={conMiles(valor)}>
      {partes.map((parte, i) => {
        if (parte === "." || parte === ",") {
          return <span key={i} className="mv-miles">{parte}</span>;
        }
        let claseCifra = "mv-cifra";
        if (parte === " ") {
          claseCifra = "mv-cifra fuera";
        }
        return (
          <span key={i} className={claseCifra} data-cifra="" style={{ "--n": parte.trim() || "0" } as CSSProperties}>
            <i>{"0 1 2 3 4 5 6 7 8 9".split(" ").map((n) => <b key={n}>{n}</b>)}</i>
          </span>
        );
      })}
    </span>
  );
}

function Idiomas() {
  return (
    <div className="mv-idiomas" role="group" aria-label={T.cabecera.idioma}>
      {IDIOMAS.map((codigo) => {
        let actual: "true" | undefined;
        if (codigo === IDIOMA) {
          actual = "true";
        }
        return (
          <a key={codigo} href={rutaInicio("", codigo)} hrefLang={codigo} lang={codigo} aria-label={NOMBRES_IDIOMA[codigo]} aria-current={actual} onClick={() => recordarIdioma(codigo)}>
            {codigo.toUpperCase()}
          </a>
        );
      })}
    </div>
  );
}

function Cabecera() {
  const [abierto, setAbierto] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("mv-quieto", abierto);
    if (!abierto) {
      return;
    }
    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        setAbierto(false);
      }
    };
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  }, [abierto]);
  const cerrar = () => setAbierto(false);
  let textoBoton = T.cabecera.menu;
  let clase = "mv-cab";
  if (abierto) {
    textoBoton = P.menu.cerrar;
    clase = "mv-cab abierta";
  }
  return (
    <header className={clase}>
      <a className="mv-logo" href={rutaInicio("")} aria-label={T.cabecera.inicio}>
        <svg viewBox="-87.8 -859.8 2196.3 969.7" aria-hidden="true">
          <path fill="currentColor" d={LETRAS_YG} />
          <circle fill="#E9C48F" cx="1924.7" cy="-73.9" r="89.9" />
        </svg>
      </a>
      <div className="mv-menu" id="mv-menu">
        <nav aria-label={T.cabecera.secciones}>
          {MENU.map((opcion) => (
            <a key={opcion.destino} href={opcion.destino} onClick={cerrar}>{opcion.texto}</a>
          ))}
        </nav>
        <Idiomas />
        <a className="mv-menu-contacto" href="#contacto" onClick={cerrar}>{P.servicios.boton}</a>
      </div>
      <button type="button" className="mv-hamburguesa" aria-expanded={abierto} aria-controls="mv-menu" onClick={() => setAbierto(!abierto)}>
        {textoBoton}
      </button>
    </header>
  );
}

function Inicio() {
  return (
    <section className="mv-inicio" id="inicio">
      <div className="mv-inicio-nombre">
        <p>{P.antetitulo}</p>
        <h1 data-sube="">Yeray <span>Garrido</span></h1>
      </div>
      <div className="mv-inicio-lado">
        <p className="mv-frase">{P.frase}</p>
        <p>{P.lema}</p>
        <div className="mv-botones">
          <Boton href={BIDE}>{P.probarBide}</Boton>
          <Boton href={GASOLINERA} clase="mv-linea">{P.probarGas}</Boton>
        </div>
        <p className="mv-salio">
          {T.medios.salioEn}{" "}
          {SALIO_EN.map((medio) => <a key={medio} href="#medios">{medio}</a>)}
          {POR_SALIR.map((medio) => <span key={medio}>[{medio}]</span>)}
        </p>
      </div>
      <a className="mv-baja" href="#viaje">{P.baja}</a>
    </section>
  );
}

function Viaje() {
  return (
    <section className="mv-viaje" id="viaje" aria-label={P.mapa}>
      <ol>
        {Object.keys(RUTA_IDEAS.paradas).map((clave, i) => (
          <li key={clave} className="mv-parada" data-parada={clave}>
            <strong>{T.puntos[i].nombre}</strong>
            <span>{T.puntos[i].texto}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

const activo = (i: number) => {
  if (i === 0) {
    return "activo";
  }
  return "";
};

function Redes() {
  const ultimo = P.redes.pasos[P.redes.pasos.length - 1];
  return (
    <section className="mv-redes" id="bide-plus">
      <div className="mv-escena">
        <div className="mv-bloque">
          <h2 className="mv-marca">Bide<span>+</span></h2>
          <Rodillo cifras={2} valor={ultimo.n} clase="mv-gigante" />
          <div className="mv-pasos">
            {P.redes.pasos.map((paso, i) => (
              <div key={paso.n} className={`mv-paso ${activo(i)}`} data-paso={paso.n}>
                <p className="mv-nota">{P.redes.unidad(paso.n)} · {paso.cuando}</p>
                <h3>{paso.titulo}</h3>
                <p>{paso.texto}</p>
              </div>
            ))}
          </div>
          <div className="mv-botones">
            <Boton href={BIDE}>{P.redes.abrir}</Boton>
            <Boton href={rutaCaso("bideplus")} clase="mv-linea">{P.proyectos.caso}</Boton>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gasolinera() {
  return (
    <section id="gasolinera-plus">
      <div className="mv-gas-mapa">
        <div className="mv-escena">
          <div className="mv-bloque">
            <h2 className="mv-marca mv-marca-gas">Gasolinera<span>+</span></h2>
            <p className="mv-gas-num mv-grande">{conMiles(mapa.gasolineras)}</p>
            <p className="mv-nota">{P.gas.unidad}</p>
            <p className="mv-titulo">{P.gas.titulo.map((frase) => <span key={frase}>{frase} </span>)}</p>
            <p className="mv-fuente">{P.gas.fuente}</p>
          </div>
        </div>
      </div>
      <div className="mv-gas-frontera">
        <div className="mv-bloque mv-bloque-arriba">
          <h3 className="mv-titulo" data-sube="">{P.gas.frontera}</h3>
          <p data-aparece="">{P.gas.texto}</p>
          <div className="mv-botones" data-aparece="">
            <Boton href={GASOLINERA}>{P.gas.abrir}</Boton>
            <Boton href={PLAY} clase="mv-linea">{P.gas.play}</Boton>
            <Boton href={rutaCaso("gasolinera-plus")} clase="mv-linea">{P.proyectos.caso}</Boton>
          </div>
        </div>
      </div>
    </section>
  );
}

function Plusa() {
  const usuarios = useUsuariosDelMes();
  const cifra = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = cifra.current;
    const rodillo = el && el.querySelector<HTMLElement>(".mv-rodillo");
    if (!el || !rodillo || usuarios === null || !document.documentElement.classList.contains("anima")) {
      return;
    }
    rodar(rodillo, 0);
    const vigia = new IntersectionObserver((entradas) => {
      if (entradas.some((entrada) => entrada.isIntersecting)) {
        vigia.disconnect();
        rodar(rodillo, usuarios);
      }
    }, { threshold: 0.6 });
    vigia.observe(el);
    return () => vigia.disconnect();
  }, [usuarios]);
  return (
    <section className="mv-plusa" id="plusa">
      <div className="mv-bloque">
        <h2 className="mv-titulo" data-sube="">{P.plusa.titulo}</h2>
        {usuarios !== null && (
          <div ref={cifra}>
            <Rodillo cifras={String(usuarios).length} valor={usuarios} clase="mv-grande" />
            <p className="mv-nota">{T.portada.usuarios30}</p>
          </div>
        )}
        <p data-aparece="">{P.plusa.texto}</p>
        <ul data-aparece="">
          {PIEZAS_PLUSA.map((pieza, i) => {
            let estado = P.plusa.publicada;
            if (i > 1) {
              estado = P.plusa.camino;
            }
            return (
              <li key={pieza.clave}>
                <i style={{ background: pieza.color }} aria-hidden="true" />
                <strong>{pieza.app}</strong>
                <span>{estado}</span>
              </li>
            );
          })}
        </ul>
        <div className="mv-botones"><Boton href={rutaCaso("plusa")} clase="mv-linea">{P.plusa.boton}</Boton></div>
      </div>
    </section>
  );
}

function Servicios() {
  const raiz = useRef<HTMLElement>(null);
  const ir = (i: number) => {
    const el = raiz.current;
    if (!el) {
      return;
    }
    const c = el.getBoundingClientRect();
    const n = P.servicios.lista.length;
    window.scrollTo({ top: window.scrollY + c.top + ((i + 0.3) / n) * (c.height - window.innerHeight), behavior: "smooth" });
  };
  return (
    <section className="mv-servicios" id="servicios" ref={raiz}>
      <div className="mv-escena">
        <div className="mv-bloque">
          <h2 className="mv-titulo">{P.servicios.titulo}</h2>
          <ul>
            {P.servicios.lista.map((servicio, i) => (
              <li key={servicio.nombre} className={activo(i)} data-servicio="">
                <button type="button" onClick={() => ir(i)}>{servicio.nombre}</button>
                <div>
                  <p>
                    {servicio.texto}{" "}
                    {servicio.enlace && <a href={ENLACES_SERVICIO[i]}>{servicio.enlace}</a>}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mv-botones"><Boton href="#contacto">{P.servicios.boton}</Boton></div>
        </div>
      </div>
    </section>
  );
}

function Quien() {
  return (
    <section className="mv-quien" id="quien-soy">
      <div>
        <h2 className="mv-nota">{P.quien.titulo}</h2>
        <p className="mv-relato">{P.quien.texto}</p>
        <div className="mv-botones"><Boton href={rutaTrayecto("")} clase="mv-linea">{P.quien.boton}</Boton></div>
      </div>
      <div className="mv-marco" data-marco="">
        <img src="/img/trayecto/retrato.webp" alt={T.p1.retrato} width={720} height={900} loading="lazy" decoding="async" />
      </div>
    </section>
  );
}

function Medios() {
  const [principal, ...resto] = APARICIONES;
  if (!principal) {
    return null;
  }
  return (
    <section className="mv-medios" id="medios">
      <h2 className="mv-titulo" data-sube="">{T.medios.titulo}</h2>
      <a className="mv-medio-grande" href={principal.enlace || rutaMedios()} target="_blank" rel="noopener">
        {principal.imagen && (
          <span className="mv-marco" data-marco="">
            <img data-fija="" src={principal.imagen} alt="" width={1000} height={500} loading="lazy" decoding="async" />
          </span>
        )}
        <span className="mv-medio-texto">
          <strong>{principal.medio}</strong>
          <span>{principal.titulo[IDIOMA]}</span>
          <span className="mv-fuente">{formatearFecha(principal.fecha, IDIOMA)}{principal.credito && ` · ${principal.credito[IDIOMA]}`}</span>
        </span>
      </a>
      <ul>
        {POR_SALIR.map((medio) => (
          <li key={medio}>
            <p><strong>{medio}</strong><span>[PENDIENTE: programa y enlace]</span></p>
          </li>
        ))}
        {resto.slice(0, 4).map((item) => (
          <li key={item.id}>
            <a href={item.enlace || rutaMedios()} target="_blank" rel="noopener">
              <strong>{item.titulo[IDIOMA]}</strong>
              <span>{ETIQUETAS_TIPO[IDIOMA][item.tipo]}, {formatearFecha(item.fecha, IDIOMA)}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mv-botones"><Boton href={rutaMedios()} clase="mv-linea">{P.medios.todos}</Boton></div>
    </section>
  );
}

function Proyectos() {
  return (
    <section className="mv-proyectos" id="proyectos">
      <div className="mv-proyectos-escena">
        <div className="mv-fila">
          <div className="mv-fila-cab">
            <h2 className="mv-titulo">{P.proyectos.titulo}</h2>
            <Boton href={rutaProyectos()} clase="mv-linea">{P.proyectos.todos}</Boton>
          </div>
          {PROYECTOS.map((proyecto) => {
            const contenido = (
              <>
                <span className="mv-proyecto-foto">
                  {proyecto.imagen && <img src={proyecto.imagen} alt="" loading="lazy" decoding="async" />}
                  {!proyecto.imagen && P.proyectos.pendiente}
                </span>
                <span className="mv-proyecto-pie">
                  <strong>{proyecto.nombre}</strong>
                  <span>{[proyecto.tipo, proyecto.anio].filter(Boolean).join(", ")}</span>
                </span>
                <span className="mv-proyecto-texto">{proyecto.texto}</span>
              </>
            );
            if (!proyecto.enlace) {
              return <div key={proyecto.id} className="mv-proyecto">{contenido}</div>;
            }
            let destino: "_blank" | undefined;
            if (proyecto.externo) {
              destino = "_blank";
            }
            return <a key={proyecto.id} className="mv-proyecto" href={proyecto.enlace} target={destino} rel="noopener">{contenido}</a>;
          })}
        </div>
      </div>
    </section>
  );
}

function Investigacion() {
  const [visto, setVisto] = useState(-1);
  const hoja = useRef<HTMLDivElement>(null);
  return (
    <section className="mv-investigacion" id="investigacion">
      <h2 className="mv-titulo" data-sube="">{P.investigacion.titulo}</h2>
      <p data-aparece="">{P.investigacion.texto}</p>
      <ul
        onPointerMove={(evento) => {
          if (hoja.current) {
            hoja.current.style.transform = `translate3d(${evento.clientX}px, ${evento.clientY}px, 0)`;
          }
        }}
        onPointerLeave={() => setVisto(-1)}
      >
        {PAPELES.map((papel, i) => (
          <li key={papel.doi} onPointerEnter={() => setVisto(i)}>
            <a href={papel.enlace}>
              <strong>{papel.texto}</strong>
              <span>{papel.fecha}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mv-botones"><Boton href="/papers/" clase="mv-linea">{P.investigacion.todas}</Boton></div>
      <div className="mv-hoja" ref={hoja} aria-hidden="true">
        {PAPELES.map((papel, i) => {
          let clase = "";
          if (i === visto) {
            clase = "activo";
          }
          return <img key={papel.doi} className={clase} src={papel.img} alt="" width={760} height={984} loading="lazy" decoding="async" />;
        })}
      </div>
    </section>
  );
}

const REDES_SOCIALES = [
  { nombre: "LinkedIn", enlace: "https://www.linkedin.com/in/yeray-garrido" },
  { nombre: "GitHub", enlace: "https://github.com/Garridoparrayeray" },
  { nombre: "ORCID", enlace: "https://orcid.org/0009-0008-0459-0294" },
  { nombre: "YGArchive", enlace: "https://archive.yeraygarrido.dev/" },
  { nombre: P.contacto.cv, enlace: `/CV_YerayGarrido_${IDIOMA}.pdf` },
];

function Contacto() {
  // La agenda vive en plusa.es: solo se carga si alguien la pide
  const [agenda, setAgenda] = useState(false);
  return (
    <section className="mv-contacto" id="contacto">
      <div className="mv-bloque">
        <h2 className="mv-titulo mv-titulo-grande" data-sube="">{T.contacto.titulo}</h2>
        <p data-aparece="">{P.contacto.texto}</p>
        <FormularioContacto alReservar={() => setAgenda(true)} />
        {agenda && <PlusaCalendar locale={IDIOMA} />}
        <nav className="mv-sociales" aria-label={T.contacto.redesEtiqueta}>
          {REDES_SOCIALES.map((red) => <a key={red.nombre} href={red.enlace} target="_blank" rel="noopener">{red.nombre}</a>)}
        </nav>
      </div>
    </section>
  );
}

export default function Portada() {
  const raiz = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!raiz.current) {
      return;
    }
    return animarPortada(raiz.current);
  }, []);
  return (
    <div className="mv" ref={raiz}>
      <canvas className="mv-lienzo" aria-hidden="true" />
      <div className="mv-velo" aria-hidden="true" />
      <Cabecera />
      <main>
        <Inicio />
        <Viaje />
        <section className="mv-origen">
          <div className="mv-bloque">
            <h2 className="mv-titulo" data-sube="">{P.origen.titulo}</h2>
            <p data-aparece="">{P.origen.texto}</p>
          </div>
        </section>
        <Redes />
        <Gasolinera />
        <Plusa />
        <Servicios />
        <Quien />
        <Medios />
        <Proyectos />
        <Investigacion />
        <Contacto />
      </main>
      <p className="mv-escala" aria-hidden="true"><span /></p>
      <PieLegal />
      <Medicion />
    </div>
  );
}
