import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IDIOMA, T } from "./textos";

type EstadoEnvio = "listo" | "enviando" | "enviado" | "error";

export function FormularioContacto({ alReservar }: { alReservar?: () => void }) {
  const [abierto, setAbierto] = useState(false);
  const [estado, setEstado] = useState<EstadoEnvio>("listo");
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [trampa, setTrampa] = useState("");
  const primerCampo = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!abierto) {
      return;
    }
    ScrollTrigger.refresh();
    if (primerCampo.current) {
      primerCampo.current.focus();
    }
  }, [abierto]);

  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    setEstado("enviando");
    fetch("https://plusa.es/api/public/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        app: "yeraygarrido-dev",
        kind: "other",
        locale: IDIOMA,
        email: correo.trim(),
        message: `${nombre.trim()} escribe desde yeraygarrido.dev:\n\n${mensaje.trim()}`,
        website: trampa,
        context: { page: window.location.pathname },
      }),
    })
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error(String(respuesta.status));
        }
        setEstado("enviado");
        setNombre("");
        setCorreo("");
        setMensaje("");
      })
      .catch(() => {
        setEstado("error");
      });
  };

  let textoBoton = T.formulario.enviar;
  if (estado === "enviando") {
    textoBoton = T.formulario.enviando;
  }
  let aviso: ReactNode = null;
  if (estado === "enviado") {
    aviso = <p className="tr-formulario-aviso">{T.formulario.enviado}</p>;
  }
  if (estado === "error") {
    aviso = (
      <p className="tr-formulario-aviso tr-formulario-error">
        {T.formulario.error} <a href="mailto:garridoparrayeraytx@gmail.com">garridoparrayeraytx@gmail.com</a>.
      </p>
    );
  }

  return (
    <>
      <div className="tr-acciones tr-aparece">
        <button type="button" className="tr-boton tr-boton-claro" aria-expanded={abierto} aria-controls="tr-formulario" onClick={() => setAbierto(!abierto)}>
          {T.formulario.escribirme}
        </button>
        <a className="tr-boton tr-boton-borde" href="#plusa-calendar" onClick={alReservar}>{T.formulario.reservar}</a>
      </div>
      {abierto && (
        <form className="tr-formulario" id="tr-formulario" onSubmit={enviar}>
          <label className="tr-campo">
            <span>{T.formulario.nombre}</span>
            <input ref={primerCampo} type="text" name="nombre" autoComplete="name" required maxLength={120} value={nombre} onChange={(evento) => setNombre(evento.target.value)} />
          </label>
          <label className="tr-campo">
            <span>{T.formulario.correo}</span>
            <input type="email" name="correo" autoComplete="email" required maxLength={190} value={correo} onChange={(evento) => setCorreo(evento.target.value)} />
          </label>
          <label className="tr-campo tr-campo-entero">
            <span>{T.formulario.mensaje}</span>
            <textarea name="mensaje" required minLength={5} maxLength={4000} rows={5} value={mensaje} onChange={(evento) => setMensaje(evento.target.value)} />
          </label>
          <label className="tr-trampa" aria-hidden="true">
            Web
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={trampa} onChange={(evento) => setTrampa(evento.target.value)} />
          </label>
          <div className="tr-formulario-pie">
            <button type="submit" className="tr-boton tr-boton-claro" disabled={estado === "enviando"}>
              {textoBoton}
            </button>
            <p className="tr-formulario-privacidad">{T.formulario.privacidad}</p>
          </div>
          <div aria-live="polite">{aviso}</div>
        </form>
      )}
    </>
  );
}
