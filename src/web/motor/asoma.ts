import { $, $$, tope } from "./util";

// En las listas, la foto de cada fila sale en el hueco que queda entre los nombres y la segunda columna.
// Nunca encima del texto: si no hay sitio, no sale.
const AIRE = 36;
const MINIMA = 150;

const finDelTexto = (caja: Element) => {
  const texto = document.createRange();
  texto.selectNodeContents(caja);
  return texto.getBoundingClientRect().right;
};

export const crearAsoma = () => {
  const caja = $(".asoma")!;
  const img = $<HTMLImageElement>("img", caja)!;
  const pedidas = new Set<string>();
  let fila: HTMLElement | null = null;

  const esconder = () => {
    fila = null;
    caja.classList.remove("on");
  };

  const colocar = () => {
    if (!fila) {
      return;
    }
    const lista = fila.closest("ul")!;
    // El hueco es el mismo para toda la lista, así la foto baja recta de una fila a otra
    const desde = Math.max(...$$("strong", lista).map(finDelTexto)) + AIRE;
    const hasta = Math.min(...$$("strong + span", lista).map((dato) => dato.getBoundingClientRect().left)) - AIRE;
    const ancho = Math.min(hasta - desde, window.innerWidth * 0.23);
    if (ancho < MINIMA) {
      esconder();
      return;
    }
    caja.style.width = `${ancho.toFixed(0)}px`;
    const alto = caja.offsetHeight;
    const f = fila.getBoundingClientRect();
    const l = lista.getBoundingClientRect();
    // Centrada en su fila, sin salirse de la lista
    const libre = Math.max(l.height - alto, 1);
    const y = l.top + libre * tope((f.top + f.height / 2 - alto / 2 - l.top) / libre);
    const x = desde + (hasta - desde - ancho) / 2;
    caja.style.transform = `translate(${x.toFixed(0)}px,${y.toFixed(0)}px)`;
  };

  const alEntrar = (e: PointerEvent) => {
    const nueva = (e.target as Element).closest<HTMLElement>("[data-foto]");
    if (!nueva || e.pointerType !== "mouse") {
      esconder();
      return;
    }
    if (nueva === fila) {
      return;
    }
    // Las demás de la lista se piden ya, para que al cambiar de fila no haya parpadeo
    $$("[data-foto]", nueva.closest("ul")!).forEach(({ dataset }) => {
      if (dataset.foto && !pedidas.has(dataset.foto)) {
        pedidas.add(dataset.foto);
        new Image().src = dataset.foto;
      }
    });
    const estaba = Boolean(fila);
    fila = nueva;
    if (img.getAttribute("src") !== nueva.dataset.foto) {
      img.src = nueva.dataset.foto || "";
    }
    colocar();
    if (fila && !estaba) {
      caja.getBoundingClientRect(); // aparece ya en su sitio, sin venir volando desde el anterior
      caja.classList.add("on");
    }
  };

  img.addEventListener("load", colocar);
  document.addEventListener("pointerover", alEntrar);
  window.addEventListener("scroll", colocar, { passive: true });
  const parar = () => {
    img.removeEventListener("load", colocar);
    document.removeEventListener("pointerover", alEntrar);
    window.removeEventListener("scroll", colocar);
  };
  return { esconder, parar };
};
