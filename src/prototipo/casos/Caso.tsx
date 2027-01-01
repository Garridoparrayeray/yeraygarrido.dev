import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { IDIOMA, IDIOMAS, NOMBRES_IDIOMA, T, type Idioma } from "../textos";

gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin);
import { EnDirecto, LETRAS_YG, Medicion, MetricasVivas, PieLegal, Visor, animarCifra, esperarUsoApp, etiquetaAmpliar, inclinarFotos, irConTelon, type Imagen } from "../piezas";
import { CIFRAS_BERMEO, FOLLETO, METRICAS_BIDE, METRICAS_GAS, PAPELES, PIEZAS_PLUSA } from "../historia";
import { C, COLORES_CASO, ORDEN_CASOS, rutaCaso, rutaInicio, rutaTrayecto, type ClaveCaso } from "./casos";

const ANCLAS: Record<ClaveCaso, string> = {
  plusa: "#parada-6",
  bideplus: "#parada-5",
  "gasolinera-plus": "#gasolinera",
  ygarchive: "#parada-1",
  galdutakoak: "#parada-3",
};

const TITULOS: Record<ClaveCaso, string> = {
  plusa: C.plusa.titulo,
  bideplus: C.bideplus.titulo,
  "gasolinera-plus": C.gasolinera.titulo,
  ygarchive: C.ygarchive.titulo,
  galdutakoak: C.galdutakoak.titulo,
};

const TEMAS: Record<ClaveCaso, string> = {
  plusa: "cs-plusa",
  bideplus: "cs-bide",
  "gasolinera-plus": "cs-gas",
  ygarchive: "cs-ygarchive",
  galdutakoak: "cs-bermeo",
};

const APP_USO_CASO: Partial<Record<ClaveCaso, string>> = {
  bideplus: "bide-plus",
  "gasolinera-plus": "gasolinera-plus",
};

const CASOS_CON_ENTRADA = new Set<ClaveCaso>(["bideplus", "gasolinera-plus", "galdutakoak", "plusa"]);

const BARRAS = [
  { clase: "bide", valor: 64 },
  { clase: "oficial", valor: 39 },
  { clase: "horario", valor: 16 },
];

const VISTAS_BERMEO = [
  { src: "/img/trayecto/bermeo-panel.webp", ancho: 1400, alto: 801 },
  { src: "/img/trayecto/bermeo-portal.webp", ancho: 1400, alto: 740 },
  { src: "/img/trayecto/diapo-arquitectura.webp", ancho: 1600, alto: 901 },
];

const TRIPTICO_BERMEO = [
  { src: "/img/trayecto/triptico-portada.webp", ancho: 700, alto: 1624 },
  { src: "/img/trayecto/triptico-equipo.webp", ancho: 700, alto: 1620 },
  { src: "/img/trayecto/triptico-portal.webp", ancho: 700, alto: 1624 },
  { src: "/img/trayecto/triptico-java.webp", ancho: 700, alto: 1620 },
  { src: "/img/trayecto/triptico-arquitectura.webp", ancho: 700, alto: 1624 },
];

const DIAPOS = ["diapo-portada", "diapo-arquitectura", "diapo-ecodiseno", "diapo-retos"];

const guardarIdioma = (codigo: Idioma) => {
  try {
    localStorage.setItem("portfolio_lang", codigo);
  } catch {
  }
};

function Externo({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Movil({ src, alt, carga = "lazy" }: { src: string; alt: string; carga?: "lazy" | "eager" }) {
  return (
    <figure className="tr-movil">
      <img data-ampliar="si" src={src} alt={alt} width={540} loading={carga} decoding="async" />
    </figure>
  );
}

function Fichas({ fichas, imagenes }: { fichas: { etiqueta: string; titulo: string; texto: string; dato: string }[]; imagenes: string[] }) {
  return (
    <div className="cs-fichas">
      {fichas.map((ficha, i) => (
        <article key={ficha.etiqueta} className="cs-ficha">
          <Movil src={imagenes[i]} alt={ficha.titulo} />
          <div>
            <p className="cs-ficha-etiqueta">{ficha.etiqueta}</p>
            <h3 className="cs-ficha-titulo">{ficha.titulo}</h3>
            <p className="cs-ficha-texto">{ficha.texto}</p>
            {ficha.dato && <span className="cs-ficha-dato">{ficha.dato}</span>}
          </div>
        </article>
      ))}
    </div>
  );
}

function Portada({ ambito, titulo, entrada, acciones, extra, visual }: { ambito: string; titulo: string; entrada: string; acciones: ReactNode; extra?: ReactNode; visual: ReactNode }) {
  return (
    <section className="cs-portada">
      <div className="cs-portada-texto">
        <p className="cs-ambito">{ambito}</p>
        <h1 className="tr-titulo cs-titulo">{titulo}</h1>
        <p className="tr-texto">{entrada}</p>
        <div className="tr-acciones">{acciones}</div>
        {extra}
      </div>
      <div className="cs-portada-visual">{visual}</div>
    </section>
  );
}

const FAMILIA_PLUSA: { nombre: string; color: string; caso?: ClaveCaso }[] = [
  { nombre: "Bide+", color: "#3FB68B", caso: "bideplus" },
  { nombre: "Gasolinera+", color: "#FF7A1A", caso: "gasolinera-plus" },
  { nombre: "Gastro+", color: "#E2577C" },
  { nombre: "Gastro+ Business", color: "#F5F3EE" },
];

const COLORES_PILAR_PLUSA = ["#3FB68B", "#FF7A1A", "#E2577C"];

function FranjaPlusa() {
  return (
    <div className="cs-plusa-franja" aria-hidden="true">
      <span style={{ backgroundColor: "#3FB68B" }} />
      <span style={{ backgroundColor: "#FF7A1A" }} />
      <span style={{ backgroundColor: "#E2577C" }} />
      <span style={{ backgroundColor: "#F5F3EE" }} />
    </div>
  );
}

function CasoPlusa() {
  const capturas = [
    { src: "/img/trayecto/plusa-panel.webp", alt: C.plusa.capturas[0], ancho: 1440, alto: 1047 },
    { src: "/img/trayecto/plusa-lanzador.webp", alt: C.plusa.capturas[1], ancho: 1440, alto: 900 },
    { src: "/img/trayecto/plusa-web.webp", alt: C.plusa.capturas[2], ancho: 1440, alto: 900 },
  ];
  return (
    <>
      <Portada
        ambito={C.plusa.ambito}
        titulo={C.plusa.titulo}
        entrada={C.plusa.entrada}
        acciones={<Externo className="tr-boton tr-boton-claro" href="https://plusa.es/">{C.plusa.visitar}</Externo>}
        extra={
          <ul className="cs-plusa-familia" aria-label="Plusa">
            {FAMILIA_PLUSA.map((app) => (
              <li key={app.nombre}>
                {app.caso ? (
                  <a href={rutaCaso(app.caso)} onClick={(evento) => irConTelon(evento, COLORES_CASO[app.caso as ClaveCaso])}>
                    <i style={{ backgroundColor: app.color }} aria-hidden="true" />
                    <span>{app.nombre}</span>
                  </a>
                ) : (
                  <span className="cs-plusa-familia-item">
                    <i style={{ backgroundColor: app.color }} aria-hidden="true" />
                    <span>{app.nombre}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        }
        visual={<Movil src="/img/trayecto/plusa-app-inicio.webp" alt={C.plusa.funciones[2].titulo} carga="eager" />}
      />
      <FranjaPlusa />
      <div className="cs-plusa-claro">
        <div className="cs-plusa-interior">
          <section className="cs-seccion">
            <div className="cs-marca-grid">
              <div>
                <h2 className="cs-h2">{C.plusa.marcaTitulo}</h2>
                <p className="tr-texto">{C.plusa.marcaTexto1}</p>
                <p className="tr-texto">{C.plusa.marcaTexto2}</p>
              </div>
              <div className="cs-plusa-emblema" aria-hidden="true">
                <svg viewBox="-320 -320 640 640">
                  <g transform="rotate(-8)">
                    {PIEZAS_PLUSA.map((pieza) => (
                      <rect key={pieza.clave} x={pieza.x} y={pieza.y} width={pieza.w} height={pieza.h} rx="12" fill={pieza.color} />
                    ))}
                  </g>
                </svg>
              </div>
            </div>
            <ul className="cs-pilares">
              {C.plusa.pilares.map((pilar, i) => (
                <li key={pilar.titulo} className="cs-pilar">
                  <span className="cs-pilar-marca" style={{ backgroundColor: COLORES_PILAR_PLUSA[i % COLORES_PILAR_PLUSA.length] }} aria-hidden="true" />
                  <h3>{pilar.titulo}</h3>
                  <p>{pilar.texto}</p>
                </li>
              ))}
            </ul>
          </section>
          <section className="cs-seccion">
            <h2 className="cs-h2">{C.plusa.movilTitulo}</h2>
            <p className="tr-texto">{C.plusa.movilTexto}</p>
            <Fichas
              fichas={C.plusa.funciones}
              imagenes={[
                "/img/trayecto/plusa-app-elegir.webp",
                "/img/trayecto/plusa-app-atajos-config.webp",
                "/img/trayecto/plusa-app-inicio.webp",
                "/img/trayecto/plusa-app-atajos.webp",
                "/img/trayecto/plusa-app-mas.webp",
                "/img/trayecto/plusa-movil-portal.webp",
              ]}
            />
          </section>
        </div>
      </div>
      <FranjaPlusa />
      <section className="cs-seccion cs-plusa-oscuro-primera">
        <h2 className="cs-h2">{C.plusa.panelTitulo}</h2>
        <p className="tr-texto">{C.plusa.panelTexto}</p>
        <div className="cs-diapos cs-diapos-plusa">
          {capturas.map((captura) => (
            <img key={captura.src} data-ampliar="si" src={captura.src} alt={captura.alt} width={captura.ancho} height={captura.alto} loading="lazy" decoding="async" />
          ))}
        </div>
        <div className="tr-acciones">
          <Externo className="tr-boton tr-boton-claro" href="https://plusa.es/">{C.plusa.visitar}</Externo>
        </div>
      </section>
    </>
  );
}

function CasoBide() {
  return (
    <>
      <Portada
        ambito={C.bideplus.ambito}
        titulo={C.bideplus.titulo}
        entrada={C.bideplus.entrada}
        acciones={<Externo className="tr-boton tr-boton-claro" href="https://www.bideplus.eus/">{T.p5.abrir}</Externo>}
        extra={<MetricasVivas app="bide-plus" fijas={METRICAS_BIDE} />}
        visual={<EnDirecto />}
      />
      <section className="cs-seccion">
        <h2 className="cs-h2">{T.p5.titulo}</h2>
        <p className="tr-texto">{T.p5.texto1}</p>
        <p className="tr-texto">{T.p5.texto2}</p>
        <div className="cs-hitos">
          {["/img/trayecto/bizkaibus-primera.webp", "/img/trayecto/bide-euskadi.webp", "/img/trayecto/bide-05.webp"].map((img, i) => (
            <article key={img} className="cs-hito">
              <Movil src={img} alt={T.p5.pasos[i].titulo} />
              <p className="cs-ficha-etiqueta">{T.p5.pasos[i].etiqueta}</p>
              <h3 className="cs-ficha-titulo">{T.p5.pasos[i].titulo}</h3>
              <p className="cs-ficha-texto">{T.p5.pasos[i].texto}</p>
              <span className="cs-ficha-dato">{T.p5.pasos[i].dato}</span>
            </article>
          ))}
        </div>
      </section>
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.comun.funciones}</h2>
        <Fichas fichas={C.bideplus.funciones} imagenes={["/img/trayecto/bide-01.webp", "/img/trayecto/bide-02.webp", "/img/trayecto/bide-03.webp", "/img/trayecto/bide-04.webp"]} />
        <p className="tr-texto cs-nota-final">{T.p5.texto3}</p>
      </section>
      <section className="cs-seccion">
        <h2 className="cs-h2">{T.p5.pruebaTitulo}</h2>
        {BARRAS.map((barra, i) => (
          <div key={barra.clase} className={`tr-barra ${barra.clase}`}>
            <span className="tr-etiqueta">{T.p5.barras[i]}</span>
            <div className="tr-pista">
              <div className="tr-relleno" style={{ width: `${barra.valor}%` }} />
            </div>
            <span className="tr-valor">{T.porcentaje(barra.valor)}</span>
          </div>
        ))}
        <p className="tr-nota">{T.p5.nota}</p>
        <div className="tr-acciones">
          <a className="tr-boton tr-boton-borde" href="/papers/paired-evaluation/">{T.p5.estudio}</a>
        </div>
      </section>
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.bideplus.metodoTitulo}</h2>
        <p className="tr-texto">{C.bideplus.metodoTexto}</p>
        <ul className="tr-papeles">
          {PAPELES.map((papel) => (
            <li key={papel.doi} className="tr-papel">
              <a className="tr-papel-portada" href={papel.enlace} aria-label={T.p8.leer(papel.texto)}>
                <img src={papel.img} alt="" width={760} height={984} loading="lazy" decoding="async" />
              </a>
              <div className="tr-papel-datos">
                <p className="tr-papel-fecha">{papel.fecha}</p>
                <p className="tr-papel-texto">{papel.texto}</p>
                <Externo className="tr-papel-doi" href={`https://doi.org/${papel.doi}`}>DOI {papel.doi}</Externo>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function CasoGas() {
  const codigo = T.p6.pasos[T.p6.pasos.length - 1];
  return (
    <>
      <Portada
        ambito={C.gasolinera.ambito}
        titulo={C.gasolinera.titulo}
        entrada={C.gasolinera.entrada}
        acciones={<Externo className="tr-boton tr-boton-gas" href="https://gasolineraplus.app">{T.p6.boton}</Externo>}
        extra={<MetricasVivas app="gasolinera-plus" fijas={METRICAS_GAS} />}
        visual={
          <div className="tr-movil cs-logo" aria-hidden="true">
            <span className="tr-dorso-logo tr-dorso-gas">GASOLINERA<span className="tr-mas-gas">+</span></span>
          </div>
        }
      />
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.gasolinera.origenTitulo}</h2>
        <p className="tr-texto">{T.p6.texto}</p>
      </section>
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.comun.funciones}</h2>
        <Fichas fichas={C.gasolinera.funciones} imagenes={["/img/trayecto/gasolinera-01.webp", "/img/trayecto/gasolinera-02.webp", "/img/trayecto/gasolinera-03.webp", "/img/trayecto/gasolinera-04.webp"]} />
      </section>
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.gasolinera.informesTitulo}</h2>
        <p className="tr-texto">{C.gasolinera.informesTexto}</p>
        <ul className="cs-informes">
          {C.gasolinera.informes.map((informe) => (
            <li key={informe.enlace}>
              <Externo className="cs-informe" href={informe.enlace}>
                <strong>{informe.titulo}</strong>
                <span>{informe.fuente}</span>
              </Externo>
            </li>
          ))}
        </ul>
      </section>
      <section className="cs-seccion">
        <div className="cs-play">
          <div className="cs-play-texto">
            <p className="cs-play-etiqueta">{C.gasolinera.playEtiqueta}</p>
            <h2 className="cs-h2">{C.gasolinera.playTitulo}</h2>
            <p className="tr-texto">{C.gasolinera.playTexto}</p>
          </div>
          <a className="cs-play-insignia" href="https://play.google.com/store/apps/details?id=app.vercel.gasolineraplus&referrer=utm_source%3Dyeraygarrido%26utm_medium%3Dcaso" target="_blank" rel="noopener noreferrer" aria-label={`${C.gasolinera.playInsigniaSub} ${C.gasolinera.playInsigniaTienda}`}>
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
        </div>
      </section>
      <section className="cs-seccion">
        <h2 className="cs-h2">{codigo.titulo}</h2>
        <p className="tr-texto">{codigo.texto}</p>
        <div className="tr-acciones">
          <Externo className="tr-boton tr-boton-borde" href="https://github.com/Garridoparrayeray/gasolinera-plus">{T.p3.codigo}</Externo>
        </div>
      </section>
    </>
  );
}

function CasoGaldutakoak() {
  return (
    <>
      <Portada
        ambito={C.galdutakoak.ambito}
        titulo={C.galdutakoak.titulo}
        entrada={T.p3.texto}
        acciones={<Externo className="tr-boton tr-boton-claro" href="https://github.com/Garridoparrayeray/Talde14_Erronka_CIFPZornotzaLHII">{T.p3.codigo}</Externo>}
        extra={
          <ul className="tr-metricas">
            {CIFRAS_BERMEO.map((cifra) => (
              <li key={cifra.texto}>
                <strong>{cifra.valor}</strong> <span>{cifra.texto}</span>
              </li>
            ))}
          </ul>
        }
        visual={
          <figure className="cs-bermeo-ventana">
            <div className="cs-bermeo-barra" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>Galdutakoak · JavaFX</span>
            </div>
            <img data-ampliar="si" src="/img/trayecto/bermeo-panel.webp" alt={C.galdutakoak.portada} width={1400} height={801} decoding="async" />
          </figure>
        }
      />
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.galdutakoak.appTitulo}</h2>
        <p className="tr-texto">{C.galdutakoak.appTexto}</p>
        <div className="cs-bermeo-vistas">
          {C.galdutakoak.vistas.map((vista, i) => (
            <article key={vista.etiqueta} className="cs-bermeo-vista">
              <figure className="cs-bermeo-captura">
                <img
                  data-ampliar="si"
                  src={VISTAS_BERMEO[i].src}
                  alt={vista.titulo}
                  width={VISTAS_BERMEO[i].ancho}
                  height={VISTAS_BERMEO[i].alto}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div className="cs-bermeo-vista-texto">
                <p className="cs-ficha-etiqueta">{vista.etiqueta}</p>
                <h3>{vista.titulo}</h3>
                <p className="cs-ficha-texto">{vista.texto}</p>
                <span className="cs-ficha-dato">{vista.dato}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.galdutakoak.historiaTitulo}</h2>
        <ul className="cs-bermeo-historia">
          {FOLLETO.map((paso) => (
            <li key={paso.titulo} className="cs-pilar">
              <h3>{paso.titulo}</h3>
              <p>{paso.texto}</p>
            </li>
          ))}
        </ul>
        <div className="cs-bermeo-triptico">
          {TRIPTICO_BERMEO.map((panel, i) => (
            <img
              key={panel.src}
              data-ampliar="si"
              src={panel.src}
              alt={C.galdutakoak.tripticoAlt[i]}
              width={panel.ancho}
              height={panel.alto}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </section>
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.galdutakoak.presentacionTitulo}</h2>
        <p className="tr-texto">{T.p3.presentacion}</p>
        <p className="tr-texto">{C.galdutakoak.presentacionTexto}</p>
        <div className="cs-diapos cs-diapos-bermeo">
          {DIAPOS.map((diapo, i) => (
            <img key={diapo} data-ampliar="si" src={`/img/trayecto/${diapo}.webp`} alt={C.galdutakoak.diapos[i]} width={1600} height={901} loading="lazy" decoding="async" />
          ))}
        </div>
      </section>
    </>
  );
}

function CasoYGArchive() {
  const capturasEscritorio = [
    { src: "/img/projects/archive2.webp", alt: C.ygarchive.capturas[0], ancho: 1172, alto: 580 },
    { src: "/img/projects/archive5.webp", alt: C.ygarchive.capturas[1], ancho: 1852, alto: 910 },
    { src: "/img/projects/archive4.webp", alt: C.ygarchive.capturas[2], ancho: 1852, alto: 898 },
    { src: "/img/projects/archive3.webp", alt: C.ygarchive.capturas[3], ancho: 1847, alto: 896 },
  ];
  return (
    <>
      <Portada
        ambito={C.ygarchive.ambito}
        titulo={C.ygarchive.titulo}
        entrada={C.ygarchive.entrada}
        acciones={<Externo className="tr-boton tr-boton-claro" href="https://archive.yeraygarrido.dev/">{C.ygarchive.visitar}</Externo>}
        visual={
          <figure className="cs-marco-archivo">
            <img data-ampliar="si" src="/img/trayecto/ygarchive-entrada.webp" alt={C.ygarchive.titulo} width={1600} height={1000} decoding="async" />
          </figure>
        }
      />
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.ygarchive.historiaTitulo}</h2>
        <p className="tr-texto">{C.ygarchive.historiaTexto1}</p>
        <p className="tr-texto">{C.ygarchive.historiaTexto2}</p>
        <ul className="cs-pilares">
          {C.ygarchive.pilares.map((pilar) => (
            <li key={pilar.titulo} className="cs-pilar">
              <h3>{pilar.titulo}</h3>
              <p>{pilar.texto}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.ygarchive.movilTitulo}</h2>
        <p className="tr-texto">{C.ygarchive.movilTexto}</p>
        <Fichas
          fichas={C.ygarchive.funciones}
          imagenes={[
            "/img/projects/archive_mobile1.webp",
            "/img/projects/archive_mobile2.webp",
            "/img/projects/archive_mobile3.webp",
          ]}
        />
      </section>
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.ygarchive.escritorioTitulo}</h2>
        <p className="tr-texto">{C.ygarchive.escritorioTexto}</p>
        <div className="cs-diapos cs-diapos-archivo">
          {capturasEscritorio.map((captura) => (
            <img key={captura.src} data-ampliar="si" src={captura.src} alt={captura.alt} width={captura.ancho} height={captura.alto} loading="lazy" decoding="async" />
          ))}
        </div>
        <div className="tr-acciones">
          <Externo className="tr-boton tr-boton-claro" href="https://archive.yeraygarrido.dev/">{C.ygarchive.visitar}</Externo>
        </div>
      </section>
    </>
  );
}

export function Cabecera({ volver, rutaIdioma, clave }: { volver: string; rutaIdioma: (codigo: Idioma) => string; clave?: ClaveCaso }) {
  const irAtras = (evento: MouseEvent<HTMLAnchorElement>) => {
    if (window.history.length > 1 && document.referrer) {
      try {
        const origen = new URL(document.referrer);
        if (origen.origin === window.location.origin) {
          evento.preventDefault();
          window.history.back();
        }
      } catch {
      }
    }
  };
  return (
    <header className="tr-cab cs-cab">
      <a className="tr-logo" href={rutaInicio("")} aria-label={T.cabecera.inicio}>
        <svg viewBox="-87.8 -859.8 2196.3 969.7" aria-hidden="true">
          <path fill="#F5F3EE" d={LETRAS_YG} />
          {clave === "plusa" ? (
            <g className="tr-logo-quesitos" transform="rotate(-53 1924.7 -73.9)">
              <path fill="#FFFFFF" d="M1924.7,-73.9 L1924.7,-163.8 A89.9,89.9 0 0,1 2014.6,-73.9 Z" />
              <path fill="#FF7A1A" d="M1924.7,-73.9 L2014.6,-73.9 A89.9,89.9 0 0,1 1924.7,16.0 Z" />
              <path fill="#E2577C" d="M1924.7,-73.9 L1924.7,16.0 A89.9,89.9 0 0,1 1834.8,-73.9 Z" />
              <path fill="#3FB68B" d="M1924.7,-73.9 L1834.8,-73.9 A89.9,89.9 0 0,1 1924.7,-163.8 Z" />
            </g>
          ) : (
            <circle cx="1924.7" cy="-73.9" r="89.9" fill="#D5C6B1" />
          )}
        </svg>
      </a>
      <a className="cs-volver" href={volver} onClick={irAtras}>
        <span aria-hidden="true">←</span> {C.comun.volver}
      </a>
      <div className="tr-idiomas" role="group" aria-label={T.cabecera.idioma}>
        {IDIOMAS.map((codigo) => {
          let activo = "";
          let actual: "true" | undefined;
          if (codigo === IDIOMA) {
            activo = "activo";
            actual = "true";
          }
          return (
            <a key={codigo} className={activo} href={rutaIdioma(codigo)} hrefLang={codigo} lang={codigo} aria-label={NOMBRES_IDIOMA[codigo]} aria-current={actual} onClick={() => guardarIdioma(codigo)}>
              {codigo.toUpperCase()}
            </a>
          );
        })}
      </div>
    </header>
  );
}

export function Pie({ siguiente }: { siguiente?: ClaveCaso }) {
  return (
    <footer className="cs-pie">
      {siguiente && (
        <a className="cs-siguiente" href={rutaCaso(siguiente)} onClick={(evento) => irConTelon(evento, COLORES_CASO[siguiente])}>
          <span>{C.comun.siguiente}</span>
          <strong>{TITULOS[siguiente]}</strong>
        </a>
      )}
      <div>
        <h2 className="cs-h2">{T.contacto.titulo}</h2>
        <p className="tr-texto">{T.contacto.texto}</p>
        <div className="tr-acciones">
          <a className="tr-boton tr-boton-claro" href={rutaInicio("#contacto")}>{C.comun.escribir}</a>
        </div>
      </div>
    </footer>
  );
}

export default function Caso({ clave }: { clave: ClaveCaso }) {
  const [ampliada, setAmpliada] = useState<Imagen | null>(null);
  const raiz = useRef<HTMLDivElement>(null);
  const appUso = APP_USO_CASO[clave];
  const conEntrada = CASOS_CON_ENTRADA.has(clave);
  useEffect(() => {
    const el = raiz.current;
    if (!el) {
      return;
    }
    let cancelado = false;
    const limpiarInclinacion = inclinarFotos(el);
    const limpiarAmpliar = etiquetaAmpliar(el);
    const limpiarBase = () => {
      limpiarInclinacion();
      limpiarAmpliar();
    };
    const capaCarga = el.querySelector<HTMLElement>(".cs-entrada");
    const conMovimiento = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const limpiarCifras: (() => void)[] = [];
    const ctx = gsap.context(() => {}, el);

    const arrancarAnimaciones = () => {
      if (cancelado) {
        return;
      }
      if (capaCarga) {
        if (conMovimiento) {
          gsap.to(capaCarga, { autoAlpha: 0, duration: 0.42, ease: "power2.out" });
        } else {
          gsap.set(capaCarga, { autoAlpha: 0 });
        }
      }
      if (!conMovimiento) {
        return;
      }
      ctx.add(() => {
        const portadaTexto = gsap.utils.toArray<HTMLElement>(".cs-portada-texto > *", el);
        if (portadaTexto.length > 0) {
          gsap.from(portadaTexto, {
            autoAlpha: 0,
            y: 20,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          });
        }
        const portadaVisual = el.querySelector<HTMLElement>(".cs-portada-visual");
        if (portadaVisual) {
          gsap.from(portadaVisual, {
            autoAlpha: 0,
            y: 26,
            scale: 0.985,
            duration: 0.8,
            delay: 0.16,
            ease: "power3.out",
            clearProps: "transform",
          });
        }
        gsap.utils.toArray<HTMLElement>(".cs-portada .tr-metricas strong", el).forEach((dato, i) => {
          limpiarCifras.push(animarCifra(dato, undefined, 0.28 + i * 0.08));
        });

        gsap.utils.toArray<HTMLElement>(".cs-seccion .cs-h2, .cs-seccion > .tr-texto, .cs-bloque > div", el).forEach((nodo) => {
          gsap.from(nodo, {
            autoAlpha: 0,
            y: 22,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: nodo, start: "top 90%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>(".cs-ficha, .cs-pilar, .cs-hito, .cs-play, .cs-fotos img, .cs-diapos img, .cs-informe, .cs-stack .tr-clave, .tr-papel, .cs-plusa-emblema", el).forEach((nodo) => {
          gsap.from(nodo, {
            autoAlpha: 0,
            y: 28,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: nodo, start: "top 90%", once: true },
          });
        });

        const emblema = el.querySelector<HTMLElement>(".cs-plusa-emblema");
        if (emblema) {
          const piezas = gsap.utils.toArray<SVGRectElement>("rect", emblema);
          gsap.from(piezas, {
            autoAlpha: 0,
            scale: 0.78,
            svgOrigin: "0 0",
            duration: 0.7,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: { trigger: emblema, start: "top 88%", once: true },
          });
        }

        gsap.utils.toArray<HTMLElement>(".tr-barra", el).forEach((fila, i) => {
          const barra = fila.querySelector<HTMLElement>(".tr-relleno");
          const valor = fila.querySelector<HTMLElement>(".tr-valor");
          const retraso = i * 0.12;
          if (barra) {
            gsap.from(barra, {
              scaleX: 0,
              duration: 1.05,
              delay: retraso,
              ease: "power3.out",
              scrollTrigger: { trigger: fila, start: "top 90%", once: true },
            });
          }
          if (valor) {
            limpiarCifras.push(animarCifra(valor, fila, retraso));
          }
        });

        gsap.utils.toArray<HTMLElement>(".tr-cifra", el).forEach((cifra, i) => {
          const numero = cifra.querySelector<HTMLElement>(".tr-cifra-num");
          gsap.from(cifra, {
            autoAlpha: 0,
            y: 20,
            duration: 0.65,
            delay: i * 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: cifra, start: "top 90%", once: true },
          });
          if (numero) {
            limpiarCifras.push(animarCifra(numero, cifra, i * 0.08));
          }
        });
      });
    };

    let giroCarga: gsap.core.Tween | null = null;
    const esperarListo = () =>
      appUso ? Promise.all([document.fonts.ready, esperarUsoApp(appUso)]) : document.fonts.ready;

    if (conEntrada && capaCarga && conMovimiento) {
      let listo = false;
      esperarListo().then(() => {
        listo = true;
      });
      const cruzPlusa = capaCarga.querySelector<SVGGElement>(".cs-entrada-cruz-plusa");
      const quesitosCarga = capaCarga.querySelector<SVGGElement>(".cs-entrada-quesitos");
      const puntoCarga = capaCarga.querySelector<SVGPathElement>(".cs-entrada-punto");

      if (cruzPlusa && quesitosCarga) {
        gsap.set(cruzPlusa, { autoAlpha: 0, scale: 0.62, svgOrigin: "1924.7 -73.9" });
        const cerrarPlusa = () => {
          if (cancelado) {
            return;
          }
          const cierre = gsap.timeline({
            onComplete: () => {
              window.requestAnimationFrame(() => arrancarAnimaciones());
            },
          });
          cierre.to(cruzPlusa, { autoAlpha: 0, scale: 0.62, svgOrigin: "1924.7 -73.9", duration: 0.18, ease: "power2.in" }, 0);
          cierre.to(quesitosCarga, { autoAlpha: 1, scale: 1, svgOrigin: "1924.7 -73.9", duration: 0.2, ease: "power2.out" }, 0.04);
        };
        const girarPlusa = () => {
          if (cancelado) {
            return;
          }
          giroCarga = gsap.to(cruzPlusa, {
            rotation: "+=360",
            svgOrigin: "1924.7 -73.9",
            duration: 0.52,
            ease: "power2.inOut",
            onComplete: () => {
              if (cancelado) {
                return;
              }
              if (!listo) {
                girarPlusa();
              } else {
                cerrarPlusa();
              }
            },
          });
        };
        const inicioPlusa = gsap.timeline();
        inicioPlusa.to(quesitosCarga, { autoAlpha: 0, scale: 0.55, svgOrigin: "1924.7 -73.9", duration: 0.18, ease: "power2.in" }, 0.1);
        inicioPlusa.to(cruzPlusa, { autoAlpha: 1, scale: 1.08, svgOrigin: "1924.7 -73.9", duration: 0.22, ease: "power2.out" }, 0.14);
        inicioPlusa.call(girarPlusa, [], 0.2);
      } else if (puntoCarga) {
        const circulo = "M1834.8,-73.9a89.9,89.9 0 1,0 179.8,0a89.9,89.9 0 1,0 -179.8,0z";
        const cruz = "M1897.7,-178.9h54v78h78v54h-78v78h-54v-78h-78v-54h78z";
        const cerrarCarga = () => {
          if (cancelado) {
            return;
          }
          const cierre = gsap.timeline({
            onComplete: () => {
              window.requestAnimationFrame(() => arrancarAnimaciones());
            },
          });
          cierre.to(puntoCarga, { scale: 1, svgOrigin: "1924.7 -73.9", duration: 0.14 }, 0);
          cierre.to(puntoCarga, { morphSVG: circulo, duration: 0.18, ease: "power2.inOut" }, 0.02);
        };
        const girarCarga = () => {
          if (cancelado) {
            return;
          }
          giroCarga = gsap.to(puntoCarga, {
            rotation: "+=360",
            svgOrigin: "1924.7 -73.9",
            duration: 0.48,
            ease: "power2.inOut",
            onComplete: () => {
              if (cancelado) {
                return;
              }
              if (!listo) {
                girarCarga();
              } else {
                cerrarCarga();
              }
            },
          });
        };
        const inicioCarga = gsap.timeline();
        inicioCarga.to(puntoCarga, { morphSVG: cruz, duration: 0.22, ease: "power2.inOut" }, 0.08);
        inicioCarga.to(puntoCarga, { scale: 1.16, svgOrigin: "1924.7 -73.9", duration: 0.2, ease: "power2.out" }, 0.12);
        inicioCarga.call(girarCarga, [], 0.18);
      } else {
        esperarListo().then(() => {
          window.requestAnimationFrame(() => arrancarAnimaciones());
        });
      }
    } else if (conEntrada) {
      esperarListo().then(() => {
        window.requestAnimationFrame(() => arrancarAnimaciones());
      });
    } else {
      arrancarAnimaciones();
    }

    return () => {
      cancelado = true;
      if (giroCarga) {
        giroCarga.kill();
      }
      limpiarBase();
      limpiarCifras.forEach((fn) => fn());
      ctx.revert();
    };
  }, [clave, appUso, conEntrada]);
  const alPulsar = (evento: MouseEvent<HTMLDivElement>) => {
    const imagen = (evento.target as Element).closest("img[data-ampliar]") as HTMLImageElement | null;
    if (imagen) {
      setAmpliada({ src: imagen.currentSrc || imagen.src, alt: imagen.alt });
    }
  };
  let cuerpo = <CasoPlusa />;
  if (clave === "bideplus") {
    cuerpo = <CasoBide />;
  }
  if (clave === "gasolinera-plus") {
    cuerpo = <CasoGas />;
  }
  if (clave === "ygarchive") {
    cuerpo = <CasoYGArchive />;
  }
  if (clave === "galdutakoak") {
    cuerpo = <CasoGaldutakoak />;
  }
  return (
    <div className={`tr cs ${TEMAS[clave]}`} onClick={alPulsar} ref={raiz}>
      {conEntrada && (
        <div className="tr-entrada cs-entrada" aria-hidden="true">
          <svg className="tr-entrada-logo" viewBox="-87.8 -859.8 2196.3 969.7">
            <path fill="#F5F3EE" d={LETRAS_YG} />
            {clave === "plusa" ? (
              <>
                <g className="cs-entrada-quesitos" transform="rotate(-53 1924.7 -73.9)">
                  <path fill="#FFFFFF" d="M1924.7,-73.9 L1924.7,-163.8 A89.9,89.9 0 0,1 2014.6,-73.9 Z" />
                  <path fill="#FF7A1A" d="M1924.7,-73.9 L2014.6,-73.9 A89.9,89.9 0 0,1 1924.7,16.0 Z" />
                  <path fill="#E2577C" d="M1924.7,-73.9 L1924.7,16.0 A89.9,89.9 0 0,1 1834.8,-73.9 Z" />
                  <path fill="#3FB68B" d="M1924.7,-73.9 L1834.8,-73.9 A89.9,89.9 0 0,1 1924.7,-163.8 Z" />
                </g>
                <g className="cs-entrada-cruz-plusa">
                  <g transform="translate(1924.7 -73.9) scale(0.56) rotate(-8)">
                    {PIEZAS_PLUSA.map((pieza) => (
                      <rect key={pieza.clave} x={pieza.x} y={pieza.y} width={pieza.w} height={pieza.h} rx="10" fill={pieza.color} />
                    ))}
                  </g>
                </g>
              </>
            ) : (
              <path className="cs-entrada-punto" fill="#D5C6B1" d="M1834.8,-73.9a89.9,89.9 0 1,0 179.8,0a89.9,89.9 0 1,0 -179.8,0z" />
            )}
          </svg>
        </div>
      )}
      <Cabecera volver={rutaTrayecto(ANCLAS[clave])} rutaIdioma={(codigo) => rutaCaso(clave, codigo)} clave={clave} />
      <main className="cs-main">
        {cuerpo}
        <Pie siguiente={ORDEN_CASOS[(ORDEN_CASOS.indexOf(clave) + 1) % ORDEN_CASOS.length]} />
      </main>
      <PieLegal />
      <Medicion />
      {ampliada && <Visor imagen={ampliada} alCerrar={setAmpliada} />}
    </div>
  );
}
