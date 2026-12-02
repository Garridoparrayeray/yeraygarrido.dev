import base64
import os
import re
import sys

from PIL import Image
from playwright.sync_api import sync_playwright

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RECURSOS = os.path.join(RAIZ, "scripts", "og")
SALIDA_OG = os.path.join(RAIZ, "public", "og")
SALIDA_BANNERS = os.path.join(RECURSOS, "banners")


def dato(nombre, tipo):
    ruta = os.path.join(RECURSOS, nombre)
    return f"data:{tipo};base64," + base64.b64encode(open(ruta, "rb").read()).decode()


def svg_publico(nombre):
    return open(os.path.join(RAIZ, "public", "img", "logos", nombre), encoding="utf-8").read()


piezas = open(os.path.join(RAIZ, "src", "prototipo", "piezas.tsx"), encoding="utf-8").read()
LETRAS = re.search(r'export const LETRAS_YG = "([^"]+)"', piezas).group(1)
LOGO_YG = f'<svg viewBox="-87.8 -859.8 2196.3 969.7"><path fill="#FFFFFF" d="{LETRAS}" /><circle cx="1924.7" cy="-73.9" r="89.9" fill="#D5C6B1" /></svg>'
BRICOLAGE = dato("bricolage.woff2", "font/woff2")
INTER = dato("inter.woff2", "font/woff2")
ICONOS = {
    "bideplus": dato("bideplus.png", "image/png"),
    "gasolinera-plus": dato("gasolinera-plus.png", "image/png"),
    "gastro-plus": dato("gastro-plus.png", "image/png"),
    "gastro-plus-business": dato("gastro-plus-business.png", "image/png"),
    "ygarchive": dato("ygarchive.jpg", "image/jpeg"),
}
FAMILIA = [("Bide+", "bideplus"), ("Gasolinera+", "gasolinera-plus"), ("Gastro+", "gastro-plus"), ("Gastro+ Business", "gastro-plus-business")]
COLORES_FAMILIA = ["#3FB68B", "#FF7A1A", "#E2577C", "#FFFFFF"]
CHAMPAN = ["#D5C6B1"]

LOGOS = {
    "yg": f'<div class="logo">{LOGO_YG}</div>',
    "plusa": f'<div class="logo logo-plusa">{svg_publico("plusa.svg")}</div>',
    "galdutakoak": f'<div class="logo">{svg_publico("yg-azul.svg")}</div>',
    "bideplus": f'<img class="icono" src="{ICONOS["bideplus"]}" />',
    "gasolinera-plus": f'<img class="icono" src="{ICONOS["gasolinera-plus"]}" />',
    "ygarchive": f'<img class="icono" src="{ICONOS["ygarchive"]}" />',
}

PAGINAS = {
    "inicio": {
        "logo": "yg",
        "familia": True,
        "es": ("Yeray Garrido", "Ingeniero de software y creador de productos digitales", "Creador de Plusa"),
        "eu": ("Yeray Garrido", "Software ingeniaria eta produktu digitalen sortzailea", "Plusaren sortzailea"),
        "en": ("Yeray Garrido", "Software engineer and digital product builder", "Creator of Plusa"),
    },
    "proyectos": {
        "logo": "yg",
        "familia": True,
        "es": ("Proyectos", "Productos propios, webs para clientes e investigación", "Yeray Garrido"),
        "eu": ("Proiektuak", "Produktu propioak, bezeroentzako webak eta ikerketa", "Yeray Garrido"),
        "en": ("Projects", "My own products, client websites and research", "Yeray Garrido"),
    },
    "plusa": {
        "logo": "plusa",
        "familia": True,
        "es": ("Plusa", "La marca y el lanzador de todas mis apps", "Un proyecto de Yeray Garrido"),
        "eu": ("Plusa", "Nire app guztien marka eta abiarazlea", "Yeray Garridoren proiektua"),
        "en": ("Plusa", "The brand and launcher for all my apps", "A project by Yeray Garrido"),
    },
    "bideplus": {
        "logo": "bideplus",
        "familia": True,
        "es": ("Bide+", "Todo el transporte público de Euskal Herria, en directo", "Una app de Plusa, de Yeray Garrido"),
        "eu": ("Bide+", "Euskal Herriko garraio publiko osoa, zuzenean", "Plusaren aplikazioa, Yeray Garridorena"),
        "en": ("Bide+", "All of the Basque Country's public transport, live", "An app by Plusa, by Yeray Garrido"),
    },
    "gasolinera-plus": {
        "logo": "gasolinera-plus",
        "familia": True,
        "es": ("Gasolinera+", "La gasolinera más barata, con los precios oficiales de hoy", "Una app de Plusa, de Yeray Garrido"),
        "eu": ("Gasolinera+", "Gasolindegirik merkeena, gaurko prezio ofizialekin", "Plusaren aplikazioa, Yeray Garridorena"),
        "en": ("Gasolinera+", "The cheapest petrol station, at today's official prices", "An app by Plusa, by Yeray Garrido"),
    },
    "ygarchive": {
        "logo": "ygarchive",
        "familia": False,
        "es": ("YGArchive", "Mi archivo de fotografía, hecho desde cero", "Un proyecto de Yeray Garrido"),
        "eu": ("YGArchive", "Nire argazki-artxiboa, hutsetik egina", "Yeray Garridoren proiektua"),
        "en": ("YGArchive", "My photography archive, built from scratch", "A project by Yeray Garrido"),
    },
    "galdutakoak": {
        "logo": "galdutakoak",
        "familia": False,
        "es": ("Galdutakoak", "Objetos perdidos para el Ayuntamiento de Bermeo", "Un proyecto de Yeray Garrido"),
        "eu": ("Galdutakoak", "Galdutako objektuak Bermeoko Udalarentzat", "Yeray Garridoren proiektua"),
        "en": ("Galdutakoak", "Lost property for Bermeo Town Hall", "A project by Yeray Garrido"),
    },
}

BASE = f"""@font-face {{ font-family: Bricolage; src: url("{BRICOLAGE}") format("woff2"); font-weight: 200 800; }}
@font-face {{ font-family: Inter; src: url("{INTER}") format("woff2"); font-weight: 100 900; }}
* {{ box-sizing: border-box; margin: 0; }}
body {{ position: relative; overflow: hidden; background-color: #141210; color: #FFFFFF; font-family: Inter, sans-serif; -webkit-font-smoothing: antialiased; }}
.chips {{ display: flex; gap: 14px; }}
.chip {{ display: flex; align-items: center; gap: 12px; height: 66px; padding: 0 26px 0 11px; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 33px; background-color: #1E1B19; font-size: 24px; font-weight: 600; white-space: nowrap; }}
.chip img {{ width: 44px; height: 44px; border-radius: 11px; }}
.chip svg {{ display: block; width: 52px; height: auto; margin-left: 10px; }}
.franja {{ position: absolute; left: 0; right: 0; bottom: 0; display: flex; }}
.franja i {{ flex: 1; }}
.logo svg {{ display: block; width: 100%; height: auto; }}"""


def chips_familia():
    return "".join(f'<span class="chip"><img src="{ICONOS[clave]}" />{nombre}</span>' for nombre, clave in FAMILIA)


def chip_firma():
    return f'<span class="chip">{LOGO_YG}yeraygarrido.dev</span>'


def franja(colores):
    return "".join(f'<i style="background-color: {color}"></i>' for color in colores)


def og(pagina, idioma):
    titulo, lema, sub = pagina[idioma]
    chips = chip_firma()
    colores = CHAMPAN
    if pagina["familia"]:
        chips = chips_familia()
        colores = COLORES_FAMILIA
    return f"""<!doctype html><html><head><meta charset="utf-8" /><style>{BASE}
body {{ width: 1200px; height: 630px; }}
.logo {{ position: absolute; left: 72px; top: 150px; width: 262px; }}
.logo-plusa {{ left: 64px; top: 70px; width: 290px; }}
.icono {{ position: absolute; left: 82px; top: 92px; width: 240px; height: 240px; border-radius: 54px; box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.14); }}
.texto {{ position: absolute; left: 385px; top: 112px; right: 60px; }}
h1 {{ font-family: Bricolage, sans-serif; font-size: 100px; font-weight: 800; line-height: 1; letter-spacing: -0.035em; }}
.lema {{ margin-top: 22px; font-family: Bricolage, sans-serif; font-size: 42px; font-weight: 700; line-height: 1.12; letter-spacing: -0.02em; text-wrap: balance; }}
.sub {{ margin-top: 18px; font-size: 26px; font-weight: 400; color: #CFC8C0; }}
.chips {{ position: absolute; left: 72px; bottom: 50px; }}
.franja {{ height: 16px; }}
</style></head><body>
{LOGOS[pagina["logo"]]}
<div class="texto"><h1>{titulo}</h1><p class="lema">{lema}</p><p class="sub">{sub}</p></div>
<div class="chips">{chips}</div>
<div class="franja">{franja(colores)}</div>
</body></html>"""


def linkedin():
    titulo, lema, sub = PAGINAS["inicio"]["es"]
    return f"""<!doctype html><html><head><meta charset="utf-8" /><style>{BASE}
body {{ width: 1584px; height: 396px; }}
.logo {{ position: absolute; left: 560px; top: 64px; width: 150px; }}
.texto {{ position: absolute; left: 760px; top: 52px; right: 64px; }}
.lema {{ font-family: Bricolage, sans-serif; font-size: 46px; font-weight: 800; line-height: 1.08; letter-spacing: -0.025em; text-wrap: balance; }}
.sub {{ margin-top: 12px; font-size: 24px; font-weight: 400; color: #CFC8C0; }}
.sub strong {{ font-weight: 600; color: #FFFFFF; }}
.chips {{ position: absolute; right: 64px; bottom: 50px; }}
.chip {{ height: 58px; font-size: 21px; padding: 0 22px 0 9px; }}
.chip img {{ width: 40px; height: 40px; border-radius: 10px; }}
.franja {{ height: 12px; }}
</style></head><body>
<div class="logo">{LOGO_YG}</div>
<div class="texto"><p class="lema">{lema}</p><p class="sub">{sub} · <strong>yeraygarrido.dev</strong></p></div>
<div class="chips">{chips_familia()}</div>
<div class="franja">{franja(COLORES_FAMILIA)}</div>
</body></html>"""


def kofi():
    bloques = [
        ("gasolinera-plus", "Gasolinera+", "La gasolinera más barata · España, Portugal y Francia"),
        ("bideplus", "Bide+", "Todo el transporte público de Euskal Herria, en directo"),
    ]
    html_bloques = "".join(f'<div class="app"><img src="{ICONOS[clave]}" /><div><strong>{nombre}</strong><span>{texto}</span></div></div>' for clave, nombre, texto in bloques)
    return f"""<!doctype html><html><head><meta charset="utf-8" /><style>{BASE}
body {{ width: 1500px; height: 500px; }}
.apps {{ position: absolute; left: 90px; right: 90px; top: 0; bottom: 70px; display: flex; align-items: center; justify-content: space-between; }}
.web {{ position: absolute; right: 90px; bottom: 44px; font-size: 25px; font-weight: 600; color: #CFC8C0; }}
.app {{ display: flex; align-items: center; gap: 34px; width: 620px; }}
.app img {{ flex: none; width: 176px; height: 176px; border-radius: 40px; }}
.app strong {{ display: block; font-family: Bricolage, sans-serif; font-size: 64px; font-weight: 800; letter-spacing: -0.03em; }}
.app span {{ display: block; margin-top: 10px; font-size: 25px; line-height: 1.35; color: #CFC8C0; }}
.franja {{ height: 14px; }}
</style></head><body>
<div class="apps">{html_bloques}</div>
<span class="web">yeraygarrido.dev</span>
<div class="franja">{franja(["#FF7A1A", "#3FB68B"])}</div>
</body></html>"""


def capturar(navegador, html, ancho, alto, destino):
    pagina = navegador.new_page(viewport={"width": ancho, "height": alto})
    pagina.set_content(html, wait_until="load")
    pagina.evaluate("document.fonts.ready")
    pagina.wait_for_timeout(300)
    temporal = destino + ".png"
    pagina.screenshot(path=temporal)
    pagina.close()
    if destino.endswith(".jpg"):
        Image.open(temporal).convert("RGB").save(destino, "JPEG", quality=90, optimize=True, progressive=True)
        os.remove(temporal)
        return
    os.replace(temporal, destino)


def main():
    os.makedirs(SALIDA_OG, exist_ok=True)
    os.makedirs(SALIDA_BANNERS, exist_ok=True)
    with sync_playwright() as p:
        navegador = p.chromium.launch(channel="msedge")
        for clave, pagina in PAGINAS.items():
            for idioma in ["es", "eu", "en"]:
                capturar(navegador, og(pagina, idioma), 1200, 630, os.path.join(SALIDA_OG, f"{clave}-{idioma}.jpg"))
        capturar(navegador, linkedin(), 1584, 396, os.path.join(SALIDA_BANNERS, "linkedin.png"))
        capturar(navegador, kofi(), 1500, 500, os.path.join(SALIDA_BANNERS, "ko-fi.png"))
        navegador.close()
    print(f"{len(PAGINAS) * 3} imágenes OG y 2 banners")


main()
