import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { IDIOMA, SECCIONES, ruta, type Clave } from "./rutas";
import { T, conMiles } from "./textos";
import type { Proyecto } from "./proyectos";
import { Reserva } from "./Reserva";
import { COLORES_PLUSA, PUNTO, trazo } from "./punto";

// El logo: las letras y el punto
export const LETRAS = "M358 0V-365H566V0ZM6 -750H236L508 -404H415L686 -750H916L528 -257L395 -255Z M1708.0 -325Q1705.0 -257 1680.5 -195.5Q1656.0 -134 1609.5 -86.0Q1563.0 -38 1493.5 -11.0Q1424.0 16 1332.0 16Q1244.0 16 1167.0 -9.5Q1090.0 -35 1031.5 -85.0Q973.0 -135 940.5 -208.0Q908.0 -281 908.0 -375Q908.0 -469 941.0 -542.0Q974.0 -615 1033.5 -665.0Q1093.0 -715 1171.5 -740.5Q1250.0 -766 1343.0 -766Q1467.0 -766 1557.0 -728.0Q1647.0 -690 1702.0 -624.0Q1757.0 -558 1773.0 -471H1564.0Q1554.0 -509 1523.5 -536.5Q1493.0 -564 1447.5 -578.5Q1402.0 -593 1344.0 -593Q1274.0 -593 1223.0 -568.5Q1172.0 -544 1144.0 -495.5Q1116.0 -447 1116.0 -375Q1116.0 -302 1146.0 -252.0Q1176.0 -202 1231.5 -177.0Q1287.0 -152 1362.0 -152Q1435.0 -152 1491.0 -172.5Q1547.0 -193 1580.5 -233.0Q1614.0 -273 1619.0 -329ZM1382.0 -242V-388H1780.0V0H1633.0L1604.0 -297L1643.0 -242Z";

// El punto del logo. Lo mueve «cruzar», en motor.ts; con «plusa» lleva también los cuatro colores de la familia.
export const Punto = ({ plusa = false }: { plusa?: boolean }) => (
  <g transform={`translate(${PUNTO.x} ${PUNTO.y})`}>
    <g className="punto">
      <path className="bola" d={trazo(0)} />
      {plusa && <g className="cuatro" transform="rotate(-8)">{COLORES_PLUSA.map((color, i) => <path key={color} d={trazo(0, i)} fill={color} />)}</g>}
    </g>
  </g>
);

const CORREO = "garridoparrayeraytx@gmail.com";
const CAFE = "https://buy.stripe.com/28E3cv7ou1F04S0ekI9IQ00?client_reference_id=portfolio";
const KOFI = "https://ko-fi.com/ygarrido";

export const foto = (nombre: string) => `/img/web/${nombre}.webp`;

export function Foto({ src, alt = "", clase, ansiosa = false, ver = false }: { src: string; alt?: string; clase?: string; ansiosa?: boolean; ver?: boolean }) {
  let carga: "lazy" | "eager" = "lazy";
  if (ansiosa) {
    carga = "eager";
  }
  // Con «ver», la foto se abre a pantalla completa al tocarla (Visor.tsx)
  let abre = {};
  if (ver) {
    abre = { "data-ver": "", role: "button", tabIndex: 0 };
  }
  return <img src={src} alt={alt} className={clase} loading={carga} decoding="async" draggable={false} {...abre} />;
}

export function Enlace({ href, children, clase = "enl" }: { href: string; children: ReactNode; clase?: string }) {
  if (/^https?:|\.pdf$/.test(href)) {
    return <a className={clase} href={href} target="_blank" rel="noopener">{children}</a>;
  }
  return <a className={clase} href={href}>{children}</a>;
}

export const Enlaces = ({ children }: { children: ReactNode }) => <p className="enls">{children}</p>;

export const Movil = ({ nombre, alt = "", clase = "", ver = false }: { nombre: string; alt?: string; clase?: string; ver?: boolean }) => (
  <div className={`movil ${clase}`}><Foto src={foto(nombre)} alt={alt} ver={ver} /></div>
);

// Las pantallas de una app. En el ordenador van tres a la vista; en el móvil se pasan con el dedo, con sus puntos debajo.
export function Carril({ nombres, alt }: { nombres: string[]; alt: string }) {
  const tira = useRef<HTMLDivElement>(null);
  const [cual, setCual] = useState(0);
  const mirar = () => {
    const t = tira.current;
    if (!t) {
      return;
    }
    const centro = t.scrollLeft + t.clientWidth / 2;
    const lejos = [...t.children].map((hijo) => Math.abs((hijo as HTMLElement).offsetLeft + (hijo as HTMLElement).offsetWidth / 2 - centro));
    setCual(lejos.indexOf(Math.min(...lejos)));
  };
  const ir = (i: number) => {
    const t = tira.current;
    const hijo = t && (t.children[i] as HTMLElement);
    if (t && hijo) {
      t.scrollTo({ left: hijo.offsetLeft - (t.clientWidth - hijo.offsetWidth) / 2, behavior: "smooth" });
    }
  };
  return (
    <>
      <div className="carril" data-grupo="" ref={tira} onScroll={mirar}>{nombres.map((nombre, i) => <Movil key={nombre} nombre={nombre} clase={`c${i}`} alt={`${alt} ${i + 1}`} ver />)}</div>
      <div className="puntos">{nombres.map((nombre, i) => <button key={nombre} type="button" aria-label={`${alt} ${i + 1}`} aria-current={i === cual} onClick={() => ir(i)} />)}</div>
    </>
  );
}

export const textoEnlace = (enlace: Proyecto["enlaces"][number], nombre: string) => {
  if (enlace.tipo === "abrir") {
    return `${T.ficha.abrir} ${nombre}`;
  }
  if (enlace.tipo === "visitar") {
    return `${T.ficha.visitar} ${enlace.destino.replace(/^https?:\/\/|\/$/g, "")}`;
  }
  if (enlace.tipo === "codigo") {
    return T.ficha.codigo;
  }
  return "Google Play";
};

// La cifra total sube desde cero la primera vez que se ve
export function Cuenta({ valor }: { valor: number }) {
  const caja = useRef<HTMLParagraphElement>(null);
  const [visto, setVisto] = useState(false);
  const [ahora, setAhora] = useState(valor);
  useEffect(() => {
    if (visto || !caja.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAhora(valor);
      return;
    }
    let marco = 0;
    const vigia = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((entrada) => entrada.isIntersecting)) {
          return;
        }
        vigia.disconnect();
        const inicio = performance.now();
        const sube = (t: number) => {
          const k = Math.min(Math.max((t - inicio) / 1900, 0), 1);
          setAhora(valor * (1 - (1 - k) ** 4));
          if (k < 1) {
            marco = requestAnimationFrame(sube);
          } else {
            setVisto(true);
          }
        };
        marco = requestAnimationFrame(sube);
      },
      { threshold: 0.4 },
    );
    vigia.observe(caja.current);
    return () => {
      vigia.disconnect();
      cancelAnimationFrame(marco);
    };
  }, [valor, visto]);
  return (
    <p className="enorme" ref={caja}>
      <span className="sr">{conMiles(valor)}</span>
      <span aria-hidden="true">{conMiles(ahora)}</span>
    </p>
  );
}

// El próximo autobús de verdad, con el GPS de Bide+
type Salida = { lineCode: string; headsign: string; etaMinutes: number; scheduledTime: string; status: string };

export function Directo() {
  const [texto, setTexto] = useState(T.directo.consultando);
  useEffect(() => {
    let activo = true;
    const pedir = () =>
      fetch("/bide-api/stops/1863/departures?limit=6")
        .then((respuesta) => {
          if (!respuesta.ok) {
            throw new Error(String(respuesta.status));
          }
          return respuesta.json();
        })
        .then((datos: { departures?: Salida[] }) => {
          const proxima = (datos.departures || []).find((salida) => salida.lineCode === "A3513" && salida.status !== "likely_departed");
          if (!activo) {
            return;
          }
          if (!proxima) {
            setTexto(T.directo.nada);
            return;
          }
          let cuando = T.directo.minutos(proxima.etaMinutes);
          if (proxima.etaMinutes <= 0) {
            cuando = T.directo.llegando;
          }
          if (proxima.etaMinutes > 90) {
            cuando = T.directo.aLas(proxima.scheduledTime);
          }
          setTexto(`${T.directo.hacia(proxima.lineCode, proxima.headsign)}, ${cuando}`);
        })
        .catch(() => activo && setTexto(T.directo.nada));
    pedir();
    const reloj = window.setInterval(pedir, 60000);
    return () => {
      activo = false;
      window.clearInterval(reloj);
    };
  }, []);
  return (
    <p className="directo" aria-live="polite">
      <span>{T.directo.titulo}</span>
      <strong>{texto}</strong>
    </p>
  );
}

// El contacto: se elige para qué y, debajo, sale un mensaje o el calendario de reuniones.
// Los mensajes llegan a las consultas de Plusa.
export const REUNION = 1; // su sitio en T.contacto.opciones

export function Carta({ elegida = 0 }: { elegida?: number }) {
  const [estado, setEstado] = useState<"listo" | "enviando" | "enviado" | "error">("listo");
  const [que, setQue] = useState(elegida);
  // «Avísame de lo nuevo» solo necesita un correo
  const soloAviso = que === T.contacto.opciones.length - 1;
  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = new FormData(formulario);
    const campo = (nombre: string) => String(datos.get(nombre) || "").trim();
    setEstado("enviando");
    fetch("https://plusa.es/api/public/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        app: "yeraygarrido-dev",
        kind: "other",
        locale: IDIOMA,
        email: campo("correo"),
        message: `${campo("nombre")} escribe desde yeraygarrido.dev.\n${T.contacto.que} ${T.contacto.opciones[que]}\n\n${campo("mensaje")}`,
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
          {T.contacto.opciones.map((opcion, i) => (
            <label key={opcion}><input type="radio" name="que" value={opcion} checked={i === que} onChange={() => setQue(i)} /><span>{opcion}</span></label>
          ))}
        </div>
      </fieldset>
      {que === REUNION && <Reserva />}
      <form onSubmit={enviar} hidden={que === REUNION}>
        <div className="par">
          <label>{T.contacto.nombre}<input name="nombre" type="text" autoComplete="name" required maxLength={120} /></label>
          <label>{T.contacto.correo}<input name="correo" type="email" autoComplete="email" required maxLength={190} /></label>
        </div>
        {!soloAviso && <label>{T.contacto.mensaje}<textarea name="mensaje" rows={4} required minLength={5} maxLength={4000} /></label>}
        <label className="trampa" aria-hidden="true">Web<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
        <button className="bt" type="submit" disabled={estado === "enviando"}>{boton}</button>
        <p className="aviso" role="status">
          {estado === "listo" && T.contacto.privacidad}
          {estado === "enviado" && T.contacto.enviado}
          {estado === "error" && <>{T.contacto.error} <a href={`mailto:${CORREO}`}>{CORREO}</a></>}
        </p>
      </form>
    </div>
  );
}

// Las otras formas de dar conmigo, junto al formulario
export const Directas = () => (
  <ul className="directas">
    <li><a href={`mailto:${CORREO}`}><span>{T.contacto.porCorreo}</span><strong>{CORREO}</strong></a></li>
    <li><a href="https://www.linkedin.com/in/yeray-garrido" target="_blank" rel="noopener"><span>LinkedIn</span><strong>yeray-garrido</strong></a></li>
  </ul>
);

const PAGINAS: [Clave, string][] = [["inicio", T.menu.inicio], ...SECCIONES.map((clave): [Clave, string] => [clave, T.secciones[clave][0]]), ["contacto", T.menu.contacto]];

export function Pie() {
  return (
    <footer className="pieweb">
      <ul>{PAGINAS.map(([clave, nombre]) => <li key={clave}><a href={ruta(clave)}>{nombre}</a></li>)}</ul>
      <div>
        <ul>
          <li><Enlace clase="" href="https://www.linkedin.com/in/yeray-garrido">LinkedIn</Enlace></li>
          <li><Enlace clase="" href="https://github.com/Garridoparrayeray">GitHub</Enlace></li>
          <li><Enlace clase="" href="https://orcid.org/0009-0008-0459-0294">ORCID</Enlace></li>
          <li><Enlace clase="" href={`/CV_YerayGarrido_${IDIOMA}.pdf`}>{T.sobre.cv}</Enlace></li>
        </ul>
        <ul className="apoyo">
          <li><Enlace clase="" href={CAFE}>{T.pie.cafe}</Enlace></li>
          <li><Enlace clase="" href={KOFI}>{T.pie.kofi}</Enlace></li>
        </ul>
      </div>
      <p><span>© 2027 Yeray Garrido</span><a href={ruta("legal")}>{T.pie.legal}</a></p>
    </footer>
  );
}
