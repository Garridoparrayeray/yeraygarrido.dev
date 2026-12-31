import { IDIOMA, type Idioma } from "../textos";

const es = {
  antetitulo: "Ingeniero de software · Fundador de Plusa",
  frase: "Webs, apps y software a medida.",
  lema: "De Getxo a Elantxobe nacieron las ideas detrás de Plusa y sus apps.",
  lemaFuerte: "Pruébalas.",
  probarBide: "Probar Bide+",
  probarGas: "Probar Gasolinera+",
  menu: { proyectos: "Proyectos", trayecto: "Mi historia", investigacion: "Investigación", cerrar: "Cerrar" },
  mapa: "Mapa del recorrido: Urduliz, Romo, Bilbao, Txurdinaga, Zornotza y Elantxobe",
  bide: {
    red: "red",
    redes: "redes",
    pasos: [
      { n: 1, cuando: "Julio de 2026", titulo: "Todo empezó con una queja en casa.", texto: "Con la app oficial de Bizkaibus costaba saber cuándo pasaba el siguiente autobús. Hice una que respondía en dos segundos.", alt: "La primera versión de Bizkaibus+, con el autobús de Elantxobe" },
      { n: 7, cuando: "De agosto a octubre", titulo: "De un autobús a toda Euskadi.", texto: "Metro Bilbao, Euskotren, Renfe Cercanías, los tranvías de Bilbao y Vitoria y Lurraldebus. El proyecto pasó a llamarse Bide+.", alt: "Inicio de Bide+ con las redes de Euskadi" },
      { n: 16, cuando: "Noviembre", titulo: "16 redes en una sola app.", texto: "Autobuses urbanos y provinciales, Renfe de larga distancia, Txik Txak y SNCF en Iparralde. Y tu vehículo en tiempo real, allí donde el operador lo da.", alt: "Mapa de Bide+ con todas las líneas" },
    ],
    abrir: "Abrir Bide+",
  },
  mas: "Mientras Bide+ crecía, nació otra.",
  gas: {
    titulo: "La gasolinera más barata y cómo llegar.",
    texto: "Los precios oficiales de hoy en España, Portugal y Francia, y la ruta calculada en tu propio móvil. También lleva las cuentas de tu coche: consumo real, coste por kilómetro y gasto del mes.",
    abrir: "Abrir Gasolinera+",
    play: "Google Play",
    capturas: ["Buscador de gasolineras por precio", "Ruta con paradas para repostar", "Consumo real y gasto del coche"],
  },
  plusa: {
    titulo: "Todo esto es Plusa.",
    texto: "Una marca, una web y un panel para cuidar de todas mis apps. Dos ya están en la calle y dos vienen de camino.",
    publicada: "Publicada",
    camino: "En camino",
    boton: "Conocer Plusa",
    logo: "Logo de Plusa: cuatro piezas que forman un signo más",
  },
  quien: {
    titulo: "Quién soy",
    entrada: "Crecí en Romo, en Getxo. El bachillerato no era lo mío; programar, sí.",
    textos: [
      "Pasé por la Fundación EDE y por 42 Urduliz, y ahora termino el grado superior en el CIFP Zornotza. La parte de empresa la hago en Horión, con módulos de ERP a medida.",
      "En 2025 me hice autónomo. Los primeros meses no llegaban clientes, así que me dediqué a construir. De ahí salió todo lo que acabas de ver.",
    ],
    boton: "Ver el trayecto completo",
  },
  proyectos: { titulo: "Más proyectos", todos: "Ver todos los proyectos", visitar: "Visitar", caso: "Ver el caso", pendiente: "[Falta la captura]" },
  investigacion: {
    titulo: "Investigación",
    texto: "No me basta con que funcione: quiero medirlo y que cualquiera pueda comprobarlo. Cuatro trabajos en abierto, con DOI.",
    todas: "Ver las publicaciones",
  },
  medios: { leer: "Ver la aparición", todos: "Ver todos los medios" },
  contacto: { titulo: "¿Hablamos?", texto: "Prensa, colaboraciones o un proyecto a medida. Escríbeme y te contesto yo.", cv: "Mi CV en PDF" },
  trayecto: { titulo: "Mi historia", descripcion: "El trayecto de Yeray Garrido, de Urduliz a Elantxobe: los inicios, Bide+, Gasolinera+, Plusa y la investigación, parada a parada." },
};

export type TextosPortada = typeof es;

const eu: TextosPortada = {
  antetitulo: "Software ingeniaria · Plusaren sortzailea",
  frase: "Webak, appak eta neurrira egindako softwarea.",
  lema: "Getxotik Elantxobera sortu ziren Plusaren eta haren appen atzean dauden ideiak.",
  lemaFuerte: "Probatu.",
  probarBide: "Bide+ probatu",
  probarGas: "Gasolinera+ probatu",
  menu: { proyectos: "Proiektuak", trayecto: "Nire istorioa", investigacion: "Ikerketa", cerrar: "Itxi" },
  mapa: "Ibilbidearen mapa: Urduliz, Romo, Bilbo, Txurdinaga, Zornotza eta Elantxobe",
  bide: {
    red: "sare",
    redes: "sare",
    pasos: [
      { n: 1, cuando: "2026ko uztaila", titulo: "Etxeko kexa batekin hasi zen dena.", texto: "Bizkaibusen app ofizialarekin zaila zen jakitea noiz zetorren hurrengo autobusa. Bi segundotan erantzuten zuen bat egin nuen.", alt: "Bizkaibus+ appen lehen bertsioa, Elantxobeko autobusarekin" },
      { n: 7, cuando: "Abuztutik urrira", titulo: "Autobus batetik Euskadi osora.", texto: "Metro Bilbao, Euskotren, Renfe Aldiriak, Bilboko eta Gasteizko tranbiak eta Lurraldebus. Orduan hartu zuen Bide+ izena.", alt: "Bide+ appen hasiera, Euskadiko sareekin" },
      { n: 16, cuando: "Azaroa", titulo: "16 sare app bakarrean.", texto: "Hiriko eta probintzietako autobusak, distantzia luzeko Renfe, Txik Txak eta SNCF Iparraldean. Eta zure ibilgailua denbora errealean, operadoreak datua ematen duenean.", alt: "Bide+ appen mapa, linea guztiekin" },
    ],
    abrir: "Bide+ ireki",
  },
  mas: "Bide+ hazten ari zela, beste bat jaio zen.",
  gas: {
    titulo: "Gasolindegirik merkeena eta nola iritsi.",
    texto: "Gaurko prezio ofizialak Espainian, Portugalen eta Frantzian, eta ibilbidea zure mugikorrean bertan kalkulatuta. Zure autoaren kontuak ere eramaten ditu: benetako kontsumoa, kilometroko kostua eta hileko gastua.",
    abrir: "Gasolinera+ ireki",
    play: "Google Play",
    capturas: ["Gasolindegien bilatzailea, prezioaren arabera", "Ibilbidea, erregaia hartzeko geldialdiekin", "Autoaren benetako kontsumoa eta gastua"],
  },
  plusa: {
    titulo: "Hau guztia Plusa da.",
    texto: "Marka bat, web bat eta nire app guztiak zaintzeko panel bat. Bi kalean daude jada, eta beste bi bidean datoz.",
    publicada: "Argitaratuta",
    camino: "Bidean",
    boton: "Plusa ezagutu",
    logo: "Plusaren logoa: gehi ikurra osatzen duten lau pieza",
  },
  quien: {
    titulo: "Nor naizen",
    entrada: "Romon hazi nintzen, Getxon. Batxilergoa ez zen niretzat; programatzea, bai.",
    textos: [
      "EDE Fundaziotik eta 42 Urdulizetik pasatu nintzen, eta orain goi-mailako zikloa amaitzen ari naiz CIFP Zornotzan. Enpresako zatia Horiónen egiten dut, neurrira egindako ERP moduluekin.",
      "2025ean autonomo egin nintzen. Lehen hilabeteetan ez zen bezerorik iristen, eta eraikitzeari ekin nion. Hortik atera zen ikusi berri duzun guztia.",
    ],
    boton: "Ibilbide osoa ikusi",
  },
  proyectos: { titulo: "Proiektu gehiago", todos: "Proiektu guztiak ikusi", visitar: "Bisitatu", caso: "Kasua ikusi", pendiente: "[Falta la captura]" },
  investigacion: {
    titulo: "Ikerketa",
    texto: "Ez zait nahikoa funtzionatzea: neurtu nahi dut, eta edonork egiaztatu ahal izatea. Lau lan irekian, DOIarekin.",
    todas: "Argitalpenak ikusi",
  },
  medios: { leer: "Agerraldia ikusi", todos: "Hedabide guztiak ikusi" },
  contacto: { titulo: "Hitz egingo dugu?", texto: "Prentsa, elkarlanak edo neurrirako proiektu bat. Idatzi, eta neuk erantzungo dizut.", cv: "Nire CVa PDFn" },
  trayecto: { titulo: "Nire istorioa", descripcion: "Yeray Garridoren ibilbidea, Urdulizetik Elantxobera: hasierak, Bide+, Gasolinera+, Plusa eta ikerketa, geltokiz geltoki." },
};

const en: TextosPortada = {
  antetitulo: "Software engineer · Founder of Plusa",
  frase: "Websites, apps and custom software.",
  lema: "The ideas behind Plusa and its apps were born between Getxo and Elantxobe.",
  lemaFuerte: "Try them.",
  probarBide: "Try Bide+",
  probarGas: "Try Gasolinera+",
  menu: { proyectos: "Projects", trayecto: "My story", investigacion: "Research", cerrar: "Close" },
  mapa: "Route map: Urduliz, Romo, Bilbao, Txurdinaga, Zornotza and Elantxobe",
  bide: {
    red: "network",
    redes: "networks",
    pasos: [
      { n: 1, cuando: "July 2026", titulo: "It all started with a complaint at home.", texto: "With the official Bizkaibus app it was hard to tell when the next bus was coming. I built one that answered in two seconds.", alt: "The first version of Bizkaibus+, showing the Elantxobe bus" },
      { n: 7, cuando: "August to October", titulo: "From one bus to all of Euskadi.", texto: "Metro Bilbao, Euskotren, Renfe Cercanías, the Bilbao and Vitoria trams and Lurraldebus. The project was renamed Bide+.", alt: "Bide+ home screen with the networks of Euskadi" },
      { n: 16, cuando: "November", titulo: "16 networks in a single app.", texto: "City and provincial buses, long-distance Renfe, Txik Txak and SNCF in the French Basque Country. And your vehicle in real time, wherever the operator shares it.", alt: "Bide+ map with every line" },
    ],
    abrir: "Open Bide+",
  },
  mas: "While Bide+ was growing, another one was born.",
  gas: {
    titulo: "The cheapest petrol station and how to get there.",
    texto: "Today's official prices in Spain, Portugal and France, with the route worked out on your own phone. It keeps your car's accounts too: real consumption, cost per kilometre and monthly spend.",
    abrir: "Open Gasolinera+",
    play: "Google Play",
    capturas: ["Petrol station search by price", "Route with refuelling stops", "Real consumption and car expenses"],
  },
  plusa: {
    titulo: "All of this is Plusa.",
    texto: "One brand, one website and one panel to look after all my apps. Two are already out and two are on the way.",
    publicada: "Live",
    camino: "On the way",
    boton: "Meet Plusa",
    logo: "Plusa logo: four pieces forming a plus sign",
  },
  quien: {
    titulo: "Who I am",
    entrada: "I grew up in Romo, in Getxo. School wasn't my thing; programming was.",
    textos: [
      "I went through Fundación EDE and 42 Urduliz, and I'm now finishing my higher vocational degree at CIFP Zornotza. I do the company half at Horión, building custom ERP modules.",
      "In 2025 I went freelance. For the first few months no clients came, so I spent the time building. Everything you've just seen came out of that.",
    ],
    boton: "See the whole route",
  },
  proyectos: { titulo: "More projects", todos: "See all projects", visitar: "Visit", caso: "See the case", pendiente: "[Falta la captura]" },
  investigacion: {
    titulo: "Research",
    texto: "It's not enough for me that it works: I want to measure it and let anyone check it. Four open-access papers, each with a DOI.",
    todas: "See the publications",
  },
  medios: { leer: "See the piece", todos: "See all media" },
  contacto: { titulo: "Shall we talk?", texto: "Press, collaborations or a custom project. Write to me and I'll answer myself.", cv: "My CV as PDF" },
  trayecto: { titulo: "My story", descripcion: "Yeray Garrido's route from Urduliz to Elantxobe: the early days, Bide+, Gasolinera+, Plusa and the research, stop by stop." },
};

const TEXTOS: Record<Idioma, TextosPortada> = { es, eu, en };

export const P = TEXTOS[IDIOMA];
