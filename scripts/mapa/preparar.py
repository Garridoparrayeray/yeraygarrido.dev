"""Prepara public/mapa/mapa.dat, el mapa real de la portada.

Uso: python3 scripts/mapa/preparar.py <carpeta con los datos descargados>
Fuentes: relieve de Terrain Tiles (AWS Open Data), trazados del planificador de Bide+ y
precios de gasolineras de Gasolinera+. Coordenadas en km con origen en Elantxobe: x al este, z al sur.
"""
import glob, gzip, json, math, os, struct, sys
import numpy as np
from PIL import Image

D = sys.argv[1]
RAIZ = os.path.join(os.path.dirname(__file__), "..", "..")
LON0, LAT0 = -2.6386, 43.4040
KX, KZ = 111.32 * math.cos(math.radians(LAT0)), 110.57
aXZ = lambda lon, lat: ((lon - LON0) * KX, (LAT0 - lat) * KZ)
bloques, meta = [], {}


def guardar(nombre, datos, tipo, **mas):
    datos = np.asarray(datos, dtype=tipo)
    relleno = (-sum(len(b) for b in bloques)) % 4
    if relleno:
        bloques.append(b"\0" * relleno)
    meta[nombre] = {"tipo": tipo, "desde": sum(len(b) for b in bloques), "n": int(datos.size), **mas}
    bloques.append(datos.tobytes())


def relieve(z, oeste, sur, este, norte, ancho):
    n = 2**z
    fx = lambda lon: (lon + 180) / 360 * n * 256
    fy = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n * 256
    x0, x1 = aXZ(oeste, norte)[0], aXZ(este, sur)[0]
    z0, z1 = aXZ(oeste, norte)[1], aXZ(este, sur)[1]
    alto = round(ancho * (z1 - z0) / (x1 - x0))
    tx0, ty0 = int(fx(oeste) // 256), int(fy(norte) // 256)
    tx1, ty1 = int(fx(este) // 256), int(fy(sur) // 256)
    mosaico = np.zeros(((ty1 - ty0 + 1) * 256, (tx1 - tx0 + 1) * 256), np.float32)
    for tx in range(tx0, tx1 + 1):
        for ty in range(ty0, ty1 + 1):
            p = np.asarray(Image.open(f"{D}/alt/{z}_{tx}_{ty}.png").convert("RGB"), np.float32)
            mosaico[(ty - ty0) * 256:(ty - ty0 + 1) * 256, (tx - tx0) * 256:(tx - tx0 + 1) * 256] = p[..., 0] * 256 + p[..., 1] + p[..., 2] / 256 - 32768
    tierra = (mosaico > .5).astype(np.float32)
    lons = np.linspace(oeste, este, ancho)
    lats = np.linspace(norte, sur, alto)
    px = np.array([fx(v) for v in lons]) - tx0 * 256 - .5
    py = np.array([fy(v) for v in lats]) - ty0 * 256 - .5
    # media de una ventana del tamaño de la celda, para que no haya dientes
    k = max(1, round((px[1] - px[0]) * .9))
    if k > 1:
        nucleo = np.ones(k) / k
        mosaico = np.apply_along_axis(lambda f: np.convolve(f, nucleo, "same"), 0, mosaico)
        mosaico = np.apply_along_axis(lambda f: np.convolve(f, nucleo, "same"), 1, mosaico)
    for eje in (0, 1):
        tierra = np.apply_along_axis(lambda f: np.convolve(f, np.ones(k + 2) / (k + 2), "same"), eje, tierra)
    ix, iy = np.clip(px.astype(int), 0, mosaico.shape[1] - 2), np.clip(py.astype(int), 0, mosaico.shape[0] - 2)
    ax, ay = (px - ix)[None, :], (py - iy)[:, None]
    def muestra(m):
        a, b = m[np.ix_(iy, ix)], m[np.ix_(iy, ix + 1)]
        c, d = m[np.ix_(iy + 1, ix)], m[np.ix_(iy + 1, ix + 1)]
        return (a * (1 - ax) + b * ax) * (1 - ay) + (c * (1 - ax) + d * ax) * ay
    # el mar va en negativo y crece con la distancia a tierra: así la costa pasa por el cero sin escalones
    h, t = muestra(mosaico), muestra(tierra)
    h = np.round(np.where(t > .5, np.maximum(h, 1 + (t - .5) * 24), (t - .5) * 50 - 1)).astype(np.int16)
    return h, dict(ancho=ancho, alto=alto, x0=round(x0, 3), x1=round(x1, 3), z0=round(z0, 3), z1=round(z1, 3))


for nombre, z, caja, ancho in (("bizkaia", 11, (-3.30, 43.06, -2.36, 43.50), 560), ("euskalHerria", 8, (-3.80, 41.85, -0.72, 43.90), 380)):
    h, info = relieve(z, *caja, ancho)
    dif = h.copy()
    dif[:, 1:] = h[:, 1:] - h[:, :-1]
    guardar(nombre, dif, "int16", **info)
    print(nombre, h.shape, h.min(), h.max())
    meta.setdefault("_h", {})[nombre] = (h, info)

h, info = meta.pop("_h")["bizkaia"]

# Recorrido: los puntos de rutaIdeas.ts están normalizados; se colocan en el mapa por sus paradas
s = open(f"{RAIZ}/src/prototipo/rutaIdeas.ts").read()
ruta = json.loads(s[s.index("{"):s.rindex("}") + 1])
CONOCIDAS = {"urduliz": (-2.9593, 43.3776), "romo": (-3.0060, 43.3268), "bilbao": (-2.9350, 43.2630), "zornotza": (-2.7340, 43.2190), "elantxobe": (-2.6386, 43.4040)}
A = np.array([[ruta["paradas"][k]["x"], 1] for k in CONOCIDAS])
B = np.array([[ruta["paradas"][k]["y"], 1] for k in CONOCIDAS])
mx = np.linalg.lstsq(A, np.array([aXZ(*v)[0] for v in CONOCIDAS.values()]), rcond=None)
mz = np.linalg.lstsq(B, np.array([aXZ(*v)[1] for v in CONOCIDAS.values()]), rcond=None)
print("escala x/z (km por unidad):", mx[0], mz[0], "error", mx[1], mz[1])
pts = np.array(ruta["puntos"])
rx, rz = pts[:, 0] * mx[0][0] + mx[0][1], pts[:, 1] * mz[0][0] + mz[0][1]
guardar("ruta", np.stack([rx, rz], 1).round(4).ravel(), "float32")
meta["paradas"] = {k: {"x": round(float(v["x"] * mx[0][0] + mx[0][1]), 3), "z": round(float(v["y"] * mz[0][0] + mz[0][1]), 3), "t": v["t"]} for k, v in ruta["paradas"].items()}

# Redes: trazados de Bide+, sin repetir las calles por las que pasan varias líneas de la misma red
man = json.load(open(f"{D}/b/d-manifest.json"))
ind = json.load(open(f"{D}/sh.json"))["networks"]
UNIDAD = .025
orden = [n for n in man["networks"] if n["slug"] in ind]


def simplificar(p, tol):
    if len(p) < 3:
        return p
    vale = np.zeros(len(p), bool)
    vale[[0, -1]] = True
    pila = [(0, len(p) - 1)]
    while pila:
        a, b = pila.pop()
        if b - a < 2:
            continue
        v = p[b] - p[a]
        w = p[a + 1:b] - p[a]
        largo = math.hypot(*v)
        d = np.abs(v[0] * w[:, 1] - v[1] * w[:, 0]) / largo if largo > 1e-9 else np.hypot(w[:, 0], w[:, 1])
        i = int(d.argmax())
        if d[i] > tol:
            vale[a + 1 + i] = True
            pila += [(a, a + 1 + i), (a + 1 + i, b)]
    return p[vale]


tiras, de_red, km = [], [], []
for i, red in enumerate(orden):
    b = gzip.open(f"{D}/sh/{ind[red['slug']]['file']}").read()
    _, _, formas, puntos, *_ = struct.unpack("<8I", b[:32])
    at = 32
    primero = np.frombuffer(b, "<u4", formas + 1, at); at += 4 * (formas + 1)
    lat0 = np.frombuffer(b, "<i4", formas, at); at += 4 * formas
    lon0 = np.frombuffer(b, "<i4", formas, at); at += 4 * formas
    dl = np.frombuffer(b, "<i2", puntos * 2, at).reshape(-1, 2).astype(np.int64)
    largo_medio = red["slug"] in ("renfe-ld", "sncf")
    paso, celda, tol = (1.2, 1.0, .25) if largo_medio else (.07, .09, .035)
    vistas, total = set(), 0
    for f in np.argsort(-np.diff(primero.astype(np.int64))):
        tramo = dl[primero[f]:primero[f + 1]].cumsum(0) + [lat0[f], lon0[f]]
        if len(tramo) < 2:
            continue
        x, z = aXZ(tramo[:, 1] / 1e6, tramo[:, 0] / 1e6)
        d = np.r_[0, np.hypot(np.diff(x), np.diff(z)).cumsum()]
        if d[-1] < .1:
            continue
        m = np.linspace(0, d[-1], max(2, int(d[-1] / paso)))
        p = np.stack([np.interp(m, d, x), np.interp(m, d, z)], 1)
        actual, ultimas = [], []
        for q in p:
            c = (round(q[0] / celda), round(q[1] / celda))
            if c in vistas and not (actual and c in ultimas):
                if len(actual) > 3:
                    tiras.append(simplificar(np.array(actual + [q]), tol)); de_red.append(i)
                actual = []
                ultimas = []
                continue
            vistas.add(c); ultimas = (ultimas + [c])[-6:]; actual.append(q)
        if len(actual) > 3:
            tiras.append(simplificar(np.array(actual), tol)); de_red.append(i)
    n = sum(len(t) for t, r in zip(tiras, de_red) if r == i)
    print(f"{red['slug']:16}{n:7} puntos")
q = [np.clip(np.round(t / UNIDAD), -32760, 32760).astype(np.int32) for t in tiras]
guardar("redesLargo", [len(t) for t in q], "uint16")
guardar("redesRed", de_red, "uint8")
guardar("redesXZ", np.concatenate([np.concatenate([t[:1], np.diff(t, axis=0)]) for t in q]).ravel(), "int16", unidad=UNIDAD)
meta["redes"] = [{"slug": n["slug"], "nombre": n["name"], "color": n["color"]} for n in orden]
print("redes:", len(orden), "tiras:", len(tiras), "puntos:", sum(map(len, q)))

# Gasolineras con precio de gasóleo A. Canarias va en recuadro, como en los mapas del tiempo
xs, zs, ps, fecha, cuenta, medias = [], [], [], None, {}, {}
barata = None
for pais, f in (("es", "est"), ("pt", "est-pt"), ("fr", "est-fr")):
    j = json.load(open(f"{D}/{f}.json")); fecha = j["snapshotDate"]
    for e in j["stations"]:
        p = e["precios"].get("gasoleo_a")
        if not p or not .9 < p < 2.6 or not e["lat"]:
            continue
        x, z = aXZ(e["lon"], e["lat"])
        if e["lat"] < 30.5 and e["lon"] < -12:
            x, z = x + 560, z - 620
        if not (-1100 < x < 1250 and -950 < z < 1150):
            continue
        xs.append(x); zs.append(z); ps.append(p); cuenta[pais] = cuenta.get(pais, 0) + 1
        medias.setdefault(pais, []).append(p)
        if pais == "es" and e["lat"] > 35.9 and (barata is None or p < barata[0]):
            barata = (p, e["municipio"], e["provincia"])
o = np.lexsort((np.round(np.array(zs) / 6), np.round(np.array(xs) / 6)))
xs, zs, ps = np.array(xs)[o], np.array(zs)[o], np.array(ps)[o]
lo, hi = np.percentile(ps, 1), np.percentile(ps, 99)
guardar("gasXZ", np.round(np.stack([xs, zs], 1) / .05).ravel(), "int16", unidad=.05)
guardar("gasPrecio", np.clip((ps - lo) / (hi - lo) * 255, 0, 255), "uint8", desde_eur=round(float(lo), 3), hasta_eur=round(float(hi), 3))
meta["gas"] = {"fecha": fecha, "n": len(ps), "cuenta": cuenta}
print("gasolineras:", len(ps), cuenta, fecha, "percentiles", lo, hi, "más barata:", barata)

with open(f"{RAIZ}/src/data/mapa.json", "w") as f:
    json.dump({"fecha": fecha, "gasolineras": len(ps), "medias": {k: round(sum(v) / len(v), 3) for k, v in medias.items()}}, f, indent=2)
    f.write("\n")
cab = json.dumps(meta, separators=(",", ":")).encode()
cab += b" " * (-(len(cab) + 4) % 4)
crudo = struct.pack("<I", len(cab)) + cab + b"".join(bloques)
os.makedirs(f"{RAIZ}/public/mapa", exist_ok=True)
with open(f"{RAIZ}/public/mapa/mapa.dat", "wb") as f:
    f.write(gzip.compress(crudo, 9, mtime=0))
print("crudo", len(crudo) // 1024, "KB; comprimido", os.path.getsize(f"{RAIZ}/public/mapa/mapa.dat") // 1024, "KB")
