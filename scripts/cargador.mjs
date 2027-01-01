// Lo que arranca cada página en el navegador. Va escrito dentro del HTML: funciona aunque el guion principal no llegue.
//  1. Carga el guion cuando ya se ha pintado lo primero. Si falla, lo intenta otra vez.
//  2. Si no llega, la página se queda quieta (clase «sin-guion», en web.css) pero entera: se ven las fotos y abre el menú.
//  3. Mientras no está, el formulario se manda por correo, y las fotos que fallan se piden otra vez.
const enNavegador = (guion, precargas, correo) => {
  const raiz = document.documentElement;
  // «data-vivo» lo pone el guion principal al arrancar (src/web/main.tsx)
  const vivo = () => "vivo" in raiz.dataset;
  let pedido = false;
  const quieta = () => {
    if (!vivo()) {
      raiz.classList.add("sin-guion");
    }
  };
  const pedir = (direccion, alFallar) => {
    const etiqueta = document.createElement("script");
    etiqueta.type = "module";
    etiqueta.src = direccion;
    etiqueta.onerror = alFallar;
    document.head.appendChild(etiqueta);
  };
  const cargar = () => {
    if (pedido) {
      return;
    }
    pedido = true;
    precargas.forEach((ruta) => {
      const enlace = document.createElement("link");
      enlace.rel = "modulepreload";
      enlace.href = ruta;
      document.head.appendChild(enlace);
    });
    pedir(guion, () => setTimeout(() => pedir(`${guion}?otra`, quieta), 1200));
    setTimeout(quieta, 7000);
  };

  document.addEventListener("click", (e) => {
    const boton = e.target.closest("#menu");
    if (!boton || !raiz.classList.contains("sin-guion")) {
      return;
    }
    const abierto = boton.getAttribute("aria-expanded") !== "true";
    boton.setAttribute("aria-expanded", abierto);
    document.getElementById("cabecera").setAttribute("data-abierto", abierto);
  });
  document.addEventListener("submit", (e) => {
    if (vivo()) {
      return;
    }
    e.preventDefault();
    const campo = (nombre) => (e.target.elements[nombre] || {}).value || "";
    location.href = `mailto:${correo}?subject=${encodeURIComponent(campo("nombre"))}&body=${encodeURIComponent(campo("mensaje"))}`;
  });

  const otraVez = (foto) => {
    const veces = Number(foto.dataset.otra || 0);
    if (veces < 2) {
      foto.dataset.otra = veces + 1;
      setTimeout(() => {
        foto.src = foto.getAttribute("src");
      }, 1500 * (veces + 1));
    }
  };
  document.addEventListener("error", (e) => e.target.tagName === "IMG" && otraVez(e.target), true);
  [...document.images].filter((foto) => foto.complete && foto.currentSrc && !foto.naturalWidth).forEach(otraVez);

  setTimeout(cargar, 2500);
  const tipos = (window.PerformanceObserver || {}).supportedEntryTypes || [];
  const tipo = ["largest-contentful-paint", "paint"].find((posible) => tipos.includes(posible));
  if (!tipo) {
    requestAnimationFrame(() => setTimeout(cargar));
    return;
  }
  const observador = new PerformanceObserver(() => {
    observador.disconnect();
    setTimeout(cargar);
  });
  observador.observe({ type: tipo, buffered: true });
};

export const cargador = (...datos) => `<script>(${enNavegador.toString()})(${datos.map((dato) => JSON.stringify(dato)).join(", ")});</script>`;
