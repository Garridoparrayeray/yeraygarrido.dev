import { useEffect, useRef, useState } from "react";
import PlusaCalendar from "../../components/PlusaCalendar";
import { FormularioContacto } from "../Contacto";
import { rutaCaso, rutaInicio, rutaMedios, rutaProyectos, rutaTrayecto } from "../casos/casos";
import { PAPELES, PIEZAS_PLUSA } from "../historia";
import { APARICIONES, ETIQUETAS_TIPO, formatearFecha } from "../medios";
import { LETRAS_YG, Medicion, PieLegal, UsuariosDelMes } from "../piezas";
import { RUTA_IDEAS } from "../rutaIdeas";
import { IDIOMA, IDIOMAS, NOMBRES_IDIOMA, T, type Idioma } from "../textos";
import { animarPortada } from "./movimiento";
import { PROYECTOS } from "./proyectos";
import { P } from "./textos";

const BIDE = "https://www.bideplus.eus/";
const GASOLINERA = "https://gasolineraplus.app/";
const PLAY = "https://play.google.com/store/apps/details?id=app.vercel.gasolineraplus&referrer=utm_source%3Dyeraygarrido%26utm_medium%3Dportada";

const ANCHO = 1000;
const ALTO = Math.round(ANCHO * RUTA_IDEAS.aspecto);
const TRAZO = `M${RUTA_IDEAS.puntos.map(([x, y]) => `${(x * ANCHO).toFixed(1)},${(y * ANCHO).toFixed(1)}`).join("L")}`;
const LADOS = ["der", "der", "abajo-izq", "arriba-der", "abajo-der", "izq"];
const PARADAS = Object.values(RUTA_IDEAS.paradas).map((parada, i) => ({ ...parada, ...T.puntos[i], lado: LADOS[i] }));
const FINAL = PARADAS[PARADAS.length - 1];

const PANTALLAS_BIDE = ["/img/trayecto/bizkaibus-primera.webp", "/img/trayecto/bide-euskadi.webp", "/img/projects/bideplus_mapa_mobile.webp"];
const PANTALLAS_GAS = [
  { img: "/img/trayecto/gasolinera-03.webp", alt: P.gas.capturas[2], ritmo: "0.42" },
  { img: "/img/trayecto/gasolinera-01.webp", alt: P.gas.capturas[0], ritmo: "0.14" },
  { img: "/img/trayecto/gasolinera-02.webp", alt: P.gas.capturas[1], ritmo: "0.28" },
];
const LLEGADA: Record<string, string> = { izquierda: "-1,-0.35", derecha: "1,-0.35", abajo: "-0.35,1", arriba: "0.35,-1" };

// La prensa y la tele mandan en la franja de la portada; las redes sociales se quedan en su sección
const SALIO_EN = Array.from(new Set(APARICIONES.filter((item) => item.tipo !== "redes").map((item) => item.medio))).slice(0, 3);
// Huecos de la tele: solo en local y en la preview, hasta que haya enlace
const POR_SALIR = __BORRADORES__ ? ["ETB1", "ETB2"].filter((medio) => !SALIO_EN.includes(medio)) : [];
const MEDIOS_EN_MENU = APARICIONES.filter((item) => item.tipo !== "redes").length >= 2;

const MENU = [
  { destino: "#proyectos", texto: P.menu.proyectos },
  { destino: rutaTrayecto(""), texto: P.menu.trayecto },
  { destino: "#investigacion", texto: P.menu.investigacion },
  { destino: rutaMedios(), texto: T.medios.menu, visible: MEDIOS_EN_MENU },
].filter((opcion) => opcion.visible !== false);

const recordarIdioma = (codigo: Idioma) => {
  try {
    localStorage.setItem("portfolio_lang", codigo);
  } catch {
  }
};

function Idiomas() {
  return (
    <div className="po-idiomas" role="group" aria-label={T.cabecera.idioma}>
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
    document.documentElement.classList.toggle("po-quieto", abierto);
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
  let clase = "po-cab";
  if (abierto) {
    textoBoton = P.menu.cerrar;
    clase = "po-cab abierta";
  }
  return (
    <header className={clase} data-sobre="oscuro">
      <a className="po-logo" href={rutaInicio("")} aria-label={T.cabecera.inicio}>
        <svg viewBox="-87.8 -859.8 2196.3 969.7" aria-hidden="true">
          <path fill="currentColor" d={LETRAS_YG} />
          <circle className="po-logo-punto" cx="1924.7" cy="-73.9" r="89.9" />
        </svg>
      </a>
      <div className="po-menu" id="po-menu">
        <nav aria-label={T.cabecera.secciones}>
          {MENU.map((opcion) => (
            <a key={opcion.destino} href={opcion.destino} onClick={cerrar}>{opcion.texto}</a>
          ))}
        </nav>
        <Idiomas />
        <a className="po-menu-contacto" href="#contacto" onClick={cerrar}>{T.cabecera.contacto}</a>
      </div>
      <button type="button" className="po-hamburguesa" aria-expanded={abierto} aria-controls="po-menu" onClick={() => setAbierto(!abierto)}>
        {textoBoton}
      </button>
    </header>
  );
}

function Inicio() {
  return (
    <section className="po-inicio" id="inicio" data-tono="oscuro">
      <div className="po-inicio-escena">
        <h1 className="po-nombre">Yeray <span>Garrido</span></h1>
        <div className="po-inicio-alto">
          <div className="po-inicio-texto">
            <p className="po-ante">{P.antetitulo}</p>
            <p className="po-frase">{P.frase}</p>
            <p className="po-lema">{P.lema} <strong>{P.lemaFuerte}</strong></p>
            <div className="po-botones">
              <a className="po-boton po-boton-bide" href={BIDE} target="_blank" rel="noopener">{P.probarBide}</a>
              <a className="po-boton po-boton-gas" href={GASOLINERA} target="_blank" rel="noopener">{P.probarGas}</a>
            </div>
            <p className="po-salio">
              {T.medios.salioEn}{" "}
              {SALIO_EN.map((medio) => <a key={medio} href="#medios">{medio}</a>)}
              {POR_SALIR.map((medio) => <span key={medio}>[{medio}]</span>)}
            </p>
          </div>
          <div className="po-mapa">
            <div className="po-mapa-caja">
              <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img" aria-label={P.mapa}>
                <path className="po-linea" d={TRAZO} />
                <path className="po-linea-viva" d={TRAZO} pathLength={1} />
                {PARADAS.map((parada) => (
                  <circle key={parada.nombre} data-punto="" className="po-punto vista" cx={parada.x * ANCHO} cy={parada.y * ANCHO} r={11} />
                ))}
                <circle className="po-bola" cx={FINAL.x * ANCHO} cy={FINAL.y * ANCHO} r={19} />
              </svg>
              {PARADAS.map((parada) => (
                <p key={parada.nombre} data-parada="" className={`po-parada po-${parada.lado} vista`} style={{ left: `${parada.x * 100}%`, top: `${(parada.y / RUTA_IDEAS.aspecto) * 100}%` }}>
                  <strong>{parada.nombre}</strong>
                  <span>{parada.texto}</span>
                </p>
              ))}
            </div>
            <p className="po-mapa-pie" aria-hidden="true"><strong>{FINAL.nombre}</strong> {FINAL.texto}</p>
            <p className="po-km" aria-hidden="true">{T.km(RUTA_IDEAS.km, RUTA_IDEAS.km)}</p>
          </div>
        </div>
        <div className="po-ola" aria-hidden="true" />
      </div>
    </section>
  );
}

const activo = (i: number) => {
  if (i === 0) {
    return " activo";
  }
  return "";
};

function Bide() {
  return (
    <section className="po-bide" id="bide-plus" data-tono="oscuro" data-zona="bide">
      <div className="po-bide-escena">
        <div className="po-bide-texto">
          <h2 className="po-producto">Bide<span>+</span></h2>
          <p className="po-bide-cifra" aria-hidden="true">
            <strong className="po-bide-num">16</strong>
          </p>
          <div className="po-bide-pasos">
            {P.bide.pasos.map((paso, i) => (
              <div key={paso.n} className={`po-bide-paso${activo(i)}`} data-paso={paso.n}>
                <p className="po-ante">{paso.cuando} · {paso.n} {paso.n === 1 ? P.bide.red : P.bide.redes}</p>
                <h3>{paso.titulo}</h3>
                <p>{paso.texto}</p>
              </div>
            ))}
          </div>
          <div className="po-botones">
            <a className="po-boton po-boton-claro" href={BIDE} target="_blank" rel="noopener">{P.bide.abrir}</a>
            <a className="po-boton po-boton-linea" href={rutaCaso("bideplus")}>{P.proyectos.caso}</a>
          </div>
        </div>
        <div className="po-movil po-bide-movil">
          {PANTALLAS_BIDE.map((img, i) => (
            <img key={img} data-pantalla="" className={activo(i).trim()} src={img} alt={P.bide.pasos[i].alt} loading="lazy" decoding="async" />
          ))}
        </div>
      </div>
    </section>
  );
}

function Mas() {
  return (
    <div className="po-mas" data-tono="oscuro">
      <div className="po-mas-escena">
        <p>{P.mas}</p>
        <div className="po-mas-hueco"><div className="po-mas-signo" aria-hidden="true"><i /><i /></div></div>
      </div>
    </div>
  );
}

function Gasolinera() {
  return (
    <section className="po-gas" id="gasolinera-plus" data-tono="claro" data-zona="gas">
      <h2 className="po-producto">Gasolinera<span>+</span></h2>
      <p className="po-gigante">{P.gas.titulo}</p>
      <div className="po-gas-cuerpo">
        <div className="po-gas-texto">
          <p>{P.gas.texto}</p>
          <dl>
            {T.p6.metricas.map((metrica) => (
              <div key={metrica.texto}>
                <dt>{metrica.texto}</dt>
                <dd>{metrica.valor}</dd>
              </div>
            ))}
          </dl>
          <div className="po-botones">
            <a className="po-boton po-boton-noche" href={GASOLINERA} target="_blank" rel="noopener">{P.gas.abrir}</a>
            <a className="po-boton po-boton-noche" href={PLAY} target="_blank" rel="noopener">{P.gas.play}</a>
            <a className="po-boton po-boton-linea" href={rutaCaso("gasolinera-plus")}>{P.proyectos.caso}</a>
          </div>
        </div>
        <div className="po-gas-moviles">
          {PANTALLAS_GAS.map((pantalla) => (
            <div key={pantalla.img} className="po-movil" data-ritmo={pantalla.ritmo}>
              <img src={pantalla.img} alt={pantalla.alt} width={540} height={1123} loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Plusa() {
  return (
    <section className="po-plusa" id="plusa" data-tono="oscuro" data-zona="noche">
      <svg className="po-plusa-logo" viewBox="-230 -230 460 460" role="img" aria-label={P.plusa.logo}>
        {PIEZAS_PLUSA.map((pieza) => (
          <rect key={pieza.clave} data-pieza={LLEGADA[pieza.lado]} x={pieza.x} y={pieza.y} width={pieza.w} height={pieza.h} rx="18" fill={pieza.color} />
        ))}
      </svg>
      <div className="po-plusa-texto">
        <h2 className="po-titulo">{P.plusa.titulo}</h2>
        <UsuariosDelMes clase="po-usuarios" />
        <p className="po-parrafo">{P.plusa.texto}</p>
        <ul>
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
        <a className="po-boton po-boton-claro" href={rutaCaso("plusa")}>{P.plusa.boton}</a>
      </div>
    </section>
  );
}

function Quien() {
  return (
    <section className="po-quien" id="quien-soy" data-tono="oscuro" data-zona="noche">
      <img src="/img/trayecto/retrato.webp" alt={T.p1.retrato} width={720} height={900} loading="lazy" decoding="async" />
      <div>
        <h2 className="po-ante">{P.quien.titulo}</h2>
        <p className="po-titulo">{P.quien.entrada}</p>
        {P.quien.textos.map((texto) => <p key={texto} className="po-parrafo">{texto}</p>)}
        <a className="po-boton po-boton-linea" href={rutaTrayecto("")}>{P.quien.boton}</a>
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
    <section className="po-medios" id="medios" data-tono="oscuro" data-zona="noche">
      <h2 className="po-titulo">{T.medios.titulo}</h2>
      <article className="po-medio-grande">
        {principal.imagen && <img src={principal.imagen} alt="" width={1000} height={500} loading="lazy" decoding="async" />}
        <div>
          <p className="po-ante">{ETIQUETAS_TIPO[IDIOMA][principal.tipo]} · {formatearFecha(principal.fecha, IDIOMA)}</p>
          <h3>{principal.titulo[IDIOMA]}</h3>
          <p className="po-parrafo">{principal.resumen[IDIOMA]}</p>
          {principal.enlace && <a className="po-boton po-boton-claro" href={principal.enlace} target="_blank" rel="noopener">{P.medios.leer}</a>}
          {principal.credito && <p className="po-credito">{principal.credito[IDIOMA]}</p>}
        </div>
      </article>
      <ul className="po-medios-lista">
        {POR_SALIR.map((medio) => (
          <li key={medio}>
            <p>
              <span>{ETIQUETAS_TIPO[IDIOMA].tv}</span>
              <strong>{medio}</strong>
              <span>[PENDIENTE: programa y enlace]</span>
            </p>
          </li>
        ))}
        {resto.slice(0, 4).map((item) => (
          <li key={item.id}>
            <a href={item.enlace || rutaMedios()} target="_blank" rel="noopener">
              <span>{ETIQUETAS_TIPO[IDIOMA][item.tipo]}</span>
              <strong>{item.titulo[IDIOMA]}</strong>
              <span>{formatearFecha(item.fecha, IDIOMA)}</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="po-enlace" href={rutaMedios()}>{P.medios.todos}</a>
    </section>
  );
}

function Proyectos() {
  const [visto, setVisto] = useState(0);
  return (
    <section className="po-proyectos" id="proyectos" data-tono="claro" data-zona="papel">
      <h2 className="po-titulo">{P.proyectos.titulo}</h2>
      <div className="po-proyectos-cuerpo">
        <ul>
          {PROYECTOS.map((proyecto, i) => {
            const contenido = (
              <>
                <span className="po-proyecto-nombre">{proyecto.nombre}</span>
                <span className="po-proyecto-tipo">{[proyecto.tipo, proyecto.anio].filter(Boolean).join(" · ")}</span>
                <span className="po-proyecto-texto">{proyecto.texto}</span>
                <span className="po-proyecto-foto">
                  {proyecto.imagen && <img src={proyecto.imagen} alt="" loading="lazy" decoding="async" />}
                  {!proyecto.imagen && P.proyectos.pendiente}
                </span>
              </>
            );
            const mirar = () => setVisto(i);
            if (!proyecto.enlace) {
              return <li key={proyecto.id} onMouseEnter={mirar}><div>{contenido}</div></li>;
            }
            let destino: "_blank" | undefined;
            if (proyecto.externo) {
              destino = "_blank";
            }
            return (
              <li key={proyecto.id} onMouseEnter={mirar} onFocus={mirar}>
                <a href={proyecto.enlace} target={destino} rel="noopener">{contenido}</a>
              </li>
            );
          })}
        </ul>
        <div className="po-proyectos-visor" aria-hidden="true">
          {PROYECTOS.map((proyecto, i) => {
            let clase = "";
            if (i === visto) {
              clase = "activo";
            }
            if (!proyecto.imagen) {
              return <span key={proyecto.id} className={clase}>{P.proyectos.pendiente}</span>;
            }
            return <img key={proyecto.id} className={clase} src={proyecto.imagen} alt="" loading="lazy" decoding="async" />;
          })}
        </div>
      </div>
      <a className="po-boton po-boton-noche" href={rutaProyectos()}>{P.proyectos.todos}</a>
    </section>
  );
}

function Investigacion() {
  return (
    <section className="po-investigacion" id="investigacion" data-tono="claro" data-zona="papel">
      <div className="po-investigacion-cab">
        <h2 className="po-titulo">{P.investigacion.titulo}</h2>
        <p className="po-parrafo">{P.investigacion.texto}</p>
      </div>
      <ul className="po-papeles">
        {PAPELES.map((papel) => (
          <li key={papel.doi} className="po-papel">
            <a href={papel.enlace}>
              <img src={papel.img} alt="" width={760} height={984} loading="lazy" decoding="async" />
              <span>{papel.fecha}</span>
              <strong>{papel.texto}</strong>
            </a>
          </li>
        ))}
      </ul>
      <a className="po-boton po-boton-noche" href="/papers/">{P.investigacion.todas}</a>
    </section>
  );
}

const REDES = [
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
    <section className="po-contacto" id="contacto" data-tono="oscuro" data-zona="noche">
      <h2 className="po-gigante">{P.contacto.titulo}</h2>
      <p className="po-parrafo">{P.contacto.texto}</p>
      <FormularioContacto alReservar={() => setAgenda(true)} />
      {agenda && <PlusaCalendar locale={IDIOMA} />}
      <nav className="po-redes" aria-label={T.contacto.redesEtiqueta}>
        {REDES.map((red) => <a key={red.nombre} href={red.enlace} target="_blank" rel="noopener">{red.nombre}</a>)}
      </nav>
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
    <div className="po" ref={raiz}>
      <Cabecera />
      <main>
        <Inicio />
        <Bide />
        <Mas />
        <Gasolinera />
        <Plusa />
        <Quien />
        <Medios />
        <Proyectos />
        <Investigacion />
        <Contacto />
      </main>
      <PieLegal />
      <Medicion />
    </div>
  );
}
