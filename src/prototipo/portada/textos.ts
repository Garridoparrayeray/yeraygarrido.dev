import mapa from "../../data/mapa.json";
import { IDIOMA, type Idioma } from "../textos";

const euros = (valor: number, idioma: Idioma) => new Intl.NumberFormat(idioma === "en" ? "en-GB" : "es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(valor);
const ES = (idioma: Idioma) => euros(mapa.medias.es, idioma);
const FR = (idioma: Idioma) => euros(mapa.medias.fr, idioma);

const es = {
  antetitulo: "Ingeniero de software · Fundador de Plusa",
  frase: "Webs, apps y software a medida.",
  lema: "De Getxo a Elantxobe nacieron las ideas detrás de Plusa y sus apps.",
  probarBide: "Probar Bide+",
  probarGas: "Probar Gasolinera+",
  baja: "Sigue el recorrido",
  menu: { servicios: "Servicios", proyectos: "Proyectos", trayecto: "Mi historia", investigacion: "Investigación", cerrar: "Cerrar" },
  mapa: "Mapa en relieve de Bizkaia con el recorrido de Urduliz a Elantxobe",
  origen: {
    titulo: "Todo empezó en esta parada.",
    texto: "Elantxobe, julio de 2026. Una queja en casa: con la app oficial de Bizkaibus costaba saber cuándo pasaba el siguiente autobús. Hice una que respondía en dos segundos.",
  },
  redes: {
    unidad: (n: number): string => (n === 1 ? "red" : "redes"),
    pasos: [
      { n: 1, cuando: "Julio", titulo: "Primero, Bizkaibus.", texto: "La primera versión solo sabía de una red: los autobuses de Bizkaia." },
      { n: 7, cuando: "Octubre", titulo: "Después, toda Euskadi.", texto: "Metro, Euskotren, Cercanías, los tranvías y Lurraldebus. Ahí pasó a llamarse Bide+." },
      { n: 16, cuando: "Noviembre", titulo: "Luego, Euskal Herria.", texto: "Los urbanos de las capitales, los autobuses de Álava y los de Iparralde." },
      { n: 32, cuando: "Hoy", titulo: "Treinta y dos redes en una app.", texto: "Las líneas que ves son trazados reales. Y tu vehículo sale en directo, allí donde el operador lo da." },
    ],
    abrir: "Abrir Bide+",
  },
  gas: {
    titulo: ["Cada luz es una gasolinera.", "Su altura, lo que cuesta."],
    unidad: "gasolineras con su precio real",
    fuente: "Gasóleo A, 31 de diciembre de 2026. España, Portugal y Francia.",
    frontera: "La frontera se ve en el precio.",
    texto: `Ese día el gasóleo estaba, de media, a ${ES("es")}\u00a0€ en España y a ${FR("es")}\u00a0€ en Francia. Gasolinera+ te dice dónde parar antes de cruzar.`,
    abrir: "Abrir Gasolinera+",
    play: "Google Play",
  },
  plusa: {
    titulo: "Todo eso se junta en Plusa.",
    texto: "Una marca, una web y un panel para cuidar de todas mis apps.",
    publicada: "Publicada",
    camino: "En camino",
    boton: "Conocer Plusa",
  },
  servicios: {
    titulo: "Y ahora, lo tuyo.",
    boton: "Cuéntame tu idea",
    lista: [
      { nombre: "Webs", texto: "Cargan al momento y las actualizas tú, sin tocar código. Así es la de Zalbi, en Sopela.", enlace: "Ver zalbi.eu" },
      { nombre: "Apps", texto: "Del primer boceto a Google Play. Gasolinera+ ha hecho ese camino entero.", enlace: "Ver Gasolinera+" },
      { nombre: "Juegos", texto: "Estoy desarrollando el primero. Se llama Pelotazo.", enlace: "" },
      { nombre: "Aplicaciones de empresa", texto: "El programa que tu equipo necesita y no encuentra hecho. En Horión hago módulos de ERP; en Bermeo, los objetos perdidos del Ayuntamiento.", enlace: "Ver el caso de Bermeo" },
    ],
  },
  quien: {
    titulo: "Quién soy",
    texto: "Crecí en Romo, en Getxo. El bachillerato no era lo mío; programar, sí. Pasé por 42 Urduliz, termino el grado superior en Zornotza y hago software de empresa en Horión. En 2025 me hice autónomo y, como no llegaban clientes, me puse a construir.",
    boton: "Ver el trayecto completo",
  },
  proyectos: { titulo: "Más proyectos", todos: "Ver todos", caso: "Ver el caso", pendiente: "[Falta la captura]" },
  investigacion: {
    titulo: "Lo mido y lo publico.",
    texto: "Cuatro trabajos en abierto, con DOI, para que cualquiera pueda comprobarlo.",
    todas: "Ver las publicaciones",
  },
  medios: { leer: "Ver la aparición", todos: "Ver todos los medios" },
  contacto: { texto: "Una web, una app, un juego o el programa de tu empresa. También prensa y charlas. Escríbeme y te contesto yo.", cv: "Mi CV en PDF" },
  trayecto: { titulo: "Mi historia", descripcion: "El trayecto de Yeray Garrido, de Urduliz a Elantxobe: los inicios, Bide+, Gasolinera+, Plusa y la investigación, parada a parada." },
};

export type TextosPortada = typeof es;

const eu: TextosPortada = {
  antetitulo: "Software ingeniaria · Plusaren sortzailea",
  frase: "Webak, appak eta neurrira egindako softwarea.",
  lema: "Getxotik Elantxobera sortu ziren Plusaren eta haren appen atzean dauden ideiak.",
  probarBide: "Bide+ probatu",
  probarGas: "Gasolinera+ probatu",
  baja: "Jarraitu ibilbidea",
  menu: { servicios: "Zerbitzuak", proyectos: "Proiektuak", trayecto: "Nire istorioa", investigacion: "Ikerketa", cerrar: "Itxi" },
  mapa: "Bizkaiko erliebe-mapa, Urduliztik Elantxoberako ibilbidearekin",
  origen: {
    titulo: "Geltoki honetan hasi zen dena.",
    texto: "Elantxobe, 2026ko uztaila. Etxeko kexa bat: Bizkaibusen app ofizialarekin zaila zen jakitea noiz zetorren hurrengo autobusa. Bi segundotan erantzuten zuen bat egin nuen.",
  },
  redes: {
    unidad: () => "sare",
    pasos: [
      { n: 1, cuando: "Uztaila", titulo: "Lehenengo, Bizkaibus.", texto: "Lehen bertsioak sare bakarra ezagutzen zuen: Bizkaiko autobusak." },
      { n: 7, cuando: "Urria", titulo: "Gero, Euskadi osoa.", texto: "Metroa, Euskotren, Aldiriak, tranbiak eta Lurraldebus. Orduan hartu zuen Bide+ izena." },
      { n: 16, cuando: "Azaroa", titulo: "Ondoren, Euskal Herria.", texto: "Hiriburuetako hiri-autobusak, Arabakoak eta Iparraldekoak." },
      { n: 32, cuando: "Gaur", titulo: "Hogeita hamabi sare app bakarrean.", texto: "Ikusten dituzun lineak benetako ibilbideak dira. Eta zure ibilgailua zuzenean agertzen da, operadoreak datua ematen duenean." },
    ],
    abrir: "Bide+ ireki",
  },
  gas: {
    titulo: ["Argi bakoitza gasolindegi bat da.", "Altuera, prezioa."],
    unidad: "gasolindegi, bakoitza bere prezioarekin",
    fuente: "A gasolioa, 2026ko abenduaren 31. Espainia, Portugal eta Frantzia.",
    frontera: "Muga prezioan ikusten da.",
    texto: `Egun hartan gasolioa, batez beste, ${ES("eu")} €-an zegoen Espainian eta ${FR("eu")} €-an Frantzian. Gasolinera+ appak esaten dizu non gelditu muga pasatu aurretik.`,
    abrir: "Gasolinera+ ireki",
    play: "Google Play",
  },
  plusa: {
    titulo: "Hori guztia Plusan elkartzen da.",
    texto: "Marka bat, web bat eta nire app guztiak zaintzeko panel bat.",
    publicada: "Argitaratuta",
    camino: "Bidean",
    boton: "Plusa ezagutu",
  },
  servicios: {
    titulo: "Eta orain, zurea.",
    boton: "Kontatu zure ideia",
    lista: [
      { nombre: "Webak", texto: "Berehala kargatzen dira eta zuk zeuk eguneratzen dituzu, koderik ukitu gabe. Halakoa da Zalbirena, Sopelan.", enlace: "zalbi.eu ikusi" },
      { nombre: "Appak", texto: "Lehen zirriborrotik Google Playra. Gasolinera+ appak bide osoa egin du.", enlace: "Gasolinera+ ikusi" },
      { nombre: "Jokoak", texto: "Lehenengoa garatzen ari naiz. Pelotazo du izena.", enlace: "" },
      { nombre: "Enpresa-aplikazioak", texto: "Zure taldeak behar duen eta eginda aurkitzen ez duen programa. Horiónen ERP moduluak egiten ditut; Bermeon, Udaleko objektu galduak.", enlace: "Bermeoko kasua ikusi" },
    ],
  },
  quien: {
    titulo: "Nor naizen",
    texto: "Romon hazi nintzen, Getxon. Batxilergoa ez zen niretzat; programatzea, bai. 42 Urdulizetik pasatu nintzen, goi-mailako zikloa amaitzen ari naiz Zornotzan eta enpresa-softwarea egiten dut Horiónen. 2025ean autonomo egin nintzen eta, bezerorik iristen ez zenez, eraikitzeari ekin nion.",
    boton: "Ibilbide osoa ikusi",
  },
  proyectos: { titulo: "Proiektu gehiago", todos: "Guztiak ikusi", caso: "Kasua ikusi", pendiente: "[Falta la captura]" },
  investigacion: {
    titulo: "Neurtu eta argitaratu egiten dut.",
    texto: "Lau lan irekian, DOIarekin, edonork egiaztatu ahal izateko.",
    todas: "Argitalpenak ikusi",
  },
  medios: { leer: "Agerraldia ikusi", todos: "Hedabide guztiak ikusi" },
  contacto: { texto: "Web bat, app bat, joko bat edo zure enpresaren programa. Prentsa eta hitzaldiak ere bai. Idatzi, eta neuk erantzungo dizut.", cv: "Nire CVa PDFn" },
  trayecto: { titulo: "Nire istorioa", descripcion: "Yeray Garridoren ibilbidea, Urdulizetik Elantxobera: hasierak, Bide+, Gasolinera+, Plusa eta ikerketa, geltokiz geltoki." },
};

const en: TextosPortada = {
  antetitulo: "Software engineer · Founder of Plusa",
  frase: "Websites, apps and custom software.",
  lema: "The ideas behind Plusa and its apps were born between Getxo and Elantxobe.",
  probarBide: "Try Bide+",
  probarGas: "Try Gasolinera+",
  baja: "Follow the route",
  menu: { servicios: "Services", proyectos: "Projects", trayecto: "My story", investigacion: "Research", cerrar: "Close" },
  mapa: "Relief map of Biscay with the route from Urduliz to Elantxobe",
  origen: {
    titulo: "It all started at this bus stop.",
    texto: "Elantxobe, July 2026. A complaint at home: with the official Bizkaibus app it was hard to tell when the next bus was coming. I built one that answered in two seconds.",
  },
  redes: {
    unidad: (n: number) => (n === 1 ? "network" : "networks"),
    pasos: [
      { n: 1, cuando: "July", titulo: "First, Bizkaibus.", texto: "The first version knew a single network: the buses of Biscay." },
      { n: 7, cuando: "October", titulo: "Then, all of Euskadi.", texto: "Metro, Euskotren, commuter trains, the trams and Lurraldebus. That's when it became Bide+." },
      { n: 16, cuando: "November", titulo: "Next, the whole Basque Country.", texto: "City buses in the capitals, the buses of Álava and those across the French border." },
      { n: 32, cuando: "Today", titulo: "Thirty-two networks in one app.", texto: "The lines you see are real routes. And your vehicle shows up live, wherever the operator shares it." },
    ],
    abrir: "Open Bide+",
  },
  gas: {
    titulo: ["Every light is a petrol station.", "Its height, the price."],
    unidad: "petrol stations at their real price",
    fuente: "Diesel, 31 December 2026. Spain, Portugal and France.",
    frontera: "You can see the border in the price.",
    texto: `That day diesel averaged €${ES("en")} in Spain and €${FR("en")} in France. Gasolinera+ tells you where to stop before you cross.`,
    abrir: "Open Gasolinera+",
    play: "Google Play",
  },
  plusa: {
    titulo: "It all comes together in Plusa.",
    texto: "One brand, one website and one panel to look after all my apps.",
    publicada: "Live",
    camino: "On the way",
    boton: "Meet Plusa",
  },
  servicios: {
    titulo: "And now, yours.",
    boton: "Tell me your idea",
    lista: [
      { nombre: "Websites", texto: "They load instantly and you update them yourself, no code involved. Zalbi's, in Sopela, works like that.", enlace: "See zalbi.eu" },
      { nombre: "Apps", texto: "From the first sketch to Google Play. Gasolinera+ has gone all the way.", enlace: "See Gasolinera+" },
      { nombre: "Games", texto: "I'm building the first one. It's called Pelotazo.", enlace: "" },
      { nombre: "Business software", texto: "The program your team needs and can't find ready-made. At Horión I build ERP modules; in Bermeo, the Town Hall's lost property.", enlace: "See the Bermeo case" },
    ],
  },
  quien: {
    titulo: "Who I am",
    texto: "I grew up in Romo, in Getxo. School wasn't my thing; programming was. I went through 42 Urduliz, I'm finishing my higher vocational degree in Zornotza and I build business software at Horión. In 2025 I went freelance and, as no clients came, I started building.",
    boton: "See the whole route",
  },
  proyectos: { titulo: "More projects", todos: "See all", caso: "See the case", pendiente: "[Falta la captura]" },
  investigacion: {
    titulo: "I measure it and publish it.",
    texto: "Four open-access papers, each with a DOI, so anyone can check.",
    todas: "See the publications",
  },
  medios: { leer: "See the piece", todos: "See all media" },
  contacto: { texto: "A website, an app, a game or your company's software. Press and talks too. Write to me and I'll answer myself.", cv: "My CV as PDF" },
  trayecto: { titulo: "My story", descripcion: "Yeray Garrido's route from Urduliz to Elantxobe: the early days, Bide+, Gasolinera+, Plusa and the research, stop by stop." },
};

const TEXTOS: Record<Idioma, TextosPortada> = { es, eu, en };

export const P = TEXTOS[IDIOMA];
