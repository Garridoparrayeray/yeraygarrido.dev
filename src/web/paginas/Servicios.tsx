import servicios from "../../data/servicios.json";
import { enlaceContacto } from "../Carta";
import { loc } from "../idioma";
import { Enlace, Enlaces, Nota } from "../piezas";
import { pagina, ruta } from "../rutas";
import { T } from "../textos";

export function Servicios() {
  return (
    <main className="pag">
      <h1>{loc(pagina("servicios").nombre)}</h1>
      <p className="entra">{T.servicios.entrada}</p>
      <ul className="hace tramo">{servicios.map(({ titulo, texto, enlace }) => (
        <li key={loc(titulo)}><h2>{loc(titulo)}</h2><div><p>{loc(texto)}</p><Enlaces><Enlace href={ruta(enlace.pagina)}>{loc(enlace.texto)}</Enlace></Enlaces></div></li>
      ))}</ul>
      <Nota titulo={T.servicios.hablamos} texto={T.servicios.hablamosTexto}><Enlace href={ruta("contacto")}>{T.inicio.escribirme}</Enlace><Enlace href={enlaceContacto("reunion")}>{T.servicios.reservar}</Enlace></Nota>
    </main>
  );
}
