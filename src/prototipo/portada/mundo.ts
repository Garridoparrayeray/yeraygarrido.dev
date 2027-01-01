// El mapa 3D de la portada, en WebGL2 y sin librerías. Dibuja cuatro cosas: el relieve, el recorrido,
// las líneas de transporte y las luces (gasolineras que luego forman figuras). No sabe nada del scroll:
// recibe un Estado y lo pinta. Coordenadas en km con origen en Elantxobe (x al este, z al sur).
import { FIGURAS } from "./figuras";

export type Estado = {
  x: number; z: number; dist: number; giro: number; alza: number; // cámara: dónde mira, desde qué lejos y en qué ángulo
  ox: number; oy: number; // desplazamiento de la escena en pantalla, de −1 a 1
  bizkaia: number; euskal: number; // presencia de cada relieve
  ruta: number; camino: number; // presencia del recorrido y cuánto lleva hecho
  redes: number; lineas: number; // cuántas redes están encendidas y con qué fuerza
  luces: number; onda: number; alto: number; // gasolineras: fuerza, km alcanzados por la onda y altura en km
  vuelo: number; figura: number; tam: number; fx: number; fy: number; vuelta: number; // figuras
};

type Trozo = { tipo: "int16" | "uint16" | "uint8" | "float32"; desde: number; n: number; [clave: string]: number | string };
type Relieve = Trozo & { ancho: number; alto: number; x0: number; x1: number; z0: number; z1: number };
type Cabecera = {
  bizkaia: Relieve; euskalHerria: Relieve; ruta: Trozo; redesLargo: Trozo; redesRed: Trozo; redesXZ: Trozo; gasXZ: Trozo; gasPrecio: Trozo;
  paradas: Record<string, { x: number; z: number; t: number }>;
  redes: { slug: string; nombre: string; color: string }[];
};

const VISTA = (28 * Math.PI) / 180;
const EXAGERA = 2.6;

const TIPOS = { int16: Int16Array, uint16: Uint16Array, uint8: Uint8Array, float32: Float32Array };

const descargar = async (ruta: string) => {
  const respuesta = await fetch(ruta);
  if (!respuesta.ok) {
    throw new Error(`mapa: ${respuesta.status}`);
  }
  let crudo = await respuesta.arrayBuffer();
  const marca = new Uint8Array(crudo, 0, 2);
  if (marca[0] === 0x1f && marca[1] === 0x8b) {
    crudo = await new Response(new Blob([crudo]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  }
  const largo = new DataView(crudo).getUint32(0, true);
  const cabecera = JSON.parse(new TextDecoder().decode(new Uint8Array(crudo, 4, largo))) as Cabecera;
  const leer = (trozo: Trozo) => new TIPOS[trozo.tipo](crudo, 4 + largo + trozo.desde, trozo.n);
  return { cabecera, leer };
};

const VS_RELIEVE = `#version 300 es
precision highp float;
layout(location=0) in float aH;
layout(location=1) in float aS;
uniform mat4 uVP; uniform ivec2 uN; uniform vec4 uCaja; uniform float uExag, uSube;
out float vH; out float vS; out vec2 vP; out vec2 vQ;
void main(){
  ivec2 c = ivec2(gl_VertexID % uN.x, gl_VertexID / uN.x);
  vQ = vec2(c) / vec2(uN - 1);
  vP = mix(uCaja.xy, uCaja.zw, vQ);
  float k = clamp(uSube * 2.2 - length(vP) / 60., 0., 1.);
  k = k * k * (3. - 2. * k);
  vH = aH; vS = aS;
  gl_Position = uVP * vec4(vP.x, max(aH, 0.) * .001 * uExag * k, vP.y, 1.);
}`;

const FS_RELIEVE = `#version 300 es
precision highp float;
in float vH; in float vS; in vec2 vP; in vec2 vQ;
uniform float uA, uPaso, uT, uSube; uniform vec4 uHueco; uniform float uHuecoA; uniform vec2 uMira; uniform float uLejos;
out vec4 color;
float raya(float h, float paso, float g){
  float f = h / paso; float w = fwidth(f);
  return (1. - smoothstep(w * g, w * (g + 1.), abs(fract(f - .5) - .5))) * (1. - smoothstep(.22, .6, w));
}
void main(){
  if (vH < 0.) discard;
  vec2 borde = smoothstep(vec2(0.), vec2(.14), vQ) * smoothstep(vec2(0.), vec2(.14), 1. - vQ);
  float a = uA * borde.x * borde.y;
  if (uHuecoA > 0.) {
    vec2 q = (vP - uHueco.xy) / (uHueco.zw - uHueco.xy);
    vec2 d = smoothstep(vec2(0.), vec2(.14), q) * smoothstep(vec2(0.), vec2(.14), 1. - q);
    a *= 1. - uHuecoA * d.x * d.y;
  }
  a *= 1. - smoothstep(uLejos * .55, uLejos * 1.25, distance(vP, uMira));
  a *= clamp(uSube * 2.6 - length(vP) / 60., 0., 1.);
  float luz = pow(vS, 1.7);
  vec3 c = mix(vec3(.030, .034, .037), vec3(.34, .318, .285), luz);
  float fina = raya(vH, uPaso, .15);
  float maestra = raya(vH, uPaso * 5., .5);
  c += vec3(.93, .87, .76) * (fina * .13 + maestra * .26) * (.35 + luz);
  float costa = 1. - smoothstep(0., fwidth(vH) * 1.5 + .01, vH);
  c += vec3(.95, .90, .80) * costa * .5;
  color = vec4(c * a, a);
}`;

const VS_CINTA = `#version 300 es
precision highp float;
layout(location=0) in vec3 aA;
layout(location=1) in vec3 aB;
layout(location=2) in vec2 aD;
layout(location=3) in vec4 aC;
uniform mat4 uVP; uniform vec2 uPant; uniform float uExag, uAncho, uSuelo, uHalo;
out float vL; out float vD; out vec4 vC; out vec2 vR;
vec4 sitio(vec3 p){ return uVP * vec4(p.x, max(p.y, 0.) * .001 * uExag + uSuelo, p.z, 1.); }
void main(){
  float e = float(gl_VertexID / 2), l = float(gl_VertexID % 2) * 2. - 1.;
  vec4 a = sitio(aA), b = sitio(aB);
  vL = l; vD = mix(aD.x, aD.y, e); vC = aC; vR = vec2(l, e * 2. - 1.);
  if (a.w < .01 || b.w < .01) { gl_Position = vec4(2., 2., 2., 1.); return; }
  // el halo son discos de luz seguidos: así no hace dientes en las curvas
  if (uHalo > .5) { vD = aD.x; a.xy += vR * uAncho / uPant * a.w; gl_Position = a; return; }
  vec2 d = b.xy / b.w * uPant - a.xy / a.w * uPant;
  float m = length(d);
  d = m > .0001 ? d / m : vec2(1., 0.);
  vec4 p = e < .5 ? a : b;
  p.xy += (vec2(-d.y, d.x) * l + d * (e * 2. - 1.) * .6) * uAncho / uPant * p.w;
  gl_Position = p;
}`;

const FS_RUTA = `#version 300 es
precision highp float;
in float vL; in float vD; in vec4 vC; in vec2 vR;
uniform float uA, uCamino, uT, uHalo;
out vec4 color;
void main(){
  float v = dot(vR, vR);
  float forma = mix(1. - smoothstep(.45, 1., abs(vL)), max(exp(-v * 5.) * .42 + exp(-v * 13.) * .5 - .004, 0.), uHalo);
  float hecho = 1. - smoothstep(uCamino, uCamino + .004, vD);
  float cabeza = exp(-pow(max(uCamino - vD, 0.) * 26., 1.)) * hecho;
  float paseo = pow(fract(vD - uT * .09), 14.);
  vec3 oro = vec3(1., .80, .52), hueso = vec3(1., .96, .89);
  vec3 c = mix(oro, hueso, uHalo < .5 ? .6 : 0.);
  float f = mix(.20 + paseo * .65, 1., hecho) + cabeza * .9;
  f *= mix(1., .8, uHalo);
  f *= mix(1., smoothstep(0., .012, vD) * smoothstep(0., .012, 1. - vD), uHalo);
  color = vec4(c * f * forma * uA, 0.);
}`;

const FS_REDES = `#version 300 es
precision highp float;
in float vL; in float vD; in vec4 vC;
uniform float uA, uRedes, uT, uTramo;
out vec4 color;
void main(){
  float vis = clamp(uRedes - vC.a * 255., 0., 1.);
  if (vis <= 0.) discard;
  float forma = exp(-vL * vL * 3.2) - .04;
  float viaje = pow(fract(vD / uTramo - uT * .22), 9.);
  float estreno = 1. + 2.2 * (1. - vis);
  vec3 c = mix(vC.rgb, vec3(1.), viaje * .55);
  color = vec4(c * forma * (.50 + viaje * 1.5) * vis * estreno * uA, 0.);
}`;

const VS_LUCES = `#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec2 aXZ;
layout(location=1) in float aP;
uniform mat4 uVP; uniform vec2 uPant; uniform highp sampler2D uFormas; uniform int uFilas, uUltima;
uniform float uOnda, uAlto, uVuelo, uFigura, uTam, uGrosor, uT, uVuelta; uniform vec2 uCentro;
uniform vec3 uTonos[5];
out vec3 vColor; out float vE; out float vFuerza; out float vL;
float azar(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
vec4 figura(int k){ return texelFetch(uFormas, ivec2(gl_InstanceID % 256, gl_InstanceID / 256 + clamp(k, 0, uUltima) * uFilas), 0); }
vec3 rampa(float p){
  vec3 a = vec3(1., .80, .50), b = vec3(1., .47, .10), c = vec3(1., .13, .16);
  return p < .5 ? mix(a, b, p * 2.) : mix(b, c, p * 2. - 1.);
}
void main(){
  float e = float(gl_VertexID / 2), l = float(gl_VertexID % 2) * 2. - 1.;
  float r = azar(float(gl_InstanceID)), r2 = azar(float(gl_InstanceID) + 7.7);
  // en el mapa: una barra tan alta como el precio, que se levanta cuando pasa la onda
  float d = length(aXZ);
  float s = clamp((uOnda - d) / 160., 0., 1.);
  float rebote = s * s * (3. - 2. * s) * (1. + .5 * sin(s * 3.1416));
  float h = (.05 + .95 * pow(aP, 1.25)) * uAlto * rebote;
  vec4 pa = uVP * vec4(aXZ.x, 0., aXZ.y, 1.), pb = uVP * vec4(aXZ.x, h, aXZ.y, 1.);
  bool fuera = pa.w < .01 || pb.w < .01;
  vec2 na = pa.xy / max(pa.w, .01), nb = pb.xy / max(pb.w, .01);
  vec2 mapa = mix(na, nb, e);
  // en figura: un punto de un cuerpo que gira
  float ff = clamp(uFigura, 0., float(uUltima));
  float k = floor(ff), t = ff - k;
  t = clamp(t * 1.7 - r * .7, 0., 1.); t = t * t * (3. - 2. * t);
  vec4 A = figura(int(k)), B = figura(int(k) + 1);
  vec3 q = mix(A.xyz, B.xyz, t);
  float remolino = sin(t * 3.1416);
  q += (vec3(azar(r + 1.), azar(r + 2.), azar(r + 3.)) - .5) * remolino * 1.5;
  float cy = cos(uVuelta), sy = sin(uVuelta), cx = cos(.16), sx = sin(.16);
  q = vec3(q.x * cy + q.z * sy, q.y, -q.x * sy + q.z * cy);
  q = vec3(q.x, q.y * cx - q.z * sx, q.y * sx + q.z * cx);
  q.y += sin(uT * .9 + r * 6.28) * .004;
  float pers = 1. / (1. - q.z * .26);
  float lado = min(uPant.x, uPant.y);
  vec2 pf = uCentro + q.xy * pers * uTam * lado / uPant;
  float gr = mix(1.0, 1.9, r2) * (.75 + .5 * clamp(q.z + .5, 0., 1.));
  pf.y += (e * 2. - 1.) * uGrosor * gr / uPant.y;
  // el vuelo de un sitio a otro, cada luz a su tiempo y haciendo un arco
  float v = clamp(uVuelo * 1.8 - r * .8, 0., 1.); v = v * v * (3. - 2. * v);
  vec2 arco = vec2(r - .5, r2 - .35) * sin(v * 3.1416) * .9;
  vec2 p = mix(mapa, pf, v) + arco;
  p.x += l * uGrosor * mix(1., gr, v) / uPant.x;
  gl_Position = fuera && v < .5 ? vec4(2., 2., 2., 1.) : vec4(p, 0., 1.);
  vec3 cf = mix(uTonos[int(A.w)], uTonos[int(B.w)], t);
  vColor = mix(rampa(aP), cf, v);
  vE = mix(e, 1., v); vL = l;
  float luz = .55 + .45 * clamp(q.z * 1.6 + .6, 0., 1.);
  vFuerza = mix(min(s * 4., 1.) * (1. + 2. * (1. - s)), luz * (1. + .5 * sin(uT * 2. + r * 40.) * r2), v);
}`;

const FS_LUCES = `#version 300 es
precision highp float;
in vec3 vColor; in float vE; in float vFuerza; in float vL;
uniform float uA;
out vec4 color;
void main(){
  float f = mix(.05, 1., pow(vE, 2.4));
  color = vec4(vColor * f * vFuerza * uA, 0.);
}`;

const TONOS = [0.25, 0.78, 0.58, 1, 0.48, 0.1, 0.93, 0.34, 0.5, 0.92, 0.9, 0.86, 1, 0.78, 0.46];

// Los colores oficiales de algunas redes son casi negros: se aclaran lo justo para que alumbren
const aclarar = (hex: string): [number, number, number] => {
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const tope = Math.max(...rgb, 0.05);
  const [r, g, b] = rgb.map((v) => Math.min(1, (v / tope) * 0.86 + 0.12));
  return [r, g, b];
};

const multiplicar = (a: Float32Array, b: Float32Array) => {
  const m = new Float32Array(16);
  for (let c = 0; c < 4; c += 1) {
    for (let f = 0; f < 4; f += 1) {
      m[c * 4 + f] = a[f] * b[c * 4] + a[4 + f] * b[c * 4 + 1] + a[8 + f] * b[c * 4 + 2] + a[12 + f] * b[c * 4 + 3];
    }
  }
  return m;
};

export class Mundo {
  readonly paradas: Cabecera["paradas"];
  readonly ruta: Float32Array;
  private gl: WebGL2RenderingContext;
  private programas: Record<string, { p: WebGLProgram; u: (nombre: string) => WebGLUniformLocation | null }> = {};
  private relieves: { vao: WebGLVertexArrayObject; n: number; info: Relieve; W: number; H: number; alturas: Int32Array }[] = [];
  private cintas: Record<string, { vao: WebGLVertexArrayObject; n: number }> = {};
  private luces!: { vao: WebGLVertexArrayObject; n: number; filas: number };
  private distancias = new Float32Array(0);
  private vp = new Float32Array(16);
  private ancho = 1;
  private alto = 1;
  kmPorPixel = 1;

  static async crear(lienzo: HTMLCanvasElement, ruta: string, ligero: boolean) {
    const gl = lienzo.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance" });
    if (!gl) {
      return null;
    }
    const { cabecera, leer } = await descargar(ruta);
    return new Mundo(gl, cabecera, leer, ligero);
  }

  private constructor(gl: WebGL2RenderingContext, cabecera: Cabecera, leer: (trozo: Trozo) => ArrayLike<number>, ligero: boolean) {
    this.gl = gl;
    this.paradas = cabecera.paradas;
    this.ruta = Float32Array.from(leer(cabecera.ruta));
    this.programa("relieve", VS_RELIEVE, FS_RELIEVE);
    this.programa("ruta", VS_CINTA, FS_RUTA);
    this.programa("redes", VS_CINTA, FS_REDES);
    this.programa("luces", VS_LUCES, FS_LUCES);
    this.montarRelieve(cabecera.bizkaia, leer(cabecera.bizkaia), ligero ? 2 : 1);
    this.montarRelieve(cabecera.euskalHerria, leer(cabecera.euskalHerria), ligero ? 2 : 1);
    this.montarRuta();
    this.montarRedes(cabecera, leer);
    this.montarLuces(cabecera, leer);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
  }

  private programa(nombre: string, vs: string, fs: string) {
    const gl = this.gl;
    const p = gl.createProgram() as WebGLProgram;
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([tipo, codigo]) => {
      const s = gl.createShader(tipo as number) as WebGLShader;
      gl.shaderSource(s, codigo as string);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        throw new Error(`${nombre}: ${gl.getShaderInfoLog(s)}`);
      }
      gl.attachShader(p, s);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      throw new Error(`${nombre}: ${gl.getProgramInfoLog(p)}`);
    }
    const sitios: Record<string, WebGLUniformLocation | null> = {};
    this.programas[nombre] = {
      p,
      u: (uniforme) => {
        if (!(uniforme in sitios)) {
          sitios[uniforme] = gl.getUniformLocation(p, uniforme);
        }
        return sitios[uniforme];
      },
    };
  }

  private atributo(sitio: number, datos: ArrayBufferView, tam: number, tipo: number, normal: boolean, paso = 0, desde = 0, divisor = 0, nuevo = true) {
    const gl = this.gl;
    if (nuevo) {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, datos, gl.STATIC_DRAW);
    }
    gl.enableVertexAttribArray(sitio);
    gl.vertexAttribPointer(sitio, tam, tipo, normal, paso, desde);
    gl.vertexAttribDivisor(sitio, divisor);
  }

  private montarRelieve(info: Relieve, dif: ArrayLike<number>, salto: number) {
    const gl = this.gl;
    const alturas = new Int32Array(info.ancho * info.alto);
    for (let j = 0; j < info.alto; j += 1) {
      let h = 0;
      for (let i = 0; i < info.ancho; i += 1) {
        h += dif[j * info.ancho + i];
        alturas[j * info.ancho + i] = h;
      }
    }
    const W = Math.floor((info.ancho - 1) / salto) + 1;
    const H = Math.floor((info.alto - 1) / salto) + 1;
    const hs = new Int16Array(W * H);
    const luz = new Uint8Array(W * H);
    const celda = ((info.x1 - info.x0) / (info.ancho - 1)) * 1000 * salto;
    for (let j = 0; j < H; j += 1) {
      for (let i = 0; i < W; i += 1) {
        const en = (a: number, b: number) => Math.max(alturas[Math.min(Math.max(b, 0), H - 1) * salto * info.ancho + Math.min(Math.max(a, 0), W - 1) * salto], 0);
        hs[j * W + i] = alturas[j * salto * info.ancho + i * salto];
        const gx = ((en(i + 1, j) - en(i - 1, j)) / (2 * celda)) * 2.6;
        const gz = ((en(i, j + 1) - en(i, j - 1)) / (2 * celda)) * 2.6;
        // luz del noroeste, como en los mapas de montaña
        const n = Math.hypot(gx, gz, 1);
        luz[j * W + i] = Math.max(0, Math.min(255, ((gx * 0.55 + gz * 0.5 + 0.62) / n) * 255));
      }
    }
    const indices = new Uint32Array((W - 1) * (H - 1) * 6);
    let k = 0;
    for (let j = 0; j < H - 1; j += 1) {
      for (let i = 0; i < W - 1; i += 1) {
        const a = j * W + i;
        // el mar no se dibuja
        if (hs[a] < 0 && hs[a + 1] < 0 && hs[a + W] < 0 && hs[a + W + 1] < 0) {
          continue;
        }
        indices[k] = a; indices[k + 1] = a + W; indices[k + 2] = a + 1;
        indices[k + 3] = a + 1; indices[k + 4] = a + W; indices[k + 5] = a + W + 1;
        k += 6;
      }
    }
    const vao = gl.createVertexArray() as WebGLVertexArrayObject;
    gl.bindVertexArray(vao);
    this.atributo(0, hs, 1, gl.SHORT, false);
    this.atributo(1, luz, 1, gl.UNSIGNED_BYTE, true);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices.subarray(0, k), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    this.relieves.push({ vao, n: k, info, W, H, alturas });
  }

  altura(x: number, z: number) {
    const r = this.relieves.find(({ info }) => x > info.x0 && x < info.x1 && z > info.z0 && z < info.z1);
    if (!r) {
      return 0;
    }
    const u = ((x - r.info.x0) / (r.info.x1 - r.info.x0)) * (r.info.ancho - 1);
    const v = ((z - r.info.z0) / (r.info.z1 - r.info.z0)) * (r.info.alto - 1);
    const i = Math.floor(u);
    const j = Math.floor(v);
    const en = (a: number, b: number) => r.alturas[Math.min(b, r.info.alto - 1) * r.info.ancho + Math.min(a, r.info.ancho - 1)];
    const fu = u - i;
    const fv = v - j;
    return Math.max(0, (en(i, j) * (1 - fu) + en(i + 1, j) * fu) * (1 - fv) + (en(i, j + 1) * (1 - fu) + en(i + 1, j + 1) * fu) * fv);
  }

  private montarCinta(nombre: string, tramos: number[]) {
    const gl = this.gl;
    const datos = new Float32Array(tramos);
    const paso = 12 * 4;
    const vao = gl.createVertexArray() as WebGLVertexArrayObject;
    gl.bindVertexArray(vao);
    this.atributo(0, datos, 3, gl.FLOAT, false, paso, 0, 1);
    this.atributo(1, datos, 3, gl.FLOAT, false, paso, 12, 1, false);
    this.atributo(2, datos, 2, gl.FLOAT, false, paso, 24, 1, false);
    this.atributo(3, datos, 4, gl.FLOAT, false, paso, 32, 1, false);
    gl.bindVertexArray(null);
    this.cintas[nombre] = { vao, n: datos.length / 12 };
  }

  // Punto del recorrido según lo andado (0 a 1)
  enRuta(t: number): [number, number] {
    const { puntos, acumulado } = this.medida();
    const objetivo = Math.min(Math.max(t, 0), 1) * acumulado[acumulado.length - 1];
    let i = acumulado.findIndex((d) => d >= objetivo);
    i = Math.max(i, 1);
    const f = (objetivo - acumulado[i - 1]) / (acumulado[i] - acumulado[i - 1] || 1);
    return [puntos[i - 1][0] + (puntos[i][0] - puntos[i - 1][0]) * f, puntos[i - 1][1] + (puntos[i][1] - puntos[i - 1][1]) * f];
  }

  private medido: { puntos: [number, number][]; acumulado: number[] } | null = null;

  private medida() {
    if (!this.medido) {
      const puntos: [number, number][] = [];
      for (let i = 0; i < this.ruta.length; i += 2) {
        puntos.push([this.ruta[i], this.ruta[i + 1]]);
      }
      const acumulado = [0];
      for (let i = 1; i < puntos.length; i += 1) {
        acumulado.push(acumulado[i - 1] + Math.hypot(puntos[i][0] - puntos[i - 1][0], puntos[i][1] - puntos[i - 1][1]));
      }
      this.medido = { puntos, acumulado };
    }
    return this.medido;
  }

  private montarRuta() {
    // el halo va por un recorrido suavizado: si siguiera cada curva saldría a dientes
    const montar = (nombre: string, N: number, radio: number) => {
      const en = (i: number) => {
        let x = 0;
        let z = 0;
        let h = 0;
        for (let k = -radio; k <= radio; k += 1) {
          const p = this.enRuta((i + k) / N);
          x += p[0];
          z += p[1];
          h += this.altura(...p);
        }
        const m = radio * 2 + 1;
        return [x / m, h / m, z / m];
      };
      const tramos: number[] = [];
      let antes = en(0);
      for (let i = 1; i <= N; i += 1) {
        const p = en(i);
        tramos.push(...antes, ...p, (i - 1) / N, i / N, 1, 1, 1, 1);
        antes = p;
      }
      this.montarCinta(nombre, tramos);
    };
    montar("ruta", 620, 0);
    montar("halo", 1400, 7);
  }

  private montarRedes(cabecera: Cabecera, leer: (trozo: Trozo) => ArrayLike<number>) {
    const largos = leer(cabecera.redesLargo);
    const red = leer(cabecera.redesRed);
    const dif = leer(cabecera.redesXZ);
    const unidad = Number(cabecera.redesXZ.unidad);
    const colores = cabecera.redes.map((r) => aclarar(r.color));
    const tramos: number[] = [];
    let k = 0;
    for (let s = 0; s < largos.length; s += 1) {
      let x = 0;
      let z = 0;
      let d = (s * 7.31) % 60;
      let antes: [number, number, number] | null = null;
      const c = colores[red[s]];
      for (let i = 0; i < largos[s]; i += 1) {
        x += dif[k] * unidad;
        z += dif[k + 1] * unidad;
        k += 2;
        const p: [number, number, number] = [x, this.altura(x, z), z];
        if (antes) {
          const paso = Math.hypot(p[0] - antes[0], p[2] - antes[2]);
          tramos.push(...antes, ...p, d, d + paso, ...c, red[s] / 255);
          d += paso;
        }
        antes = p;
      }
    }
    this.montarCinta("redes", tramos);
  }

  private montarLuces(cabecera: Cabecera, leer: (trozo: Trozo) => ArrayLike<number>) {
    const gl = this.gl;
    const crudo = leer(cabecera.gasXZ);
    const unidad = Number(cabecera.gasXZ.unidad);
    const n = crudo.length / 2;
    const xz = Float32Array.from(crudo, (v) => v * unidad);
    this.distancias = new Float32Array(n).map((_, i) => Math.hypot(xz[i * 2], xz[i * 2 + 1])).sort();
    const vao = gl.createVertexArray() as WebGLVertexArrayObject;
    gl.bindVertexArray(vao);
    this.atributo(0, xz, 2, gl.FLOAT, false, 0, 0, 1);
    this.atributo(1, Uint8Array.from(leer(cabecera.gasPrecio)), 1, gl.UNSIGNED_BYTE, true, 0, 0, 1);
    gl.bindVertexArray(null);
    const filas = Math.ceil(n / 256);
    const formas = new Float32Array(256 * filas * FIGURAS.length * 4);
    FIGURAS.forEach((figura, i) => formas.set(figura(n), i * 256 * filas * 4));
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 256, filas * FIGURAS.length, 0, gl.RGBA, gl.FLOAT, formas);
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((p) => gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST));
    this.luces = { vao, n, filas };
  }

  encendidas(onda: number) {
    let a = 0;
    let b = this.distancias.length;
    while (a < b) {
      const m = (a + b) >> 1;
      if (this.distancias[m] < onda) {
        a = m + 1;
      } else {
        b = m;
      }
    }
    return a;
  }

  medir(ancho: number, alto: number) {
    this.ancho = ancho;
    this.alto = alto;
    this.gl.viewport(0, 0, ancho, alto);
  }

  private camara(e: Estado) {
    const aspecto = this.ancho / this.alto;
    // en vertical hay que alejarse para que quepa lo mismo a lo ancho
    let dist = e.dist;
    if (aspecto < 1.15) {
      dist *= Math.min(1.15 / aspecto, 2);
    }
    const g = (e.giro * Math.PI) / 180;
    const a = (e.alza * Math.PI) / 180;
    const atras = [Math.sin(g) * Math.cos(a), Math.sin(a), Math.cos(g) * Math.cos(a)];
    const ojo = [e.x + atras[0] * dist, atras[1] * dist, e.z + atras[2] * dist];
    const der = [Math.cos(g), 0, -Math.sin(g)];
    const arr = [atras[1] * der[2] - atras[2] * der[1], atras[2] * der[0] - atras[0] * der[2], atras[0] * der[1] - atras[1] * der[0]];
    const punto = (v: number[]) => -(v[0] * ojo[0] + v[1] * ojo[1] + v[2] * ojo[2]);
    const vista = new Float32Array([der[0], arr[0], atras[0], 0, der[1], arr[1], atras[1], 0, der[2], arr[2], atras[2], 0, punto(der), punto(arr), punto(atras), 1]);
    const f = 1 / Math.tan(VISTA / 2);
    const cerca = dist * 0.03;
    const lejos = dist * 12;
    const pers = new Float32Array([f / aspecto, 0, 0, 0, 0, f, 0, 0, -e.ox, -e.oy, (lejos + cerca) / (cerca - lejos), -1, 0, 0, (2 * lejos * cerca) / (cerca - lejos), 0]);
    this.vp = multiplicar(pers, vista);
    this.kmPorPixel = (2 * dist * Math.tan(VISTA / 2)) / this.alto;
    return dist;
  }

  // De km a píxeles CSS, para colocar las etiquetas encima del mapa
  proyectar(x: number, z: number, ancho: number, alto: number): [number, number, boolean] {
    const y = this.altura(x, z) * 0.001 * EXAGERA + 0.05;
    const m = this.vp;
    const w = m[3] * x + m[7] * y + m[11] * z + m[15];
    const u = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
    const v = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
    return [(u * 0.5 + 0.5) * ancho, (0.5 - v * 0.5) * alto, w > 0];
  }

  pintar(e: Estado, t: number, sube: number, densidad: number) {
    const gl = this.gl;
    const dist = this.camara(e);
    gl.clearColor(0.0275, 0.0314, 0.0353, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const usar = (nombre: string) => {
      const { p, u } = this.programas[nombre];
      gl.useProgram(p);
      gl.uniformMatrix4fv(u("uVP"), false, this.vp);
      gl.uniform2f(u("uPant"), this.ancho / 2, this.alto / 2);
      gl.uniform1f(u("uT"), t);
      gl.uniform1f(u("uExag"), EXAGERA);
      return u;
    };
    if (e.bizkaia > 0.01 || e.euskal > 0.01) {
      const u = usar("relieve");
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const [biz, eus] = this.relieves;
      gl.uniform1f(u("uSube"), sube);
      gl.uniform2f(u("uMira"), e.x, e.z);
      [{ r: eus, a: e.euskal, paso: 200 }, { r: biz, a: e.bizkaia, paso: dist < 30 ? 50 : 100 }].forEach(({ r, a, paso }) => {
        if (a <= 0.01) {
          return;
        }
        gl.uniform2i(u("uN"), r.W, r.H);
        gl.uniform4f(u("uCaja"), r.info.x0, r.info.z0, r.info.x1, r.info.z1);
        gl.uniform4f(u("uHueco"), biz.info.x0, biz.info.z0, biz.info.x1, biz.info.z1);
        gl.uniform1f(u("uHuecoA"), r === eus ? e.bizkaia : 0);
        gl.uniform1f(u("uA"), a);
        gl.uniform1f(u("uPaso"), paso);
        gl.uniform1f(u("uLejos"), dist * 1.15);
        gl.bindVertexArray(r.vao);
        gl.drawElements(gl.TRIANGLES, r.n, gl.UNSIGNED_INT, 0);
      });
      gl.disable(gl.DEPTH_TEST);
    }
    gl.depthMask(false);
    gl.blendFunc(gl.ONE, gl.ONE);
    if (e.lineas > 0.01 && e.redes > 0) {
      const u = usar("redes");
      gl.uniform1f(u("uHalo"), 0);
      gl.uniform1f(u("uSuelo"), 0.02);
      gl.uniform1f(u("uRedes"), e.redes);
      gl.uniform1f(u("uTramo"), Math.max(dist * 0.13, 3));
      gl.bindVertexArray(this.cintas.redes.vao);
      gl.blendEquation(gl.MAX);
      [[6, 0.2], [1.5, 1]].forEach(([ancho, a]) => {
        gl.uniform1f(u("uAncho"), ancho * densidad);
        gl.uniform1f(u("uA"), e.lineas * a);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.cintas.redes.n);
      });
      gl.blendEquation(gl.FUNC_ADD);
    }
    if (e.ruta > 0.01) {
      const u = usar("ruta");
      gl.uniform1f(u("uSuelo"), 0.03);
      gl.uniform1f(u("uCamino"), e.camino);
      gl.uniform1f(u("uA"), e.ruta * Math.min(Math.max(sube * 2 - 0.9, 0), 1));
      gl.blendEquation(gl.MAX); // los tramos se solapan: con el máximo no se queman los cruces
      [[34, 1], [2, 0]].forEach(([ancho, halo]) => {
        const cinta = halo ? this.cintas.halo : this.cintas.ruta;
        gl.bindVertexArray(cinta.vao);
        gl.uniform1f(u("uAncho"), ancho * densidad);
        gl.uniform1f(u("uHalo"), halo);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, cinta.n);
      });
      gl.blendEquation(gl.FUNC_ADD);
    }
    if (e.luces > 0.01) {
      const u = usar("luces");
      gl.uniform1i(u("uFormas"), 0);
      gl.uniform1i(u("uFilas"), this.luces.filas);
      gl.uniform1i(u("uUltima"), FIGURAS.length - 1);
      gl.uniform1f(u("uOnda"), e.onda);
      gl.uniform1f(u("uAlto"), e.alto);
      gl.uniform1f(u("uVuelo"), e.vuelo);
      gl.uniform1f(u("uFigura"), e.figura);
      gl.uniform1f(u("uTam"), e.tam);
      gl.uniform1f(u("uVuelta"), e.vuelta);
      gl.uniform2f(u("uCentro"), e.fx, e.fy);
      gl.uniform1f(u("uGrosor"), 0.62 * densidad);
      gl.uniform3fv(u("uTonos"), TONOS);
      gl.uniform1f(u("uA"), e.luces * 0.85);
      gl.bindVertexArray(this.luces.vao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.luces.n);
    }
    gl.bindVertexArray(null);
  }

  soltar() {
    this.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
