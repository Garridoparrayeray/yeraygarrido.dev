import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { IDIOMA, T } from "./textos";
import { C, rutaLegal } from "./casos/casos";

gsap.registerPlugin(ScrollTrigger);

export const LETRAS_YG = "M358 0V-365H566V0ZM6 -750H236L508 -404H415L686 -750H916L528 -257L395 -255Z M1708.0 -325Q1705.0 -257 1680.5 -195.5Q1656.0 -134 1609.5 -86.0Q1563.0 -38 1493.5 -11.0Q1424.0 16 1332.0 16Q1244.0 16 1167.0 -9.5Q1090.0 -35 1031.5 -85.0Q973.0 -135 940.5 -208.0Q908.0 -281 908.0 -375Q908.0 -469 941.0 -542.0Q974.0 -615 1033.5 -665.0Q1093.0 -715 1171.5 -740.5Q1250.0 -766 1343.0 -766Q1467.0 -766 1557.0 -728.0Q1647.0 -690 1702.0 -624.0Q1757.0 -558 1773.0 -471H1564.0Q1554.0 -509 1523.5 -536.5Q1493.0 -564 1447.5 -578.5Q1402.0 -593 1344.0 -593Q1274.0 -593 1223.0 -568.5Q1172.0 -544 1144.0 -495.5Q1116.0 -447 1116.0 -375Q1116.0 -302 1146.0 -252.0Q1176.0 -202 1231.5 -177.0Q1287.0 -152 1362.0 -152Q1435.0 -152 1491.0 -172.5Q1547.0 -193 1580.5 -233.0Q1614.0 -273 1619.0 -329ZM1382.0 -242V-388H1780.0V0H1633.0L1604.0 -297L1643.0 -242Z";

export type Imagen = { src: string; alt: string };

const FOTOS_INCLINABLES = ".tr-retrato, .tr-papel-portada, .tr-movil";

export const inclinarFotos = (raiz: HTMLElement) => {
  if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
    return () => {};
  }
  const alMover = (evento: PointerEvent) => {
    const foto = (evento.target as Element).closest(FOTOS_INCLINABLES) as HTMLElement | null;
    if (!foto) {
      return;
    }
    const caja = foto.getBoundingClientRect();
    const x = (evento.clientX - caja.left) / caja.width - 0.5;
    const y = (evento.clientY - caja.top) / caja.height - 0.5;
    foto.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) scale(1.02)`;
  };
  const alSalir = (evento: PointerEvent) => {
    const foto = (evento.target as Element).closest(FOTOS_INCLINABLES) as HTMLElement | null;
    if (foto && !foto.contains(evento.relatedTarget as Node | null)) {
      foto.style.transform = "";
    }
  };
  raiz.addEventListener("pointermove", alMover);
  raiz.addEventListener("pointerout", alSalir);
  return () => {
    raiz.removeEventListener("pointermove", alMover);
    raiz.removeEventListener("pointerout", alSalir);
  };
};

export const etiquetaAmpliar = (raiz: HTMLElement) => {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return () => {};
  }
  const pista = document.createElement("div");
  pista.className = "tr-pista-ampliar";
  pista.setAttribute("aria-hidden", "true");
  pista.innerHTML = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><path d="M10 2h4v4M14 2L9.5 6.5M6 14H2v-4M2 14l4.5-4.5"/></svg><span>${T.visor.ampliar}</span>`;
  raiz.appendChild(pista);

  let visible = false;
  const ocultar = () => {
    if (visible) {
      visible = false;
      pista.classList.remove("visible");
    }
  };

  const alMover = (evento: PointerEvent) => {
    if (evento.pointerType !== "mouse" && evento.pointerType !== "pen") {
      ocultar();
      return;
    }
    const objetivo = evento.target as Element | null;
    if (!objetivo) {
      ocultar();
      return;
    }
    const imagen = objetivo.closest('img[data-ampliar="si"]');
    if (!imagen) {
      ocultar();
      return;
    }
    const ancho = pista.offsetWidth || 104;
    const alto = pista.offsetHeight || 34;
    let x = evento.clientX + 16;
    let y = evento.clientY + 16;
    if (x + ancho > window.innerWidth - 12) {
      x = evento.clientX - ancho - 14;
    }
    if (y + alto > window.innerHeight - 12) {
      y = evento.clientY - alto - 14;
    }
    pista.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
    if (!visible) {
      visible = true;
      pista.classList.add("visible");
    }
  };

  raiz.addEventListener("pointermove", alMover);
  raiz.addEventListener("pointerleave", ocultar);
  raiz.addEventListener("click", ocultar);
  window.addEventListener("scroll", ocultar, { passive: true });
  return () => {
    raiz.removeEventListener("pointermove", alMover);
    raiz.removeEventListener("pointerleave", ocultar);
    raiz.removeEventListener("click", ocultar);
    window.removeEventListener("scroll", ocultar);
    pista.remove();
  };
};

export const animarCifra = (nodo: HTMLElement, disparador?: HTMLElement, retraso = 0) => {
  const texto = nodo.dataset.cifra || (nodo.textContent || "").trim();
  const partes = texto.match(/^(\D*)(\d[\d.,\s]*)(.*)$/);
  if (!partes) {
    return () => {};
  }
  const prefijo = partes[1];
  const crudo = partes[2].trim();
  const sufijo = partes[3];
  const esMiles = /^\d{1,3}([.,\s]\d{3})+$/.test(crudo);
  const esEntero = /^\d+$/.test(crudo);
  if (!esMiles && !esEntero) {
    return () => {};
  }
  const meta = Number(crudo.replace(/[.,\s]/g, ""));
  if (!Number.isFinite(meta) || meta <= 0) {
    return () => {};
  }
  nodo.dataset.cifra = texto;
  const formatear = (valor: number) => {
    const entero = Math.round(valor);
    if (esMiles) {
      return `${prefijo}${conMiles(entero)}${sufijo}`;
    }
    return `${prefijo}${entero}${sufijo}`;
  };
  let animacion: gsap.core.Tween | null = null;
  let disparadorScroll: ScrollTrigger | null = null;
  const arrancar = () => {
    const cuenta = { n: 0 };
    nodo.style.width = `${nodo.getBoundingClientRect().width}px`;
    nodo.textContent = formatear(0);
    animacion = gsap.to(cuenta, {
      n: meta,
      duration: 1.05,
      delay: retraso,
      ease: "power3.out",
      onUpdate: () => {
        nodo.textContent = formatear(cuenta.n);
      },
      onComplete: () => {
        nodo.textContent = texto;
        nodo.style.width = "";
      },
    });
  };
  if (disparador) {
    disparadorScroll = ScrollTrigger.create({
      trigger: disparador,
      start: "top 90%",
      once: true,
      onEnter: arrancar,
    });
  } else {
    arrancar();
  }
  return () => {
    if (disparadorScroll) {
      disparadorScroll.kill();
    }
    if (animacion) {
      animacion.kill();
    }
    nodo.textContent = texto;
    nodo.style.width = "";
  };
};

export const irConTelon = (evento: MouseEvent<HTMLAnchorElement>, color: string) => {
  if (evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) {
    return;
  }
  if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    return;
  }
  evento.preventDefault();
  const destino = evento.currentTarget.href;
  let x = evento.clientX;
  let y = evento.clientY;
  if (evento.detail === 0) {
    const caja = evento.currentTarget.getBoundingClientRect();
    x = caja.left + caja.width / 2;
    y = caja.top + caja.height / 2;
  }
  const telon = document.createElement("div");
  telon.className = "tr-telon";
  telon.style.backgroundColor = color;
  document.body.appendChild(telon);
  window.addEventListener("pageshow", () => telon.remove(), { once: true });
  const radio = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  telon
    .animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${radio}px at ${x}px ${y}px)` }], {
      duration: 650,
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      fill: "forwards",
    })
    .finished.then(() => {
      window.location.href = destino;
    });
};

export function Visor({ imagen, alCerrar }: { imagen: Imagen; alCerrar: (valor: null) => void }) {
  const cerrar = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const anterior = document.activeElement as HTMLElement | null;
    if (cerrar.current) {
      cerrar.current.focus();
    }
    const alPulsarTecla = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        alCerrar(null);
      }
    };
    window.addEventListener("keydown", alPulsarTecla);
    return () => {
      window.removeEventListener("keydown", alPulsarTecla);
      if (anterior) {
        anterior.focus();
      }
    };
  }, [alCerrar]);
  return (
    <div
      className="tr-visor"
      role="dialog"
      aria-modal="true"
      aria-label={imagen.alt || T.visor.ampliada}
      data-lenis-prevent
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) {
          alCerrar(null);
        }
      }}
    >
      <button type="button" className="tr-boton tr-boton-claro tr-visor-cerrar" ref={cerrar} onClick={() => alCerrar(null)}>
        {T.visor.cerrar}
      </button>
      <img className="tr-visor-img" src={imagen.src} alt={imagen.alt} />
    </div>
  );
}

type Salida = { lineCode: string; headsign: string; etaMinutes: number; scheduledTime: string; status: string };

const cuandoSale = (salida: Salida) => {
  if (salida.etaMinutes <= 0) {
    return T.directo.llegando;
  }
  if (salida.etaMinutes > 90) {
    return T.directo.aLas(salida.scheduledTime);
  }
  return T.directo.enMinutos(salida.etaMinutes);
};

export function EnDirecto() {
  const [salidas, setSalidas] = useState<Salida[] | null>(null);
  const [fuente, setFuente] = useState("");
  const caja = useRef<HTMLElement>(null);
  const altoPrevio = useRef(0);
  useEffect(() => {
    if (!caja.current) {
      return;
    }
    const alto = caja.current.offsetHeight;
    if (altoPrevio.current !== 0 && alto !== altoPrevio.current) {
      ScrollTrigger.refresh();
    }
    altoPrevio.current = alto;
  }, [salidas]);
  useEffect(() => {
    let activo = true;
    const pedir = () => {
      fetch("/bide-api/stops/1863/departures?limit=6")
        .then((respuesta) => {
          if (!respuesta.ok) {
            throw new Error(String(respuesta.status));
          }
          return respuesta.json();
        })
        .then((datos: { departures?: Salida[]; attribution?: string }) => {
          if (!activo) {
            return;
          }
          const lista = (datos.departures || []).filter((salida) => salida.lineCode === "A3513" && salida.status !== "likely_departed");
          setSalidas(lista.slice(0, 2));
          setFuente(datos.attribution || "");
        })
        .catch(() => {
          if (activo) {
            setSalidas([]);
          }
        });
    };
    pedir();
    const intervalo = window.setInterval(pedir, 60000);
    return () => {
      activo = false;
      window.clearInterval(intervalo);
    };
  }, []);

  let contenido: ReactNode = <p className="tr-directo-nota">{T.directo.consultando}</p>;
  if (salidas && salidas.length === 0) {
    contenido = <p className="tr-directo-nota">{T.directo.sinDatos}</p>;
  }
  if (salidas && salidas.length > 0) {
    contenido = (
      <ul className="tr-directo-lista">
        {salidas.map((salida) => (
          <li key={`${salida.headsign}-${salida.scheduledTime}`}>
            <strong>{salida.lineCode}</strong>
            <span>{T.directo.hacia(salida.headsign)}</span>
            <span className="tr-directo-min">{cuandoSale(salida)}</span>
            <span className="tr-directo-estado">{T.directo.estados[salida.status] || ""}</span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <aside className="tr-directo" aria-live="polite" ref={caja}>
      <p className="tr-directo-titulo">
        <span className="tr-directo-punto" aria-hidden="true" />
        {T.directo.titulo}
      </p>
      {contenido}
      <p className="tr-directo-fuente">{T.directo.fuente} {fuente}</p>
    </aside>
  );
}

export type Metrica = { valor: string; texto: string };

type UsoCrudo = { visitors: number; visits: number } | null;

const usoCrudoPlusa: Record<string, Promise<UsoCrudo>> = {};

const SEPARADOR_MILES = { es: ".", eu: ".", en: "," };

const conMiles = (numero: number) => String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, SEPARADOR_MILES[IDIOMA]);

const pedirUsoCrudo = (app: string): Promise<UsoCrudo> => {
  if (!usoCrudoPlusa[app]) {
    usoCrudoPlusa[app] = fetch(`/api/uso?app=${app}`)
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error(String(respuesta.status));
        }
        return respuesta.json();
      })
      .then((datos: { visitors: number | null; visits: number | null }) => {
        if (typeof datos.visitors !== "number" || typeof datos.visits !== "number") {
          return null;
        }
        return { visitors: datos.visitors, visits: datos.visits };
      })
      .catch(() => null);
  }
  return usoCrudoPlusa[app];
};

const aMetricasUso = (datos: UsoCrudo): Metrica[] => {
  if (!datos) {
    return [] as Metrica[];
  }
  return [
    { valor: conMiles(datos.visitors), texto: T.uso.pendiente[0] },
    { valor: conMiles(datos.visits), texto: T.uso.pendiente[1] },
  ];
};

const pedirUso = (app: string): Promise<Metrica[]> => pedirUsoCrudo(app).then(aMetricasUso);

const USO_PENDIENTE: Metrica[] = T.uso.pendiente.map((texto) => ({ valor: "…", texto }));

// Slugs públicos activos en plusa.es/api/public/apps/<slug>/uso, que sirve con caché api/uso.js (añádelo también allí).
// Cuando expongas plusa.es o yeraygarrido.dev en esa API, añade aquí su slug y se suman automáticamente.
export const APPS_USO_GLOBAL = ["bide-plus", "gasolinera-plus"];

let usoGlobalPromesa: Promise<UsoCrudo> | null = null;

const pedirUsoGlobal = (): Promise<UsoCrudo> => {
  if (!usoGlobalPromesa) {
    usoGlobalPromesa = Promise.all(APPS_USO_GLOBAL.map((app) => pedirUsoCrudo(app))).then((lista) => {
      let visitors = 0;
      let visits = 0;
      let conDatos = false;
      lista.forEach((datos) => {
        if (datos) {
          visitors += datos.visitors;
          visits += datos.visits;
          conDatos = true;
        }
      });
      if (!conDatos) {
        return null;
      }
      return { visitors, visits };
    });
  }
  return usoGlobalPromesa;
};

const esperarConLimite = <T,>(promesa: Promise<T>, limiteMs: number): Promise<void> =>
  new Promise((resolver) => {
    let listo = false;
    const cerrar = () => {
      if (!listo) {
        listo = true;
        resolver();
      }
    };
    const reloj = window.setTimeout(cerrar, limiteMs);
    promesa.finally(() => {
      window.clearTimeout(reloj);
      cerrar();
    });
  });

export const esperarDatosPortada = (limiteMs = 3200): Promise<void> => {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }
  return esperarConLimite(pedirUsoGlobal(), limiteMs);
};

export const esperarUsoApp = (app: string, limiteMs = 2800): Promise<void> => {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }
  return esperarConLimite(pedirUsoCrudo(app), limiteMs);
};

// Prefetch inmediato en navegador para tener las métricas listas mientras se anima el logo YG.
if (typeof window !== "undefined") {
  pedirUsoGlobal();
}

const aPruebasPortada = (total: UsoCrudo): Metrica[] => {
  if (!total) {
    return T.portada.pruebas;
  }
  return [
    { valor: conMiles(total.visitors), texto: T.portada.usuarios30 },
    { valor: conMiles(total.visits), texto: T.portada.visitas30 },
    T.portada.extraPrueba,
  ];
};

// Una sola cifra, grande: la gente que ha usado las apps este mes. Si no hay datos, no sale nada.
export function UsuariosDelMes({ clase }: { clase: string }) {
  const [valor, setValor] = useState("");
  useEffect(() => {
    let activo = true;
    pedirUsoGlobal().then((total) => {
      if (activo && total) {
        setValor(conMiles(total.visitors));
      }
    });
    return () => {
      activo = false;
    };
  }, []);
  if (!valor) {
    return null;
  }
  return (
    <p className={clase}>
      <strong>{valor}</strong> {T.portada.usuarios30}
    </p>
  );
}

const PRUEBAS_CARGANDO: Metrica[] = T.portada.pruebas;

export function PruebasPortada() {
  const [items, setItems] = useState<Metrica[]>(PRUEBAS_CARGANDO);
  useEffect(() => {
    let activo = true;
    pedirUsoGlobal().then((total) => {
      if (!activo) {
        return;
      }
      setItems(aPruebasPortada(total));
    });
    return () => {
      activo = false;
    };
  }, []);
  return (
    <ul className="tr-pruebas">
      {items.map((prueba) => (
        <li key={prueba.texto}>
          <strong>{prueba.valor}</strong>
          <span>{prueba.texto}</span>
        </li>
      ))}
    </ul>
  );
}

export function MetricasVivas({ app, fijas }: { app: string; fijas: Metrica[] }) {
  const [uso, setUso] = useState<Metrica[]>(USO_PENDIENTE);
  useEffect(() => {
    let activo = true;
    pedirUso(app).then((lista) => {
      if (!activo) {
        return;
      }
      setUso((previo) => {
        if (lista.length !== previo.length) {
          window.requestAnimationFrame(() => ScrollTrigger.refresh());
        }
        return lista;
      });
    });
    return () => {
      activo = false;
    };
  }, [app]);
  return (
    <ul className="tr-metricas">
      {[...uso, ...fijas].map((metrica) => (
        <li key={metrica.texto}>
          <strong>{metrica.valor}</strong> <span>{metrica.texto}</span>
        </li>
      ))}
    </ul>
  );
}

// Enlace de pago de Stripe, el mismo en todas mis webs; la etiqueta dice de cuál viene
const ENLACE_CAFE = "https://buy.stripe.com/28E3cv7ou1F04S0ekI9IQ00?client_reference_id=portfolio";
const ENLACE_KOFI = "https://ko-fi.com/ygarrido";

export function PieLegal() {
  return (
    <footer className="tr-pie-legal">
      <span>© 2026 Yeray Garrido</span>
      <nav className="tr-apoyo" aria-label={C.apoyo.titulo}>
        <span>{C.apoyo.titulo}</span>
        <a href={ENLACE_CAFE} target="_blank" rel="noopener noreferrer">{C.apoyo.cafe}</a>
        <a href={ENLACE_KOFI} target="_blank" rel="noopener noreferrer">{C.apoyo.kofi}</a>
      </nav>
      <nav aria-label={C.legal.titulo}>
        {C.legal.secciones.map((seccion) => (
          <a key={seccion.id} href={`${rutaLegal()}#${seccion.id}`}>
            {seccion.titulo}
          </a>
        ))}
      </nav>
    </footer>
  );
}

export function Medicion() {
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
