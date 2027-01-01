import legal from "../../data/legal.json";
import { loc } from "../idioma";

export function Legal() {
  return (
    <main className="pag legal">
      <h1 className="largo">{loc(legal.titulo)}</h1>
      <ul className="pasos sin tramo">{legal.secciones.map((seccion) => <li key={seccion.id} id={seccion.id}><h2>{loc(seccion.titulo)}</h2><div>{seccion.parrafos.map((texto) => <p key={loc(texto)}>{loc(texto)}</p>)}</div></li>)}</ul>
    </main>
  );
}
