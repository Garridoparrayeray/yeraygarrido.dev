export const $ = <E extends Element = HTMLElement>(selector: string, dentro: ParentNode = document) => dentro.querySelector<E>(selector);
export const $$ = <E extends Element = HTMLElement>(selector: string, dentro: ParentNode = document) => [...dentro.querySelectorAll<E>(selector)];
export const tope = (x: number) => Math.min(Math.max(x, 0), 1);
export const suave = (x: number) => x * x * (3 - 2 * x);

// Quien ha pedido menos movimiento en su dispositivo ve la web quieta
export const quieto = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
