import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { IDIOMA, type Idioma } from "./rutas";

// El calendario de reuniones. Los huecos son los de la agenda de Plusa (plusa.es → Agenda → yeraygarrido-dev).
const AGENDA = "https://plusa.es/api/public/calendar";
const CALENDARIO = "yeraygarrido-dev";

type Hueco = { id: number; start: string; end: string; duration: number };
type Dia = { date: string; label: string; slots: Hueco[] };
type Meta = { months: string[]; weekdays: string[]; privacy_url?: string };
type Estado = "cargando" | "lista" | "vacia" | "error";

const TEXTOS = {
  es: {
    titulo: "Reserva una llamada",
    entrada: "Media hora, gratis y sin compromiso.",
    cargando: "Mirando mi agenda…",
    vacia: "Ahora mismo no tengo huecos libres. Escríbeme y buscamos uno.",
    error: "No he podido abrir la agenda. Escríbeme y buscamos un hueco.",
    anterior: "Mes anterior",
    siguiente: "Mes siguiente",
    manana: "Por la mañana",
    tarde: "Por la tarde",
    elige: "Elige un día con punto.",
    eligeHora: "Elige una hora",
    minutos: "min",
    cambiar: "Cambiar",
    medio: "Por videollamada, por teléfono o en persona en Bizkaia. Lo concretamos por correo.",
    nombre: "Tu nombre",
    correo: "Tu correo",
    telefono: "Teléfono, si lo prefieres",
    tema: "¿De qué hablamos?",
    reservar: "Reservar",
    reservando: "Reservando…",
    hecho: "Reservado.",
    hechoTexto: "Te confirmo la cita por correo.",
    otra: "Reservar otra",
    ocupado: "Ese hueco se acaba de ocupar. Elige otro.",
    privacidad: "Solo uso tus datos para responderte.",
    politica: "Privacidad",
  },
  eu: {
    titulo: "Deia erreserbatu",
    entrada: "Ordu erdi, doan eta konpromisorik gabe.",
    cargando: "Nire agenda begiratzen…",
    vacia: "Une honetan ez daukat tarte librerik. Idatzi niri eta bilatuko dugu bat.",
    error: "Ezin izan dut agenda ireki. Idatzi niri eta bilatuko dugu tarte bat.",
    anterior: "Aurreko hilabetea",
    siguiente: "Hurrengo hilabetea",
    manana: "Goizez",
    tarde: "Arratsaldez",
    elige: "Aukeratu puntua duen egun bat.",
    eligeHora: "Aukeratu ordu bat",
    minutos: "min",
    cambiar: "Aldatu",
    medio: "Bideodeiz, telefonoz edo aurrez aurre Bizkaian. Postaz zehaztuko dugu.",
    nombre: "Zure izena",
    correo: "Zure posta elektronikoa",
    telefono: "Telefonoa, nahiago baduzu",
    tema: "Zertaz hitz egingo dugu?",
    reservar: "Erreserbatu",
    reservando: "Erreserbatzen…",
    hecho: "Erreserbatuta.",
    hechoTexto: "Hitzordua postaz baieztatuko dizut.",
    otra: "Beste bat erreserbatu",
    ocupado: "Tarte hori oraintxe bete da. Aukeratu beste bat.",
    privacidad: "Zure datuak erantzuteko bakarrik erabiltzen ditut.",
    politica: "Pribatutasuna",
  },
  en: {
    titulo: "Book a call",
    entrada: "Half an hour, free and with no strings attached.",
    cargando: "Checking my calendar…",
    vacia: "I have no free slots right now. Write to me and we'll find one.",
    error: "I couldn't open the calendar. Write to me and we'll find a slot.",
    anterior: "Previous month",
    siguiente: "Next month",
    manana: "Morning",
    tarde: "Afternoon",
    elige: "Pick a day with a dot.",
    eligeHora: "Pick a time",
    minutos: "min",
    cambiar: "Change",
    medio: "By video call, by phone or in person in Bizkaia. We'll settle it by email.",
    nombre: "Your name",
    correo: "Your email",
    telefono: "Phone, if you prefer",
    tema: "What shall we talk about?",
    reservar: "Book it",
    reservando: "Booking…",
    hecho: "Booked.",
    hechoTexto: "I'll confirm the appointment by email.",
    otra: "Book another",
    ocupado: "That slot has just been taken. Pick another one.",
    privacidad: "I only use your details to reply.",
    politica: "Privacy",
  },
} satisfies Record<Idioma, Record<string, string>>;
const t = TEXTOS[IDIOMA];

const iso = (anio: number, mes: number, dia: number) => `${anio}-${String(mes + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;

export function Reserva({ nivel = "h2" }: { nivel?: "h2" | "h3" }) {
  const [estado, setEstado] = useState<Estado>("cargando");
  const [dias, setDias] = useState<Dia[]>([]);
  const [meta, setMeta] = useState<Meta | null>(null);
  const [vista, setVista] = useState({ anio: 0, mes: 0 });
  const [dia, setDia] = useState<Dia | null>(null);
  const [hueco, setHueco] = useState<Hueco | null>(null);
  const [envio, setEnvio] = useState<"no" | "enviando" | "hecho" | "ocupado">("no");
  const caja = useRef<HTMLDivElement>(null);
  const primero = useRef<HTMLInputElement>(null);

  const cargar = (elegir: boolean) =>
    fetch(`${AGENDA}/slots?calendar=${CALENDARIO}&locale=${IDIOMA}`, { headers: { Accept: "application/json" } })
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error(String(respuesta.status));
        }
        return respuesta.json() as Promise<{ data: Dia[]; meta: Meta }>;
      })
      .then((datos) => {
        const libres = datos.data.filter((d) => d.slots.length > 0).sort((a, b) => a.date.localeCompare(b.date));
        setMeta(datos.meta);
        setDias(libres);
        if (libres.length === 0) {
          setEstado("vacia");
          return;
        }
        const [anio, mes] = libres[0].date.split("-").map(Number);
        setVista({ anio, mes: mes - 1 });
        // Se abre con el primer día libre ya elegido, salvo que se acabe de perder un hueco
        if (elegir) {
          setDia(libres[0]);
        }
        setEstado("lista");
      })
      .catch(() => setEstado("error"));

  // La agenda se pide cuando el calendario está a punto de verse
  useEffect(() => {
    const el = caja.current;
    if (!el) {
      return;
    }
    const vigia = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((entrada) => entrada.isIntersecting)) {
          vigia.disconnect();
          cargar(true);
        }
      },
      { rootMargin: "900px 0px" },
    );
    vigia.observe(el);
    return () => vigia.disconnect();
  }, []);

  useEffect(() => {
    if (hueco && primero.current) {
      primero.current.focus({ preventScroll: true });
    }
  }, [hueco]);

  const porFecha = useMemo(() => new Map(dias.map((d) => [d.date, d])), [dias]);
  const clavesMes = dias.map((d) => d.date.slice(0, 7));
  const esteMes = iso(vista.anio, vista.mes, 1).slice(0, 7);
  const hayAntes = clavesMes.some((clave) => clave < esteMes);
  const hayDespues = clavesMes.some((clave) => clave > esteMes);
  const mover = (cuanto: number) => {
    const nuevo = new Date(vista.anio, vista.mes + cuanto, 1, 12);
    setVista({ anio: nuevo.getFullYear(), mes: nuevo.getMonth() });
  };

  const reservar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    if (!hueco) {
      return;
    }
    const datos = new FormData(evento.currentTarget);
    const campo = (nombre: string) => String(datos.get(nombre) || "").trim();
    setEnvio("enviando");
    fetch(`${AGENDA}/book?calendar=${CALENDARIO}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ calendar: CALENDARIO, slot_id: hueco.id, name: campo("name"), email: campo("email"), phone: campo("phone"), company: "", topic: campo("topic"), locale: IDIOMA, website: campo("website") }),
    })
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error(String(respuesta.status));
        }
        setEnvio("hecho");
      })
      .catch(() => {
        // El hueco puede haberse ocupado mientras tanto: se vuelve a pedir la agenda
        setEnvio("ocupado");
        setHueco(null);
        setDia(null);
        cargar(false);
      });
  };

  const Titulo = nivel;
  const aviso = (texto: string) => <p className="re-aviso">{texto}</p>;
  let cuerpo = aviso(t.cargando);
  if (estado === "vacia") {
    cuerpo = aviso(t.vacia);
  }
  if (estado === "error") {
    cuerpo = aviso(t.error);
  }
  if (estado === "lista" && meta) {
    const hueca = (new Date(vista.anio, vista.mes, 1, 12).getDay() + 6) % 7;
    const total = new Date(vista.anio, vista.mes + 1, 0, 12).getDate();
    const tramos = [
      { titulo: t.manana, huecos: (dia ? dia.slots : []).filter((h) => h.start < "14:00") },
      { titulo: t.tarde, huecos: (dia ? dia.slots : []).filter((h) => h.start >= "14:00") },
    ].filter((tramo) => tramo.huecos.length > 0);
    cuerpo = (
      <div className="re-cuerpo">
        <div className="re-mes">
          <div className="re-nav">
            <strong>{meta.months[vista.mes]} {vista.anio}</strong>
            <span>
              <button type="button" aria-label={t.anterior} disabled={!hayAntes} onClick={() => mover(-1)}>←</button>
              <button type="button" aria-label={t.siguiente} disabled={!hayDespues} onClick={() => mover(1)}>→</button>
            </span>
          </div>
          <div className="re-semana" aria-hidden="true">{meta.weekdays.map((nombre) => <span key={nombre}>{nombre}</span>)}</div>
          <div className="re-dias">
            {Array.from({ length: hueca }, (_, i) => <span key={`h${i}`} />)}
            {Array.from({ length: total }, (_, i) => {
              const libre = porFecha.get(iso(vista.anio, vista.mes, i + 1));
              if (!libre) {
                return <span key={i} className="re-no">{i + 1}</span>;
              }
              return (
                <button key={i} type="button" aria-label={libre.label} aria-pressed={dia === libre} onClick={() => { setDia(libre); setHueco(null); setEnvio("no"); }}>
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
        <div className="re-horas" aria-live="polite">
          {!dia && <p className="re-pista">{envio === "ocupado" ? t.ocupado : t.elige}</p>}
          {dia && !hueco && (
            <>
              <p className="re-dia">{dia.label}</p>
              {tramos.map((tramo) => (
                <div key={tramo.titulo} className="re-tramo">
                  <span>{tramo.titulo}</span>
                  <div>{tramo.huecos.map((h) => <button key={h.id} type="button" onClick={() => setHueco(h)}>{h.start}</button>)}</div>
                </div>
              ))}
            </>
          )}
          {dia && hueco && envio !== "hecho" && (
            <form className="re-datos" onSubmit={reservar}>
              <p className="re-dia">
                {dia.label}, {hueco.start}
                <button type="button" onClick={() => setHueco(null)}>{t.cambiar}</button>
              </p>
              <label>{t.nombre}<input ref={primero} name="name" type="text" autoComplete="name" required maxLength={120} /></label>
              <label>{t.correo}<input name="email" type="email" autoComplete="email" required maxLength={190} /></label>
              <label>{t.telefono}<input name="phone" type="tel" autoComplete="tel" maxLength={32} /></label>
              <label>{t.tema}<textarea name="topic" rows={2} required minLength={5} maxLength={1000} /></label>
              <label className="trampa" aria-hidden="true">Web<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
              <button className="bt" type="submit" disabled={envio === "enviando"}>{envio === "enviando" ? t.reservando : t.reservar}</button>
              <p className="re-fino">
                {t.medio} {t.privacidad}{" "}
                {meta.privacy_url && <a href={meta.privacy_url} target="_blank" rel="noopener noreferrer">{t.politica}</a>}
              </p>
            </form>
          )}
          {dia && hueco && envio === "hecho" && (
            <div className="re-hecho">
              <i aria-hidden="true" />
              <p className="re-grande">{t.hecho}</p>
              <p>{dia.label}, {hueco.start}. {t.hechoTexto}</p>
              <button type="button" className="enl" onClick={() => { setDia(null); setHueco(null); setEnvio("no"); cargar(true); }}>{t.otra}</button>
            </div>
          )}
        </div>
      </div>
    );
  }
  return (
    <div className="reserva" ref={caja}>
      <div className="re-cab">
        <Titulo>{t.titulo}</Titulo>
        <p>{t.entrada}</p>
      </div>
      {cuerpo}
    </div>
  );
}
