import { $ } from "./util";

// El punto del logo hace de telón: crece desde donde se ha pulsado, tapa, y vuelve a ser el punto de la página nueva.
// Devuelve si ha llegado al final: otro toque mientras se recoge lo corta y empieza de nuevo.
export const telon = async (x: number, y: number, color: string, cambiar: () => void) => {
  const tela = $(".telon")!;
  const raiz = document.documentElement;
  const circulo = (radio: number, cx: number, cy: number) => ({ clipPath: `circle(${radio}px at ${cx}px ${cy}px)` });
  const lejos = (cx: number, cy: number) => Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));
  const mover = (fases: Keyframe[], duration: number, easing: string) =>
    tela.animate(fases, { duration, easing, fill: "forwards" }).finished.then(
      () => true,
      () => false,
    );
  tela.getAnimations().forEach((anterior) => anterior.cancel());
  raiz.classList.add("cambiando");
  tela.style.background = color;
  tela.style.visibility = "visible";
  if (!(await mover([circulo(0, x, y), circulo(lejos(x, y), x, y)], 460, "cubic-bezier(.6,0,.3,1)"))) {
    return false;
  }
  cambiar();
  // En la portada vuelve al punto grande; en las demás, al de la cabecera
  let bola = $<SVGElement>("#marca .bola")!;
  const grande = $<SVGElement>(".logo-fijo .bola");
  if (grande && window.scrollY < 3) {
    bola = grande;
  }
  const c = bola.getBoundingClientRect();
  const px = c.left + c.width / 2;
  const py = c.top + c.height / 2;
  if (!(await mover([circulo(lejos(px, py), px, py), circulo(c.width / 2, px, py)], 720, "cubic-bezier(.7,0,.2,1)"))) {
    return false;
  }
  tela.style.visibility = "hidden";
  tela.getAnimations().forEach((hecha) => hecha.cancel());
  raiz.classList.remove("cambiando");
  return true;
};
