import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IDIOMA, IDIOMAS, NOMBRES_IDIOMA, T, type Idioma } from "../textos";

gsap.registerPlugin(ScrollTrigger);
import { EnDirecto, LETRAS_YG, Medicion, MetricasVivas, PieLegal, Visor, animarCifra, etiquetaAmpliar, inclinarFotos, irConTelon, type Imagen } from "../piezas";
import { CIFRAS_BERMEO, FOLLETO, METRICAS_BIDE, METRICAS_GAS, PAPELES, PIEZAS_PLUSA } from "../historia";
import { C, COLORES_CASO, ORDEN_CASOS, rutaCaso, rutaInicio, type ClaveCaso } from "./casos";

const ANCLAS: Record<ClaveCaso, string> = { plusa: "#parada-6", bideplus: "#parada-5", "gasolinera-plus": "#parada-6", galdutakoak: "#parada-3" };

const TITULOS: Record<ClaveCaso, string> = { plusa: C.plusa.titulo, bideplus: C.bideplus.titulo, "gasolinera-plus": C.gasolinera.titulo, galdutakoak: C.galdutakoak.titulo };

const TEMAS: Record<ClaveCaso, string> = { plusa: "cs-plusa", bideplus: "cs-bide", "gasolinera-plus": "cs-gas", galdutakoak: "cs-bermeo" };

const BARRAS = [
  { clase: "bide", valor: 64 },
  { clase: "oficial", valor: 39 },
  { clase: "horario", valor: 16 },
];

const FOTOS_FOLLETO = [
  [{ src: "/img/trayecto/triptico-equipo.webp", ancho: 700, alto: 1620, alt: "" }],
  [{ src: "/img/trayecto/triptico-portal.webp", ancho: 700, alto: 1624, alt: "" }, { src: "/img/trayecto/bermeo-portal.webp", ancho: 1400, alto: 740, alt: T.p3.capturaPortal }],
  [{ src: "/img/trayecto/triptico-java.webp", ancho: 700, alto: 1620, alt: "" }, { src: "/img/trayecto/bermeo-panel.webp", ancho: 1400, alto: 801, alt: T.p3.capturaPanel }],
  [{ src: "/img/trayecto/triptico-arquitectura.webp", ancho: 700, alto: 1624, alt: "" }],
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

function Movil({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="tr-movil">
      <img data-ampliar="si" src={src} alt={alt} width={540} loading="lazy" decoding="async" />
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

function CasoPlusa() {
  const capturas = [
    { src: "/img/trayecto/plusa-panel.webp", alt: C.plusa.capturas[0], ancho: 1440, alto: 900 },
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
        visual={<Movil src="/img/trayecto/plusa-app-inicio.webp" alt={C.plusa.funciones[2].titulo} />}
      />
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
                  <rect key={pieza.clave} x={pieza.x} y={pieza.y} width={pieza.w} height={pieza.h} rx="10" fill={pieza.color} />
                ))}
              </g>
            </svg>
          </div>
        </div>
        <ul className="cs-pilares">
          {C.plusa.pilares.map((pilar) => (
            <li key={pilar.titulo} className="cs-pilar">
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
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.plusa.panelTitulo}</h2>
        <p className="tr-texto">{C.plusa.panelTexto}</p>
        <div className="cs-diapos cs-diapos-plusa">
          {capturas.map((captura) => (
            <img key={captura.src} data-ampliar="si" src={captura.src} alt={captura.alt} width={captura.ancho} height={captura.alto} loading="lazy" decoding="async" />
          ))}
        </div>
      </section>
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.plusa.stackTitulo}</h2>
        <p className="tr-texto">{C.plusa.stackTexto}</p>
        <dl className="tr-claves cs-stack">
          {C.plusa.stack.map((pieza) => (
            <div key={pieza.que} className="tr-clave">
              <dt>{pieza.que}</dt>
              <dd>{pieza.como}</dd>
            </div>
          ))}
        </dl>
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
          <div className="cs-play-insignia" aria-label={`${C.gasolinera.playInsigniaSub} ${C.gasolinera.playInsigniaTienda}`}>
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
          </div>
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
        visual={<img className="cs-triptico" data-ampliar="si" src="/img/trayecto/triptico-portada.webp" alt={C.galdutakoak.portada} width={700} height={1624} decoding="async" />}
      />
      {FOLLETO.map((paso, i) => {
        let claseFotos = "cs-fotos";
        if (FOTOS_FOLLETO[i].length > 1) {
          claseFotos = "cs-fotos cs-fotos-dobles";
        }
        return (
          <section key={paso.titulo} className="cs-seccion cs-bloque">
            <div>
              <h2 className="cs-h2">{paso.titulo}</h2>
              <p className="tr-texto">{paso.texto}</p>
            </div>
            <div className={claseFotos}>
              {FOTOS_FOLLETO[i].map((foto) => (
                <img key={foto.src} data-ampliar="si" src={foto.src} alt={foto.alt || paso.titulo} width={foto.ancho} height={foto.alto} loading="lazy" decoding="async" />
              ))}
            </div>
          </section>
        );
      })}
      <section className="cs-seccion">
        <ul className="tr-cifras">
          {CIFRAS_BERMEO.map((cifra) => (
            <li key={cifra.texto} className="tr-cifra" data-valor={cifra.valor}>
              <span className="tr-cifra-num">{cifra.valor}</span>
              <span className="tr-cifra-texto">{cifra.texto}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="cs-seccion">
        <h2 className="cs-h2">{C.galdutakoak.presentacionTitulo}</h2>
        <p className="tr-texto">{T.p3.presentacion}</p>
        <p className="tr-texto">{C.galdutakoak.presentacionTexto}</p>
        <div className="cs-diapos">
          {DIAPOS.map((diapo, i) => (
            <img key={diapo} data-ampliar="si" src={`/img/trayecto/${diapo}.webp`} alt={C.galdutakoak.diapos[i]} width={1600} height={901} loading="lazy" decoding="async" />
          ))}
        </div>
      </section>
    </>
  );
}

export function Cabecera({ volver, rutaIdioma }: { volver: string; rutaIdioma: (codigo: Idioma) => string }) {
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
          <circle cx="1924.7" cy="-73.9" r="89.9" fill="#D5C6B1" />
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
  useEffect(() => {
    const el = raiz.current;
    if (!el) {
      return;
    }
    const limpiarInclinacion = inclinarFotos(el);
    const limpiarAmpliar = etiquetaAmpliar(el);
    const limpiarBase = () => {
      limpiarInclinacion();
      limpiarAmpliar();
    };
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      return limpiarBase;
    }
    const limpiarCifras: (() => void)[] = [];
    const ctx = gsap.context(() => {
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
    }, el);
    return () => {
      limpiarBase();
      limpiarCifras.forEach((fn) => fn());
      ctx.revert();
    };
  }, [clave]);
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
  if (clave === "galdutakoak") {
    cuerpo = <CasoGaldutakoak />;
  }
  return (
    <div className={`tr cs ${TEMAS[clave]}`} onClick={alPulsar} ref={raiz}>
      <Cabecera volver={rutaInicio(ANCLAS[clave])} rutaIdioma={(codigo) => rutaCaso(clave, codigo)} />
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
