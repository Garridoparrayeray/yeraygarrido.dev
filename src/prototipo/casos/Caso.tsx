import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { IDIOMA, IDIOMAS, NOMBRES_IDIOMA, T, type Idioma } from "../textos";
import { EnDirecto, LETRAS_YG, Medicion, MetricasVivas, PieLegal, Visor, inclinarFotos, irConTelon, type Imagen } from "../piezas";
import { CIFRAS_BERMEO, FOLLETO, METRICAS_BIDE, METRICAS_GAS, PAPELES } from "../historia";
import { C, COLORES_CASO, ORDEN_CASOS, rutaCaso, rutaInicio, type ClaveCaso } from "./casos";

const ANCLAS: Record<ClaveCaso, string> = { bideplus: "#parada-5", "gasolinera-plus": "#parada-6", galdutakoak: "#parada-3" };

const TITULOS: Record<ClaveCaso, string> = { bideplus: C.bideplus.titulo, "gasolinera-plus": C.gasolinera.titulo, galdutakoak: C.galdutakoak.titulo };

const TEMAS: Record<ClaveCaso, string> = { bideplus: "cs-bide", "gasolinera-plus": "cs-gas", galdutakoak: "cs-bermeo" };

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
            <li key={cifra.texto} className="tr-cifra">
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
  return (
    <header className="tr-cab cs-cab">
      <a className="tr-logo" href={rutaInicio("")} aria-label={T.cabecera.inicio}>
        <svg viewBox="-87.8 -859.8 2196.3 969.7" aria-hidden="true">
          <path fill="#F5F3EE" d={LETRAS_YG} />
          <circle cx="1924.7" cy="-73.9" r="89.9" fill="#D5C6B1" />
        </svg>
      </a>
      <a className="cs-volver" href={volver}>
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
    if (!raiz.current) {
      return;
    }
    return inclinarFotos(raiz.current);
  }, []);
  const alPulsar = (evento: MouseEvent<HTMLDivElement>) => {
    const imagen = (evento.target as Element).closest("img[data-ampliar]") as HTMLImageElement | null;
    if (imagen) {
      setAmpliada({ src: imagen.currentSrc || imagen.src, alt: imagen.alt });
    }
  };
  let cuerpo = <CasoBide />;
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
