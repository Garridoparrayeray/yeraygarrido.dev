import { useEffect, useLayoutEffect, useRef } from "react";
import persona from "../../data/persona.json";
import portada from "../../data/portada.json";
import { Carta, Directas } from "../Carta";
import { Cuando } from "../Cuando";
import { conMiles, loc, unir, type Texto } from "../idioma";
import { LETRAS, Nombre, Punto, Rueda } from "../logo";
import { forma } from "../medida";
import { ESCRITO, TELE } from "../medios";
import { DE_PIE } from "../motor/entrada";
import { Acciones, Cuenta, Enlace, Enlaces, Foto, Movil } from "../piezas";
import { APPS, DESTACADOS, PROYECTOS, type Proyecto } from "../proyectos";
import { EN_MARCHA, HITOS, claseHito, cuandoHito, tituloHito } from "../recorrido";
import { SECCIONES, pagina, ruta } from "../rutas";
import { SITIO } from "../sitio";
import { T } from "../textos";
import { sumar, useUso, usoDe, type Uso } from "../uso";
import { FOTOS, VerFotos } from "./fotos";

const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Un proyecto destacado: sale aquí el que tenga «portada» en su archivo, con la foto a un lado y a otro por turnos
function Destacado({ p, uso, espejo }: { p: Proyecto; uso: Uso; espejo: boolean }) {
  const { foto, alt, movil, cifra } = p.portada!;
  const cifras = usoDe(uso, p);
  const dato = p.cifras?.[cifra];
  let clase = "pro";
  if (espejo) {
    clase = "pro inv";
  }
  return (
    <section className={clase} data-punto={p.clave}>
      <div>
        <h2><Nombre de={p.nombre} /></h2>
        <p className="entra">{loc(p.lema)}</p>
        {p.hace && <ul className="sirve">{p.hace.map(({ titulo }) => <li key={loc(titulo)}>{loc(titulo)}</li>)}</ul>}
        <div className="dato">
          {cifras && <p><b>{conMiles(cifras.visitors)}</b><span>{T.ficha.usuarios}</span></p>}
          {dato && <p><b>{loc(dato.valor)}</b><span>{loc(dato.corto || dato.texto)}</span></p>}
        </div>
        <Acciones p={p}><Enlace href={ruta(p.clave)}>{T.inicio.funciona}</Enlace></Acciones>
      </div>
      <div className="caja"><div className="marco"><Foto src={foto} alt={loc(alt)} ver /></div><Movil src={movil} clase="esq" alt={`${T.ficha.pantalla} ${p.nombre}`} /></div>
    </section>
  );
}

export function Inicio() {
  const uso = useUso();
  const total = sumar(uso, "visitors");
  const casa = PROYECTOS.find((p) => p.familia);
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
        <div className="escena" style={{ ...forma(portada.foto), ...forma(portada.fotoMovil, "--fm") }}>
          <svg className="logo-fijo" viewBox="0 -750 2015 750" role="img" aria-label="YG."><path d={LETRAS} /><Punto /></svg>
          <svg className="logo-vivo" aria-hidden="true"><path id="letras" d={LETRAS} /></svg>
          <div className="ventana">
            <div className="dentro" data-cara={portada.cara.join()} data-cara-movil={portada.caraMovil.join()}>
              <picture>
                <source media={DE_PIE} srcSet={portada.fotoMovil} />
                <img src={portada.foto} alt={loc(portada.alt)} fetchPriority="low" decoding="async" />
              </picture>
            </div>
          </div>
          <h1 className="titular">{loc<string[]>(portada.titular).map((linea) => <span key={linea} className="linea"><span>{linea} </span></span>)}</h1>
          <p className="firma"><span>{SITIO.nombre}, {loc(persona.puesto).toLowerCase()}</span><span><b>{conMiles(total)}</b> {T.inicio.confian.replace(/\.$/, "")}</span><span><b>{APPS.length}</b> {T.inicio.publicadas} <b>{EN_MARCHA.length}</b> {T.inicio.enMarcha}</span><span>{T.inicio.frase}</span></p>
        </div>
      </section>

      {DESTACADOS.map((p, n) => <Destacado key={p.clave} p={p} uso={uso} espejo={n % 2 === 1} />)}

      {casa && (
        <section className="casa-plusa" data-claro="" data-punto={casa.clave}>
          <div><h2>{casa.nombre}</h2><p className="entra">{T.plusa.texto}</p><Enlaces><Enlace href={ruta(casa.clave)}>{T.plusa.ver}</Enlace></Enlaces></div>
          <Rueda />
        </section>
      )}

      <section className="total">
        <Cuenta valor={total} />
        <p className="confian">{T.inicio.confian}</p>
        <p className="fino">{T.inicio.suma(unir(APPS.map(({ nombre }) => nombre)))}</p>
        <p className="con"><span>{T.inicio.trabajado}</span>{(portada.trabajado as { texto: Texto; pagina: string }[]).map(({ texto, pagina }) => <a key={pagina} href={ruta(pagina)}>{loc(texto)}</a>)}</p>
      </section>

      <section className="contando">
        <div className="junto"><h2>{T.inicio.contando}</h2><Enlace href={ruta("medios")}>{T.inicio.verMedios}</Enlace></div>
        <div className="apar">{[...TELE, ...ESCRITO].slice(0, 2).map((item) => (
          <a key={item.id} href={ruta("medios")} style={forma(item.imagen)}>
            {item.imagen && <div className="marco fija"><Foto src={item.imagen} /></div>}
            <strong>{item.medio}</strong>
            <span>{item.titulo}</span>
            <small><Cuando item={item} /></small>
          </a>
        ))}</div>
      </section>

      <section className="tira">
        <div><h2>{T.inicio.viene}</h2><Enlace href={ruta("recorrido")}>{T.inicio.verRecorrido}</Enlace></div>
        <ol ref={tira} tabIndex={0} aria-label={loc(pagina("recorrido").nombre)}>
          {HITOS.slice(3).map((hito, i) => <li key={i} className={claseHito(hito)}><b>{cuandoHito(hito)}</b><strong>{tituloHito(hito)}</strong></li>)}
        </ol>
      </section>

      <section className="demas">
        <h2>{T.inicio.demas}</h2>
        <ul className="gran dosc">{SECCIONES.map(({ clave, nombre, resumen }) => <li key={clave}><a href={ruta(clave)}><strong>{loc(nombre)}</strong><span>{loc(resumen)}</span></a></li>)}</ul>
      </section>

      <section className="rollo">
        <div><h2>{T.sobre.fotosTitulo}</h2><VerFotos /></div>
        <ul data-grupo="" aria-label={T.sobre.fotosTitulo}>{FOTOS.filter((f) => f.portada).map((f) => <li key={f.imagen} style={forma(f.imagen)}><Foto src={f.imagen} alt={loc(f.pie)} ver /></li>)}</ul>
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
