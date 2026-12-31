import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IDIOMA, T } from "../textos";
import { Medicion, PieLegal } from "../piezas";
import { APARICIONES, ETIQUETAS_TIPO, formatearFecha } from "../medios";
import { C, rutaEtb, rutaInicio, rutaMedios, rutaProyectos } from "./casos";
import { Cabecera } from "./Caso";

gsap.registerPlugin(ScrollTrigger);

const URL_BIDE = "https://www.bideplus.eus/?utm_source=etb&utm_medium=web";
const URL_GAS = "https://gasolineraplus.app/?utm_source=etb&utm_medium=web";
const URL_PLAY = "https://play.google.com/store/apps/details?id=app.vercel.gasolineraplus&referrer=utm_source%3Detb%26utm_medium%3Dweb";

// Página para quien llega desde la tele: quién soy, qué probar ya y, al final y sin ruido, cómo escribirme
export default function Etb() {
  const raiz = useRef<HTMLDivElement>(null);
  const prensa = APARICIONES.slice(0, 3);

  useEffect(() => {
    const el = raiz.current;
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      return;
    }
    const ctx = gsap.context(() => {
      gsap.from(gsap.utils.toArray<HTMLElement>(".et-cabeza > *", el), {
        autoAlpha: 0,
        y: 20,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="tr cs" ref={raiz}>
      <Cabecera volver={rutaInicio("")} rutaIdioma={(codigo) => rutaEtb(codigo)} />
      <main className="cs-main et-main">
        <header className="et-cabeza">
          <p className="et-antetitulo">{C.etb.antetitulo}</p>
          <h1 className="tr-titulo cs-titulo">{C.etb.h1}</h1>
          <p className="tr-texto">{C.etb.entrada}</p>
        </header>

        <section className="et-seccion" aria-labelledby="et-probar">
          <h2 className="cs-h2" id="et-probar">{C.etb.probar}</h2>
          <ul className="et-apps">
            <li className="et-app et-app-bide">
              <div className="et-app-texto">
                <h3>Bide<span aria-hidden="true">+</span></h3>
                <p>{C.etb.bideTexto}</p>
                <div className="tr-acciones">
                  <a className="tr-boton tr-boton-claro" href={URL_BIDE}>{C.etb.bideBoton}</a>
                </div>
              </div>
              <figure className="et-qr">
                <img src="/img/qr/bideplus.svg" alt="QR bideplus.eus" width={150} height={150} loading="lazy" decoding="async" />
                <figcaption>{C.etb.qr}</figcaption>
              </figure>
            </li>
            <li className="et-app et-app-gas">
              <div className="et-app-texto">
                <h3>Gasolinera<span aria-hidden="true">+</span></h3>
                <p>{C.etb.gasTexto}</p>
                <div className="tr-acciones">
                  <a className="tr-boton tr-boton-claro" href={URL_GAS}>{C.etb.gasBoton}</a>
                  <a className="et-play" href={URL_PLAY} target="_blank" rel="noopener noreferrer">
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
              </div>
              <figure className="et-qr">
                <img src="/img/qr/gasolinera-plus.svg" alt="QR gasolineraplus.app" width={150} height={150} loading="lazy" decoding="async" />
                <figcaption>{C.etb.qr}</figcaption>
              </figure>
            </li>
          </ul>
          <p className="et-mas"><a href={rutaProyectos()}>{C.comun.todosProyectos} →</a></p>
        </section>

        <section className="et-seccion et-quien" aria-labelledby="et-quien">
          <h2 className="cs-h2" id="et-quien">{C.etb.quien}</h2>
          <p className="tr-texto">{C.etb.quienTexto}</p>
          <p className="et-mas"><a href={rutaInicio("#parada-1")}>{C.etb.historia} →</a></p>
        </section>

        {prensa.length > 0 && (
          <section className="et-seccion" aria-labelledby="et-prensa">
            <h2 className="cs-h2" id="et-prensa">{C.etb.prensa}</h2>
            <ul className="et-prensa">
              {prensa.map((item) => (
                <li key={item.id}>
                  <a href={item.enlace} target="_blank" rel="noopener noreferrer">
                    <span className="et-prensa-tipo">{ETIQUETAS_TIPO[IDIOMA][item.tipo]}</span>
                    <span className="et-prensa-medio">{item.medio}</span>
                    <strong>{item.titulo[IDIOMA]}</strong>
                    <span className="et-prensa-fecha">{formatearFecha(item.fecha, IDIOMA)}</span>
                  </a>
                </li>
              ))}
            </ul>
            {APARICIONES.length > prensa.length && (
              <p className="et-mas"><a href={rutaMedios()}>{C.comun.todosMedios} →</a></p>
            )}
          </section>
        )}

        <footer className="et-contacto">
          <p>{C.etb.contacto} <a href={rutaInicio("#contacto")}>{C.etb.escribir}</a></p>
        </footer>
      </main>
      <PieLegal />
      <Medicion />
    </div>
  );
}
