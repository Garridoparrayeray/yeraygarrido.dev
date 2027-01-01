// El carrete se desliza con el dedo, con la rueda o arrastrando con el ratón. Desde ese momento ya no se mueve solo.
export const soltar = (tira: HTMLElement) => {
  let desde = 0;
  let base = 0;
  let coger = false;
  const libre = () => tira.classList.add("suelto");
  tira.addEventListener("touchmove", libre, { passive: true });
  tira.addEventListener("keydown", libre);
  tira.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        libre();
      }
    },
    { passive: true },
  );
  tira.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) {
      return;
    }
    coger = true;
    desde = e.clientX;
    base = tira.scrollLeft;
  });
  tira.addEventListener("pointermove", (e) => {
    if (!coger || (!tira.classList.contains("cogido") && Math.abs(e.clientX - desde) < 6)) {
      return;
    }
    if (!tira.classList.contains("cogido")) {
      libre();
      tira.classList.add("cogido");
      tira.setPointerCapture(e.pointerId); // desde aquí es arrastre: al soltar no cuenta como toque
    }
    tira.scrollLeft = base - (e.clientX - desde);
  });
  const dejar = () => {
    coger = false;
    tira.classList.remove("cogido");
  };
  tira.addEventListener("pointerup", dejar);
  tira.addEventListener("pointercancel", dejar);
};
