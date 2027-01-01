import { useState, type FormEvent } from "react";
import opciones from "../data/contacto.json";
import { IDIOMA, loc, type Texto } from "./idioma";
import { Reserva } from "./Reserva";
import { ruta } from "./rutas";
import { DOMINIO, SITIO } from "./sitio";
import { T } from "./textos";

// El contacto: se elige para qué y, debajo, sale un mensaje o el calendario de reuniones.
// Los mensajes llegan a las consultas de Plusa.
// Las opciones están en src/data/contacto.json: «muestra» dice si en vez del mensaje sale el calendario o solo se pide el correo.
// Cada una se puede abrir desde un enlace con su nombre: /contacto/#prensa.
type Opcion = { id: string; texto: Texto; muestra?: string };
const OPCIONES: Opcion[] = opciones;
export const esOpcion = (id: string) => OPCIONES.some((opcion) => opcion.id === id);
export const enlaceContacto = (id: string) => `${ruta("contacto")}#${id}`;

export function Carta({ elegida = OPCIONES[0].id }: { elegida?: string }) {
  const [estado, setEstado] = useState<"listo" | "enviando" | "enviado" | "error">("listo");
  const [id, setId] = useState(elegida);
  const { texto, muestra } = OPCIONES.find((opcion) => opcion.id === id)!;
  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = new FormData(formulario);
    const campo = (nombre: string) => String(datos.get(nombre) || "").trim();
    setEstado("enviando");
    fetch(`${SITIO.plusa.api}/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        app: SITIO.plusa.app,
        kind: "other",
        locale: IDIOMA,
        email: campo("correo"),
        message: `${campo("nombre")} escribe desde ${DOMINIO}.\n${T.contacto.que} ${loc(texto)}\n\n${campo("mensaje")}`,
        website: campo("website"),
        context: { page: window.location.pathname },
      }),
    })
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error(String(respuesta.status));
        }
        formulario.reset();
        setEstado("enviado");
      })
      .catch(() => setEstado("error"));
  };
  let boton = T.contacto.enviar;
  if (estado === "enviando") {
    boton = T.contacto.enviando;
  }
  return (
    <div className="carta">
      <fieldset>
        <legend>{T.contacto.que}</legend>
        <div className="ops">
          {OPCIONES.map((opcion) => (
            <label key={opcion.id}><input type="radio" name="que" value={opcion.id} checked={opcion.id === id} onChange={() => setId(opcion.id)} /><span>{loc(opcion.texto)}</span></label>
          ))}
        </div>
      </fieldset>
      {muestra === "calendario" && <Reserva />}
      <form onSubmit={enviar} hidden={muestra === "calendario"}>
        <div className="par">
          <label>{T.contacto.nombre}<input name="nombre" type="text" autoComplete="name" required maxLength={120} /></label>
          <label>{T.contacto.correo}<input name="correo" type="email" autoComplete="email" required maxLength={190} /></label>
        </div>
        {muestra !== "correo" && <label>{T.contacto.mensaje}<textarea name="mensaje" rows={4} required minLength={5} maxLength={4000} /></label>}
        <label className="trampa" aria-hidden="true">Web<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
        <button className="bt" type="submit" disabled={estado === "enviando"}>{boton}</button>
        <p className="aviso" role="status">
          {estado === "listo" && T.contacto.privacidad}
          {estado === "enviado" && T.contacto.enviado}
          {estado === "error" && <>{T.contacto.error} <a href={`mailto:${SITIO.correo}`}>{SITIO.correo}</a></>}
        </p>
      </form>
    </div>
  );
}

// Las otras formas de dar conmigo, junto al formulario
export const Directas = () => (
  <ul className="directas">
    <li><a href={`mailto:${SITIO.correo}`}><span>{T.contacto.porCorreo}</span><strong>{SITIO.correo}</strong></a></li>
    {SITIO.redes.filter((red) => red.enContacto).map((red) => <li key={red.nombre}><a href={red.enlace} target="_blank" rel="noopener"><span>{red.nombre}</span><strong>{red.usuario}</strong></a></li>)}
  </ul>
);
