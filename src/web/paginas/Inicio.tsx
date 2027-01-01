import { useEffect, useLayoutEffect, useRef } from "react";
import portada from "../../data/portada.json";
import { Carta, Directas } from "../Carta";
import { Cuando } from "../Cuando";
import { conMiles, loc, unir, type Texto } from "../idioma";
import { LETRAS, Nombre, Punto, Rueda } from "../logo";
import { ESCRITO, TELE } from "../medios";
import { Cuenta, Enlace, Enlaces, Foto, Movil, textoEnlace } from "../piezas";
import { APPS, DESTACADOS, PROYECTOS, type Proyecto } from "../proyectos";
import { EN_MARCHA, HITOS, claseHito, cuandoHito, tituloHito } from "../recorrido";
import { SECCIONES, pagina, ruta } from "../rutas";
import { T } from "../textos";
import { sumar, useUso, usoDe, type Uso } from "../uso";
import { FOTOS, VerFotos } from "./fotos";

const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Un proyecto destacado: sale aquí el que tenga «portada» en su archivo, con la foto a un lado y a otro por turnos
function Destacado({ p, uso, espejo }: { p: Proyecto; uso: Uso; espejo: boolean }) {
  const { foto, alt, movil, cifra, enlace } = p.portada!;
  const cifras = usoDe(uso, p);
  const dato = p.cifras?.[cifra];
  const suyo = p.enlaces.find((e) => e.tipo === enlace);
  let clase = "pro";
  let lado = "esq izq";
  if (espejo) {
    clase = "pro inv";
    lado = "esq";
  }
  return (
    <section className={clase} data-punto={p.clave}>
      <div>
        <h2><Nombre de={p.nombre} /></h2>
        <p className="entra">{loc(p.lema)}</p>
        <div className="dato">
          {cifras && <p><b>{conMiles(cifras.visitors)}</b><span>{T.ficha.usuarios}</span></p>}
          {dato && <p><b>{loc(dato.valor)}</b><span>{loc(dato.corto || dato.texto)}</span></p>}
        </div>
        <Enlaces><Enlace href={ruta(p.clave)}>{T.inicio.funciona}</Enlace>{suyo && <Enlace href={suyo.destino}>{textoEnlace(suyo, p.nombre)}</Enlace>}</Enlaces>
      </div>
      <div className="caja"><div className="marco"><Foto src={foto} alt={loc(alt)} ver /></div><Movil src={movil} clase={lado} alt={`${T.ficha.pantalla} ${p.nombre}`} /></div>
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
        <div className="escena">
          <svg className="logo-fijo" viewBox="0 -750 2015 750" role="img" aria-label="YG."><path d={LETRAS} /><Punto /></svg>
          <svg className="logo-vivo" aria-hidden="true"><path id="letras" d={LETRAS} /></svg>
          <div className="ventana">
            <div className="dentro">
              <picture>
                <source media="(max-width:860px)" srcSet={portada.fotoMovil} />
                <img src={portada.foto} alt={loc(portada.alt)} fetchPriority="low" decoding="async" />
              </picture>
            </div>
          </div>
          <h1 className="titular">{loc<string[]>(portada.titular).map((linea) => <span key={linea} className="linea"><span>{linea} </span></span>)}</h1>
          <p className="firma"><span>Yeray Garrido</span><span><b>{conMiles(total)}</b> {T.inicio.confian.replace(/\.$/, "")}</span><span><b>{APPS.length}</b> {T.inicio.publicadas} <b>{EN_MARCHA.length}</b> {T.inicio.enMarcha}</span><span>{T.inicio.frase}</span></p>
        </div>
      </section>

      <section className="total">
        <Cuenta valor={total} />
        <p className="confian">{T.inicio.confian}</p>
        <p className="fino">{T.inicio.suma(unir(APPS.map(({ nombre }) => nombre)))}</p>
        <p className="con"><span>{T.inicio.trabajado}</span>{(portada.trabajado as { texto: Texto; pagina: string }[]).map(({ texto, pagina }) => <a key={pagina} href={ruta(pagina)}>{loc(texto)}</a>)}</p>
      </section>

      <section className="contando">
        <h2>{T.inicio.contando}</h2>
        <div>
          <ul className="filas">{[...TELE, ...ESCRITO].slice(0, 3).map((item) => <li key={item.id}><a href={ruta("medios")} data-foto={item.imagen}><strong>{item.medio}</strong><span><Cuando item={item} /></span></a></li>)}</ul>
          <Enlaces><Enlace href={ruta("medios")}>{T.inicio.verMedios}</Enlace></Enlaces>
        </div>
      </section>

      {DESTACADOS.map((p, n) => <Destacado key={p.clave} p={p} uso={uso} espejo={n % 2 === 1} />)}

      {casa && (
        <section className="casa-plusa" data-claro="" data-punto={casa.clave}>
          <div><h2>{casa.nombre}</h2><p className="entra">{T.plusa.texto}</p><Enlaces><Enlace href={ruta(casa.clave)}>{T.plusa.ver}</Enlace></Enlaces></div>
          <Rueda />
        </section>
      )}

      <section className="tira">
        <div><h2>{T.inicio.viene}</h2><Enlace href={ruta("recorrido")}>{T.inicio.verRecorrido}</Enlace></div>
        <ol ref={tira} tabIndex={0} aria-label={loc(pagina("recorrido").nombre)}>
          {HITOS.slice(3).map((hito, i) => <li key={i} className={claseHito(hito)}><b>{cuandoHito(hito)}</b><strong>{tituloHito(hito)}</strong></li>)}
        </ol>
      </section>

      <section className="demas">
        <h2>{T.inicio.demas}</h2>
        <ul className="gran dosc">{SECCIONES.map(({ clave, nombre, resumen, foto }) => <li key={clave}><a href={ruta(clave)} data-foto={foto}><strong>{loc(nombre)}</strong><span>{loc(resumen)}</span></a></li>)}</ul>
      </section>

      <section className="rollo">
        <div><h2>{T.sobre.fotosTitulo}</h2><VerFotos /></div>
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
