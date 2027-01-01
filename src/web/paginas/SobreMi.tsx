import sobre from "../../data/sobre.json";
import { loc } from "../idioma";
import { forma } from "../medida";
import { Enlace, Enlaces, Foto } from "../piezas";
import { pagina, ruta } from "../rutas";
import { CV } from "../sitio";
import { T } from "../textos";
import { FOTOS, VerFotos } from "./fotos";

export function SobreMi() {
  return (
    <main className="pag">
      <div className="yo">
        <div>
          <h1 className="largo">{loc(pagina("sobre-mi").nombre)}</h1>
          {sobre.parrafos.map((texto) => <p key={loc(texto)} className="entra">{loc(texto)}</p>)}
          <Enlaces><Enlace href={CV}>{T.sobre.cv}</Enlace><Enlace href={ruta("recorrido")}>{T.sobre.verRecorrido}</Enlace></Enlaces>
        </div>
        <div className="marco fija" style={forma(sobre.retrato.foto)}><Foto src={sobre.retrato.foto} alt={loc(sobre.retrato.alt)} ansiosa ver /></div>
      </div>
      <div className="tramo formacion">
        <figure><div className="marco fija" style={forma(sobre.campus.foto)}><Foto src={sobre.campus.foto} alt={loc(sobre.campus.alt)} ver /></div><figcaption>{loc(sobre.campus.pie)}</figcaption></figure>
        <div><h2>{T.sobre.estudios}</h2><ul className="pasos sin">{sobre.estudios.map(({ ano, texto }) => <li key={loc(texto)}><h3>{ano}</h3><p>{loc(texto)}</p></li>)}</ul></div>
      </div>
      <div className="tramo">
        <div className="junto"><div><h2>{T.sobre.fotosTitulo}</h2><p className="entra">{T.sobre.fotos}</p></div><VerFotos /></div>
        <div className="fotos" data-grupo="">{FOTOS.filter((f) => !f.portada).map((f) => (
          <figure key={f.imagen} style={forma(f.imagen)}>
            <div className="marco fija"><Foto src={f.imagen} alt={loc(f.pie)} ver /></div>
            <figcaption>{loc(f.pie)}{f.credito && <small>{f.credito}</small>}</figcaption>
          </figure>
        ))}</div>
      </div>
    </main>
  );
}
