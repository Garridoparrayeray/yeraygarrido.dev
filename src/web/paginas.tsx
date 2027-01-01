import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import otros from "../data/otherProjects.json";
import hitos from "../data/recorrido.json";
import fotos from "../data/fotos.json";
import { APARICIONES, formatearFecha, type Aparicion } from "./medios";
import { IDIOMA, PROYECTOS, SECCIONES, ruta, type Clave, type ClaveProyecto, type ClaveSeccion, type Idioma } from "./rutas";
import { T, conMiles } from "./textos";
import { FICHAS, PLAY, ficha } from "./proyectos";
import { LEGAL } from "./legal";
import { Carril, Carta, Cuenta, Directas, Directo, Enlace, Enlaces, Foto, LETRAS, Movil, foto, textoEnlace } from "./piezas";
import { Reserva } from "./Reserva";
import { GASTRO, Nombre, Rotor, Rueda } from "./Rueda";
import { sumar, useUso } from "./uso";

type Texto = string | Partial<Record<Idioma, string>>;
const loc = (texto: Texto | undefined): string => {
  if (typeof texto === "string") {
    return texto;
  }
  return texto?.[IDIOMA] || texto?.es || "";
};

const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;
const CV = `/CV_YerayGarrido_${IDIOMA}.pdf`;
const SERVICIOS: Clave[] = ["zalbi", "gasolinera-plus", "galdutakoak", "recorrido"];
const PAPELES = ["memoria-bide-eta", "three-layer-method", "paired-evaluation", "journey-planning-on-device"];
const ACIERTOS = [64, 39, 16];
// En el índice de la portada, la foto que asoma junto al ratón
const ASOMAN: Record<ClaveSeccion, string> = {
  proyectos: foto("app-bide-casa"),
  recorrido: "/img/trayecto/bizkaibus-primera.webp",
  medios: foto("sudouest"),
  investigacion: "/img/trayecto/paper-pareada.webp",
  servicios: foto("web-zalbi-catalogo"),
  "sobre-mi": foto("retrato"),
};
const PRENSA = APARICIONES.filter((item) => item.tipo !== "redes");

type FotoMia = { imagen: string; forma: string; pie: Texto; credito?: string; portada?: boolean };
const FOTOS = fotos as FotoMia[];
type Hito = { estado?: string; cuando?: Texto; titulo: Texto; texto: Texto; pagina?: string; foto?: string; credito?: string };
const HITOS = hitos as Hito[];
const claseHito = (hito: Hito) => {
  if (hito.estado === "hoy") {
    return "hoy";
  }
  if (hito.estado) {
    return "ira";
  }
  return "fue";
};
const cuandoHito = (hito: Hito) => {
  if (hito.estado === "marcha") {
    return T.recorrido.marcha;
  }
  if (hito.estado === "despues") {
    return T.recorrido.despues;
  }
  return loc(hito.cuando);
};
const tituloHito = (hito: Hito) => {
  if (hito.estado === "hoy") {
    return T.recorrido.hoy;
  }
  return loc(hito.titulo);
};

const Nota = ({ titulo, texto, children }: { titulo: string; texto: string; children: ReactNode }) => (
  <div className="nota"><h2>{titulo}</h2><div><p className="entra">{texto}</p><Enlaces>{children}</Enlaces></div></div>
);

// El día de la emisión dice «Hoy», y la víspera «Mañana». Si no hay día cerrado, lo que ponga «cuando» en medios.json.
// Se calcula en el navegador de quien mira.
function Cuando({ item }: { item: Aparicion }) {
  const { fecha, cuando } = item;
  const escrita = cuando?.texto || formatearFecha(fecha, IDIOMA);
  const [texto, setTexto] = useState(escrita);
  useEffect(() => {
    const ahora = new Date();
    if (cuando) {
      if (ahora.getTime() > new Date(`${cuando.hasta}T23:59:59`).getTime()) {
        setTexto(cuando.luego);
      }
      return;
    }
    const dias = Math.round((new Date(`${fecha}T12:00:00`).getTime() - new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate(), 12).getTime()) / 86400000);
    if (dias === 0) {
      setTexto(`${T.medios.hoy}, ${escrita}`);
    }
    if (dias === 1) {
      setTexto(`${T.medios.manana}, ${escrita}`);
    }
  }, [fecha, cuando, escrita]);
  return <>{texto}</>;
}

/* ---------- Portada ---------- */

export function Inicio() {
  const uso = useUso();
  const total = sumar(uso, ["bide-plus", "gasolinera-plus"], "visitors");
  const tira = useRef<HTMLOListElement>(null);
  // La tira empieza en lo último hecho, con «Hoy» y lo que viene a la vista
  useLayout(() => {
    const lista = tira.current;
    const hoy = lista && lista.querySelector<HTMLElement>(".hoy");
    if (!lista || !hoy) {
      return;
    }
    let antes = hoy.offsetWidth * 0.3;
    if (window.innerWidth > 860) {
      antes = hoy.offsetWidth;
    }
    lista.scrollLeft = hoy.offsetLeft - antes - window.innerWidth * 0.045;
  }, []);
  return (
    <main id="casa">
      <section id="inicio">
        <div className="escena">
          <svg className="logo-fijo" viewBox="0 -750 2015 750" role="img" aria-label="YG."><path d={LETRAS} /><circle cx="1924.7" cy="-73.9" r="89.9" /></svg>
          <svg className="logo-vivo" aria-hidden="true"><path id="letras" d={LETRAS} /></svg>
          <div className="ventana">
            <div className="dentro">
              <picture>
                <source media="(max-width:860px)" srcSet={foto("grabacion-1-alta")} />
                <img src={foto("grabacion-1")} alt={T.inicio.foto} decoding="async" />
              </picture>
            </div>
          </div>
          <h1 className="titular">{T.inicio.titular.map((linea) => <span key={linea} className="linea"><span>{linea} </span></span>)}</h1>
          <p className="firma"><span>Yeray Garrido</span><span><b>{conMiles(total)}</b> {T.inicio.alMes}</span><span>{T.inicio.frase}</span></p>
        </div>
      </section>

      <section className="total">
        <Cuenta valor={total} />
        <p className="confian">{T.inicio.confian}</p>
        <p className="fino">{T.inicio.suma}</p>
        <p className="con"><span>{T.inicio.trabajado}</span><a href={ruta("zalbi")}>Zalbi</a><a href={ruta("galdutakoak")}>{T.inicio.bermeo}</a><a href={ruta("sobre-mi")}>Horión</a></p>
      </section>

      <section className="contando">
        <h2>{T.inicio.contando}</h2>
        <div>
          <ul className="filas">{PRENSA.slice(0, 3).map((item) => <li key={item.id}><a href={ruta("medios")} data-foto={item.imagen}><strong>{item.medio}</strong><span><Cuando item={item} /></span></a></li>)}</ul>
          <Enlaces><Enlace href={ruta("medios")}>{T.inicio.verMedios}</Enlace></Enlaces>
        </div>
      </section>

      <section className="pro">
        <div>
          <h2><Nombre de="Bide+" /></h2>
          <p className="entra">{ficha("bideplus").lema}</p>
          <div className="dato"><p><b>{conMiles(uso["bide-plus"].visitors)}</b><span>{T.ficha.usuarios}</span></p><p><b>32</b><span>{T.inicio.redes}</span></p></div>
          <Enlaces><Enlace href={ruta("bideplus")}>{T.inicio.funciona}</Enlace><Enlace href="https://www.bideplus.eus/">{T.ficha.abrir} Bide+</Enlace></Enlaces>
        </div>
        <div className="caja"><div className="marco"><Foto src={foto("parada")} alt={T.inicio.fotoParada} ver /></div><Movil nombre="app-bide-parada" clase="esq izq" alt={`${T.ficha.pantalla} Bide+`} /></div>
      </section>

      <section className="pro inv">
        <div>
          <h2><Nombre de="Gasolinera+" /></h2>
          <p className="entra">{ficha("gasolinera-plus").lema}</p>
          <div className="dato"><p><b>{conMiles(uso["gasolinera-plus"].visitors)}</b><span>{T.ficha.usuarios}</span></p><p><b>4</b><span>{T.inicio.paises}</span></p></div>
          <Enlaces><Enlace href={ruta("gasolinera-plus")}>{T.inicio.funciona}</Enlace><Enlace href={PLAY}>Google Play</Enlace></Enlaces>
        </div>
        <div className="caja"><div className="marco"><Foto src={foto("grabacion-2")} alt={T.inicio.fotoGas} ver /></div><Movil nombre="app-gas-lista" clase="esq" alt={`${T.ficha.pantalla} Gasolinera+`} /></div>
      </section>

      <section className="casa-plusa" data-claro="">
        <div><h2>Plusa</h2><p className="entra">{T.plusa.texto}</p><Enlaces><Enlace href={ruta("plusa")}>{T.plusa.ver}</Enlace></Enlaces></div>
        <Rueda />
      </section>

      <section className="tira">
        <div><h2>{T.inicio.viene}</h2><Enlace href={ruta("recorrido")}>{T.inicio.verRecorrido}</Enlace></div>
        <ol ref={tira} tabIndex={0} aria-label={T.secciones.recorrido[0]}>
          {HITOS.slice(3).map((hito, i) => <li key={i} className={claseHito(hito)}><b>{cuandoHito(hito)}</b><strong>{tituloHito(hito)}</strong></li>)}
        </ol>
      </section>

      <section className="demas">
        <h2>{T.inicio.demas}</h2>
        <ul className="gran dosc">{SECCIONES.map((clave) => <li key={clave}><a href={ruta(clave)} data-foto={ASOMAN[clave]}><strong>{T.secciones[clave][0]}</strong><span>{T.secciones[clave][1]}</span></a></li>)}</ul>
      </section>

      <section className="rollo">
        <div><h2>{T.sobre.fotosTitulo}</h2><Enlace href={ruta("ygarchive")}>{T.sobre.verFotos}</Enlace></div>
        <ul data-grupo="" aria-label={T.sobre.fotosTitulo}>{FOTOS.filter((f) => f.portada).map((f) => <li key={f.imagen} className={f.forma}><Foto src={f.imagen} alt={loc(f.pie)} ver /></li>)}</ul>
      </section>

      <section className="oscura" data-claro="">
        <div className="trato">
          <div>
            <h2>{T.inicio.tuyo}</h2>
            <p className="entra">{T.inicio.tuyoTexto}</p>
            <Enlaces><Enlace href={ruta("servicios")}>{T.inicio.verServicios}</Enlace></Enlaces>
          </div>
          <div className="escribe"><Carta /><Directas /></div>
        </div>
      </section>
    </main>
  );
}

/* ---------- Proyectos ---------- */

function Filas({ claves, children }: { claves: ClaveProyecto[]; children?: ReactNode }) {
  const uso = useUso();
  const fila = (clave: ClaveProyecto) => {
    const p = ficha(clave);
    let dato = p.ano;
    if (p.uso) {
      dato = `${conMiles(sumar(uso, p.uso, "visitors"))} ${T.proyectos.alMes}`;
    }
    return <li key={clave}><a href={ruta(clave)} data-foto={foto(p.foto)}><strong><Nombre de={p.nombre} /></strong><span>{p.tipo}</span><span>{dato}</span></a></li>;
  };
  return (
    <ul className="gran tres">
      {claves.slice(0, 2).map(fila)}
      {children}
      {claves.slice(2).map(fila)}
    </ul>
  );
}

const CON_FICHA = ["bideplus", "gasolinera-plus", "zalbi", "art-gallery", "portfolio-arquitectura"];
const RESTO = (otros as { id: string; title: Texto; desc: Texto; year: string; link?: string; demoUrl?: string }[]).filter((p) => !CON_FICHA.includes(p.id));

export function Proyectos() {
  return (
    <main className="pag">
      <h1>{T.secciones.proyectos[0]}</h1>
      <div className="tramo"><h2>{T.proyectos.mios}</h2><Filas claves={PROYECTOS.slice(0, 4)}><li><a href={GASTRO} target="_blank" rel="noopener" data-foto={foto("app-gastro")}><strong><Nombre de="Gastro+" /></strong><span>{T.proyectos.gastro}</span><span>{T.proyectos.nueva}</span></a></li></Filas></div>
      <div className="tramo"><h2>{T.proyectos.otros}</h2><Filas claves={PROYECTOS.slice(4)} /></div>
      <div className="tramo">
        <h2>{T.proyectos.marcha}</h2>
        <ul className="gran tres">{HITOS.filter((h) => h.estado === "marcha").map((h) => <li key={loc(h.titulo)}><a href={ruta("recorrido")} className="no"><strong>{loc(h.titulo)}</strong><span>{loc(h.texto)}</span><span>{T.proyectos.pronto}</span></a></li>)}</ul>
      </div>
      <div className="tramo">
        <h2>{T.proyectos.mas}</h2>
        <ul className="pasos sin">{RESTO.map((p) => (
          <li key={p.id}>
            <h3>{loc(p.title)}<small>{p.year}</small></h3>
            <div>
              <p>{loc(p.desc)}</p>
              <Enlaces>
                {p.demoUrl && <Enlace href={p.demoUrl}>{T.ficha.visitar}</Enlace>}
                {p.link && <Enlace href={p.link}>{T.proyectos.codigo}</Enlace>}
              </Enlaces>
            </div>
          </li>
        ))}</ul>
      </div>
    </main>
  );
}

export function Ficha({ clave }: { clave: ClaveProyecto }) {
  const p = ficha(clave);
  const uso = useUso();
  let clase = "";
  if (p.nombre.length > 9) {
    clase = "largo";
  }
  let altMas = `${T.ficha.pantalla} ${p.nombre}`;
  if (clave === "ygarchive") {
    altMas = T.sobre.fotos;
  }
  let usuarios = T.ficha.usuarios;
  if (p.uso && p.uso.length > 1) {
    usuarios = T.ficha.sumando;
  }
  return (
    <main className="pag">
      <div className="cabe">
        <div><h1 className={clase}><Nombre de={p.nombre} /></h1><p className="entra">{p.lema}</p></div>
        <Enlaces>{p.enlaces.map((enlace) => <Enlace key={enlace.destino} href={enlace.destino}>{textoEnlace(enlace, p.nombre)}</Enlace>)}</Enlaces>
      </div>
      {clave === "plusa" && <div className="lamina familia"><Rueda /></div>}
      {p.moviles && <div className="lamina apps" style={{ background: p.fondo }}><Rotor encendida={p.pieza} color={p.luz} clase="emblema" apagada={0.3} /><Carril nombres={p.moviles} alt={`${T.ficha.pantalla} ${p.nombre}`} /></div>}
      {p.web && <div className="lamina ancha" data-grupo="" style={{ background: p.fondo }}><div className="web"><Foto src={foto(p.web)} alt={`${T.ficha.pantalla} ${p.nombre}`} ansiosa ver /></div>{p.movil && <Movil nombre={p.movil} clase="junto-a" alt={`${T.ficha.pantalla} ${p.nombre}`} ver />}</div>}
      {(p.uso || p.cifras.length > 0) && (
        <div className="cifras">
          {p.uso && <p><b>{conMiles(sumar(uso, p.uso, "visitors"))}</b><span>{usuarios}</span></p>}
          {p.uso && <p><b>{conMiles(sumar(uso, p.uso, "visits"))}</b><span>{T.ficha.visitas}</span></p>}
          {p.cifras.map(([valor, texto]) => <p key={texto}><b>{valor}</b><span>{texto}</span></p>)}
        </div>
      )}
      {p.uso && <p className="fino">{T.ficha.periodo}</p>}
      {clave === "bideplus" && <Directo />}
      <div className="tramo que"><h2>{T.ficha.que}</h2><p className="entra">{p.que}</p></div>
      {p.hace && p.pantallas && (
        <div className="tramo">
          <h2>{T.ficha.hace}</h2>
          <div className="hace-app">
            <ol data-grupo="">{p.hace.map(([titulo, texto], i) => (
              <li key={titulo}><h3>{titulo}</h3><p>{texto}</p><div className="solo-movil"><Movil nombre={p.pantallas![i]} alt={titulo} ver /></div></li>
            ))}</ol>
            <div className="fijo" aria-hidden="true"><div className="movil grande">{p.pantallas.map((nombre, i) => <img key={nombre} src={foto(nombre)} alt="" className={i === 0 ? "on" : ""} loading="lazy" decoding="async" />)}</div></div>
          </div>
        </div>
      )}
      <div className="tramo"><h2>{T.ficha.nace}</h2><ul className="pasos sin">{p.nace.map(([titulo, texto]) => <li key={titulo}><h3>{titulo}</h3><p>{texto}</p></li>)}</ul></div>
      {p.mas && <div className="mas" data-grupo="">{p.mas.map((nombre) => <div key={nombre} className="marco fija"><Foto src={foto(nombre)} alt={altMas} ver /></div>)}</div>}
      <a className="otro" href={ruta(p.siguiente)}><span>{T.ficha.siguiente}</span><strong><Nombre de={FICHAS[p.siguiente].nombre} /></strong></a>
    </main>
  );
}

/* ---------- Recorrido, medios, investigación ---------- */

export function Recorrido() {
  return (
    <main className="pag">
      <div className="camino">
        <div>
          <h1 className="largo">{T.secciones.recorrido[0]}</h1>
          <p className="entra">{T.recorrido.entrada}</p>
          <div className="testigo" aria-hidden="true">{HITOS.map((hito, i) => hito.foto && <img key={i} src={hito.foto} data-hito={i} alt="" fetchPriority="low" decoding="async" />)}</div>
        </div>
        <ol className="linea-t" data-grupo="">
          <li className="hecho" aria-hidden="true" />
          {HITOS.map((hito, i) => (
            <li key={i} className={claseHito(hito)}>
              <b>{cuandoHito(hito)}</b><strong>{tituloHito(hito)}</strong>
              <p>{loc(hito.texto)} {hito.pagina && <a className="enl chico" href={ruta(hito.pagina as Clave)}>{T.recorrido.mas}</a>}</p>
              {hito.foto && <figure className="suya"><Foto src={hito.foto} alt={tituloHito(hito)} ver />{hito.credito && <figcaption>{hito.credito}</figcaption>}</figure>}
            </li>
          ))}
        </ol>
      </div>
      <Nota titulo={T.recorrido.aviso} texto={T.recorrido.avisoTexto}><Enlace href={`${ruta("contacto")}#aviso`}>{T.recorrido.avisame}</Enlace></Nota>
    </main>
  );
}

// El titular tal como se publicó, con una parte subrayada
function Titular({ item }: { item: Aparicion }) {
  const entero = item.titular || item.titulo[IDIOMA];
  const corte = entero.indexOf(item.resalta || "\n");
  let dentro: ReactNode = entero;
  if (corte >= 0 && item.resalta) {
    dentro = <>{entero.slice(0, corte)}<mark>{item.resalta}</mark>{entero.slice(corte + item.resalta.length)}</>;
  }
  return <blockquote lang={item.lengua} cite={item.enlace}>{dentro}</blockquote>;
}

const TELE = APARICIONES.filter((item) => item.tipo === "tv");
const ESCRITO = APARICIONES.filter((item) => item.tipo !== "tv" && item.tipo !== "redes");
const REDES = APARICIONES.filter((item) => item.tipo === "redes");

export function Medios() {
  return (
    <main className="pag medios">
      <h1>{T.secciones.medios[0]}</h1>
      {TELE.map((item) => (
        <section key={item.id} className="emision">
          {item.imagen && <div className="marco"><Foto src={item.imagen} alt={T.inicio.foto} ansiosa /></div>}
          <div>
            <p><i aria-hidden="true" /><Cuando item={item} /></p>
            <h2>{item.medio}</h2>
            <p>{item.titulo[IDIOMA]}</p>
            {item.enlace && <Enlaces><Enlace href={item.enlace}>{T.medios.verlo}</Enlace></Enlaces>}
          </div>
        </section>
      ))}
      {ESCRITO.length > 0 && (
        <div className="tramo">
          <h2>{T.medios.enPrensa}</h2>
          {ESCRITO.map((item) => (
            <article key={item.id} className="recorte sube">
              <div>
                <p className="de"><strong>{item.medio}</strong> {formatearFecha(item.fecha, IDIOMA)}</p>
                <Titular item={item} />
                {item.traduccion && <p className="fino">{item.traduccion[IDIOMA]}</p>}
                {item.enlace && <Enlaces><Enlace href={item.enlace}>{T.medios.leer(item.medio)}</Enlace></Enlaces>}
              </div>
              {item.imagen && <figure><div className="marco fija"><Foto src={item.imagen} alt={item.titulo[IDIOMA]} ver /></div>{item.credito && <figcaption>{item.credito[IDIOMA]}</figcaption>}</figure>}
            </article>
          ))}
        </div>
      )}
      {REDES.length > 0 && (
        <div className="tramo">
          <h2>{T.medios.redes}</h2>
          <div className="apar">{REDES.map((item) => (
            <a key={item.id} href={item.enlace} target="_blank" rel="noopener">
              {item.imagen && <div className="marco fija"><Foto src={item.imagen} /></div>}
              <strong>{item.titulo[IDIOMA]}</strong>
              <span>{formatearFecha(item.fecha, IDIOMA)}</span>
              {item.credito && <small>{item.credito[IDIOMA]}</small>}
            </a>
          ))}</div>
        </div>
      )}
      <Nota titulo={T.medios.cierre} texto={T.medios.cierreTexto}><Enlace href={`${ruta("contacto")}#prensa`}>{T.inicio.escribirme}</Enlace></Nota>
    </main>
  );
}

export function Investigacion() {
  return (
    <main className="pag">
      <h1 className="largo">{T.secciones.investigacion[0]}</h1>
      <p className="entra">{T.investigacion.entrada}</p>
      <div className="tramo sube">
        <h2>{T.investigacion.pregunta}</h2>
        <ul className="barras">{T.investigacion.barras.map((nombre, i) => <li key={nombre}><span>{nombre}</span><i style={{ "--v": `${ACIERTOS[i]}%` } as React.CSSProperties}>{IDIOMA === "eu" ? `% ${ACIERTOS[i]}` : `${ACIERTOS[i]} %`}</i></li>)}</ul>
        <p className="fino">{T.investigacion.nota}</p>
      </div>
      <div className="tramo">
        <h2>{T.investigacion.trabajos}</h2>
        <ul className="filas">{PAPELES.map((slug, i) => <li key={slug}><a href={`/papers/${slug}/`}><strong>{T.investigacion.lista[i]}</strong><span>2026</span></a></li>)}</ul>
        <Enlaces><Enlace href="/papers/">{T.investigacion.archivo}</Enlace></Enlaces>
      </div>
    </main>
  );
}

/* ---------- Qué hago, sobre mí, contacto, legal ---------- */

export function Servicios() {
  return (
    <main className="pag">
      <h1>{T.secciones.servicios[0]}</h1>
      <p className="entra">{T.servicios.entrada}</p>
      <ul className="hace tramo">{T.servicios.lista.map(([titulo, texto, enlace], i) => (
        <li key={titulo}><h2>{titulo}</h2><div><p>{texto}</p><Enlaces><Enlace href={ruta(SERVICIOS[i])}>{enlace}</Enlace></Enlaces></div></li>
      ))}</ul>
      <Nota titulo={T.servicios.hablamos} texto={T.servicios.hablamosTexto}><Enlace href={ruta("contacto")}>{T.inicio.escribirme}</Enlace><Enlace href={`${ruta("contacto")}#reunion`}>{T.servicios.reservar}</Enlace></Nota>
    </main>
  );
}

export function SobreMi() {
  return (
    <main className="pag">
      <div className="yo">
        <div>
          <h1 className="largo">{T.secciones["sobre-mi"][0]}</h1>
          {T.sobre.parrafos.map((texto) => <p key={texto} className="entra">{texto}</p>)}
          <Enlaces><Enlace href={CV}>{T.sobre.cv}</Enlace><Enlace href={ruta("recorrido")}>{T.sobre.verRecorrido}</Enlace></Enlaces>
        </div>
        <div className="marco"><Foto src={foto("retrato")} alt={T.sobre.foto} ansiosa ver /></div>
      </div>
      <div className="tramo formacion">
        <figure><div className="marco"><Foto src={foto("urduliz")} alt={T.sobre.fotoUrduliz} ver /></div><figcaption>{T.sobre.pieUrduliz}</figcaption></figure>
        <div><h2>{T.sobre.estudios}</h2><ul className="pasos sin">{T.sobre.lista.map(([ano, texto]) => <li key={ano}><h3>{ano}</h3><p>{texto}</p></li>)}</ul></div>
      </div>
      <div className="tramo">
        <div className="junto"><div><h2>{T.sobre.fotosTitulo}</h2><p className="entra">{T.sobre.fotos}</p></div><Enlace href={ruta("ygarchive")}>{T.sobre.verFotos}</Enlace></div>
        <div className="fotos" data-grupo="">{FOTOS.filter((f) => !f.portada).map((f) => (
          <figure key={f.imagen} className={f.forma}>
            <div className="marco fija"><Foto src={f.imagen} alt={loc(f.pie)} ver /></div>
            <figcaption>{loc(f.pie)}{f.credito && <small>{f.credito}</small>}</figcaption>
          </figure>
        ))}</div>
      </div>
    </main>
  );
}

// Lo primero es escribir. La reunión queda debajo, para quien la prefiera.
// «#reunion», «#prensa» y «#aviso» abren la página ya en su sitio.
export function Contacto() {
  const [abierto, setAbierto] = useState(false);
  const [elegida, setElegida] = useState(0);
  useLayout(() => {
    const mirar = () => {
      const ancla = window.location.hash;
      if (ancla === "#reunion") {
        setAbierto(true);
      }
      if (ancla === "#prensa") {
        setElegida(T.contacto.opciones.length - 2);
      }
      if (ancla === "#aviso") {
        setElegida(T.contacto.opciones.length - 1);
      }
    };
    mirar();
    window.addEventListener("hashchange", mirar);
    return () => window.removeEventListener("hashchange", mirar);
  }, []);
  return (
    <main className="pag contacto">
      <h1>{T.contacto.titulo}</h1>
      <div className="escribe"><Carta key={elegida} elegida={elegida} /><Directas /></div>
      <section className="hablarlo" id="reunion">
        <h2>{T.contacto.hablarlo}</h2>
        <div>
          <p className="entra">{T.contacto.hablarloTexto}</p>
          {!abierto && <Enlaces><button type="button" className="enl" onClick={() => setAbierto(true)}>{T.contacto.calendario}</button></Enlaces>}
        </div>
      </section>
      {abierto && <Reserva />}
    </main>
  );
}

export function Legal() {
  const legal = LEGAL[IDIOMA];
  return (
    <main className="pag legal">
      <h1 className="largo">{legal.titulo}</h1>
      <ul className="pasos sin tramo">{legal.secciones.map((seccion) => <li key={seccion.id} id={seccion.id}><h2>{seccion.titulo}</h2><div>{seccion.parrafos.map((texto) => <p key={texto}>{texto}</p>)}</div></li>)}</ul>
    </main>
  );
}
