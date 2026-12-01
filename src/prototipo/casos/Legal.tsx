import { Medicion } from "../piezas";
import { C, rutaInicio, rutaLegal } from "./casos";
import { Cabecera, Pie } from "./Caso";

export default function Legal() {
  return (
    <div className="tr cs">
      <Cabecera volver={rutaInicio("")} rutaIdioma={(codigo) => rutaLegal(codigo)} />
      <main className="cs-main">
        <header className="pr-cabeza">
          <h1 className="tr-titulo cs-titulo">{C.legal.titulo}</h1>
        </header>
        {C.legal.secciones.map((seccion) => (
          <section key={seccion.id} id={seccion.id} className="cs-seccion lg-seccion">
            <h2 className="cs-h2">{seccion.titulo}</h2>
            {seccion.parrafos.map((parrafo) => (
              <p key={parrafo} className="tr-texto">
                {parrafo}
              </p>
            ))}
          </section>
        ))}
        <Pie />
      </main>
      <Medicion />
    </div>
  );
}
