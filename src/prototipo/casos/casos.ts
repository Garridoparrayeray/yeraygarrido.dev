import { IDIOMA, type Idioma } from "../textos";

export type ClaveCaso = "bideplus" | "gasolinera-plus" | "galdutakoak";

export const ORDEN_CASOS: ClaveCaso[] = ["bideplus", "gasolinera-plus", "galdutakoak"];

export const COLORES_CASO: Record<ClaveCaso, string> = { bideplus: "#01573C", "gasolinera-plus": "#141210", galdutakoak: "#0A0A0C" };

export const rutaCaso = (clave: ClaveCaso, idioma: Idioma = IDIOMA) => {
  if (idioma === "es") {
    return `/${clave}/`;
  }
  return `/${idioma}/${clave}/`;
};

export const rutaInicio = (ancla: string, idioma: Idioma = IDIOMA) => {
  if (idioma === "es") {
    return `/${ancla}`;
  }
  return `/${idioma}/${ancla}`;
};

export const rutaLegal = (idioma: Idioma = IDIOMA) => {
  if (idioma === "es") {
    return "/legal/";
  }
  return `/${idioma}/legal/`;
};

export const esRutaLegal = (ruta: string) => ruta.split("/").includes("legal");

export const rutaProyectos = (idioma: Idioma = IDIOMA) => {
  if (idioma === "es") {
    return "/proyectos/";
  }
  return `/${idioma}/proyectos/`;
};

export const esRutaProyectos = (ruta: string) => ruta.split("/").includes("proyectos");

export const claveDeRuta = (ruta: string): ClaveCaso => ORDEN_CASOS.find((clave) => ruta.split("/").includes(clave)) || "bideplus";

type Ficha = { etiqueta: string; titulo: string; texto: string; dato: string };

const es = {
  legal: {
    titulo: "Información legal",
    descripcion: "Aviso legal, política de privacidad y cookies de yeraygarrido.dev.",
    enlaces: ["Aviso legal", "Privacidad", "Cookies"],
    secciones: [
      { id: "aviso", titulo: "Aviso legal", parrafos: ["Este sitio web es el portfolio profesional de Yeray Garrido. Su finalidad es informar sobre mi trabajo y mis servicios de desarrollo de software.", "El acceso es público y gratuito. Los códigos fuente enlazados pertenecen a sus repositorios en GitHub y se rigen por sus propias licencias."] },
      { id: "privacidad", titulo: "Privacidad", parrafos: ["Si me escribes desde el formulario de contacto o reservas una reunión en el calendario, tu nombre, tu correo y tu mensaje llegan a mi sistema de consultas (Plusa) y solo los uso para responderte. No los comparto con terceros ni los añado a listas de marketing.", "Para medir el rendimiento técnico, el alojamiento de esta web (Vercel) recoge métricas básicas y anónimas de visitas y velocidad de carga, sin cookies y sin identificarte."] },
      { id: "cookies", titulo: "Cookies", parrafos: ["Esta web no usa cookies de seguimiento ni de publicidad.", "Solo guarda en tu navegador el idioma que eliges y, al cambiar de idioma, el punto de la página en el que estabas, para que la web funcione como esperas. Puedes borrarlo cuando quieras desde los ajustes de tu navegador."] },
    ],
  },
  proyectos: {
    titulo: "Proyectos",
    entrada: "Productos propios, webs para clientes, investigación y los proyectos con los que aprendí.",
    descripcion: "Todos los proyectos de Yeray Garrido: Bideplus (Bide+), Gasolinera+, Galdutakoak, Zalbi, YGArchive y más.",
    visitar: "Visitar",
    codigo: "Ver el código",
  },
  comun: {
    volver: "Volver al trayecto",
    verCaso: "Ver el caso completo",
    siguiente: "Siguiente caso",
    escribir: "Escribirme",
    funciones: "Qué hace",
    todosProyectos: "Ver todos los proyectos",
  },
  bideplus: {
    titulo: "Bideplus (Bide+)",
    ambito: "Movilidad · Euskal Herria",
    entrada: "Todo el transporte público de Euskal Herria en una sola app: horarios, tiempo real y rutas.",
    descripcion: "Bideplus (Bide+): de una queja en casa a 16 redes de transporte de Euskal Herria en una sola app, con tiempo real y el método publicado en abierto.",
    funciones: [
      { etiqueta: "01 · En tu parada, en directo", titulo: "Cuándo llega el próximo autobús, en tiempo real.", texto: "Ves al instante las próximas salidas de tu parada: línea, destino, minutos reales y si el vehículo va adelantado o con retraso.", dato: "Datos en tiempo real en tu parada" },
      { etiqueta: "02 · El viaje, en vivo", titulo: "Sigue el recorrido parada a parada.", texto: "Comprueba dónde está tu vehículo ahora mismo, qué paradas ha pasado y cuánto falta exactamente hasta tu destino.", dato: "Seguimiento en vivo parada a parada" },
      { etiqueta: "03 · Horarios y línea en el mapa", titulo: "Toda la línea, sus paradas y sus horarios.", texto: "Elige una línea o parada y consulta su trazado completo en el mapa, con los horarios oficiales y los transbordos.", dato: "Mapa abierto de OpenStreetMap" },
      { etiqueta: "04 · Avisos de tus favoritos", titulo: "Incidencias de tus líneas y paradas, al momento.", texto: "Guarda tus paradas y redes habituales para tener a mano los avisos y cambios de los operadores en una sola pantalla.", dato: "Avisos oficiales de cada operador" },
    ] as Ficha[],
    metodoTitulo: "El método, publicado",
    metodoTexto: "Los métodos de predicción y de rutas de Bide+ están publicados en Zenodo, en abierto, para que cualquiera pueda leerlos y comprobarlos.",
  },
  gasolinera: {
    titulo: "Gasolinera+",
    ambito: "Energía y vehículo · España · Francia · Portugal",
    entrada: "La gasolinera más barata cerca de ti, con los precios oficiales de hoy, y lo que gasta de verdad tu coche.",
    descripcion: "Gasolinera+: los precios oficiales de hoy en España, Francia y Portugal, rutas calculadas en el móvil y el consumo real de tu coche. Gratis y con el código público.",
    origenTitulo: "Nació mientras Bide+ crecía",
    funciones: [
      { etiqueta: "01 · La más barata, cerca", titulo: "Las gasolineras más baratas cerca de ti, con el precio de hoy.", texto: "Listado y mapa en la misma pantalla con los precios oficiales filtrados por carburante, distancia y horario.", dato: "Precios oficiales de cada día" },
      { etiqueta: "02 · Ruta, dónde parar", titulo: "Dónde repostar en tu viaje sin desviarte de más.", texto: "Indica origen y destino, elige si evitar peajes y consulta en el mapa las gasolineras más baratas de tu camino.", dato: "Con o sin peajes" },
      { etiqueta: "03 · Tu coche, consumo real", titulo: "Tu garaje y tu gasto real, siempre en tu móvil.", texto: "Lleva tus vehículos, repostajes y consumo real al día. Todos los datos se guardan solo en tu dispositivo.", dato: "Nada sale de tu móvil" },
      { etiqueta: "04 · Graba tu viaje", titulo: "Registra tus trayectos y controla cada gasto.", texto: "Graba cada desplazamiento para conocer distancia y consumo real sin crear cuenta y manteniendo tu privacidad.", dato: "Guardado solo en tu dispositivo" },
    ] as Ficha[],
    informesTitulo: "Informes mensuales, en abierto",
    informesTexto: "Cada mes Gasolinera+ publica informes en abierto con la evolución de la gasolina 95, el gasóleo y otros derivados: regiones más baratas, diferencia real entre marcas y archivo histórico.",
    informes: [
      { titulo: "Informe mensual de carburantes en España", fuente: "Datos del Ministerio (MITECO)", enlace: "https://gasolineraplus.app/gasolineras/informe" },
      { titulo: "Informe mensual de carburantes en Francia", fuente: "prix-carburants.gouv.fr", enlace: "https://gasolineraplus.app/fr/stations-service/rapport" },
      { titulo: "Informe mensual de combustibles en Portugal", fuente: "DGEG Portugal", enlace: "https://gasolineraplus.app/pt/postos/relatorio" },
      { titulo: "Archivo histórico de precios medios", fuente: "Series mensuales", enlace: "https://gasolineraplus.app/gasolineras/informe/historico" },
    ],
  },
  galdutakoak: {
    titulo: "Galdutakoak",
    ambito: "CIFP Zornotza · Ayuntamiento de Bermeo · 2026",
    rol: "Aplicación Java y Docker",
    descripcion: "Galdutakoak: la aplicación Java y el sistema con Docker para el servicio de objetos perdidos del Ayuntamiento de Bermeo, un reto de 1º de DAW en CIFP Zornotza.",
    portada: "Portada del tríptico de Galdutakoak",
    presentacionTitulo: "La presentación",
    presentacionTexto: "Las diapositivas, en euskera, tal y como la presentamos.",
    diapos: [
      "Portada de la presentación: la aplicación del Ayuntamiento de Bermeo",
      "Arquitectura: cuatro servicios orquestados con Docker y el patrón MVC de la aplicación",
      "Resultados de ecodiseño: 93, 96, 96 y 90 en Lighthouse",
      "Problemas y dificultades del proyecto, y cómo los resolvimos",
    ],
  },
};

type TextosCasos = typeof es;

const eu: TextosCasos = {
  legal: {
    titulo: "Lege-informazioa",
    descripcion: "yeraygarrido.dev webgunearen lege-oharra, pribatutasun-politika eta cookieak.",
    enlaces: ["Lege-oharra", "Pribatutasuna", "Cookieak"],
    secciones: [
      { id: "aviso", titulo: "Lege-oharra", parrafos: ["Webgune hau Yeray Garridoren portfolio profesionala da. Helburua nire lanaren eta software-garapeneko zerbitzuen berri ematea da.", "Sarbidea publikoa eta doakoa da. Lotutako iturburu-kodeak GitHubeko biltegienak dira, eta beren lizentziak dituzte."] },
      { id: "privacidad", titulo: "Pribatutasuna", parrafos: ["Harremanetarako formulariotik idazten badidazu edo egutegian bilera bat erreserbatzen baduzu, zure izena, posta eta mezua nire kontsulta-sistemara (Plusa) iristen dira, eta zuri erantzuteko bakarrik erabiltzen ditut. Ez ditut hirugarrenekin partekatzen eta ez ditut marketin-zerrendetan sartzen.", "Errendimendu teknikoa neurtzeko, webgune honen ostalariak (Vercel) bisiten eta karga-abiaduraren oinarrizko metrika anonimoak biltzen ditu, cookierik gabe eta zu identifikatu gabe."] },
      { id: "cookies", titulo: "Cookieak", parrafos: ["Webgune honek ez du jarraipen- edo publizitate-cookierik erabiltzen.", "Aukeratzen duzun hizkuntza eta, hizkuntzaz aldatzean, orrialdean zinen lekua bakarrik gordetzen ditu zure nabigatzailean, webguneak espero bezala funtziona dezan. Nahi duzunean ezaba dezakezu nabigatzailearen ezarpenetatik."] },
    ],
  },
  proyectos: {
    titulo: "Proiektuak",
    entrada: "Produktu propioak, bezeroentzako webak, ikerketa eta ikasteko egin ditudan proiektuak.",
    descripcion: "Yeray Garridoren proiektu guztiak: Bideplus (Bide+), Gasolinera+, Galdutakoak, Zalbi, YGArchive eta gehiago.",
    visitar: "Bisitatu",
    codigo: "Kodea ikusi",
  },
  comun: {
    volver: "Ibilbidera itzuli",
    verCaso: "Kasu osoa ikusi",
    siguiente: "Hurrengo kasua",
    escribir: "Idatzi niri",
    funciones: "Zer egiten duen",
    todosProyectos: "Proiektu guztiak ikusi",
  },
  bideplus: {
    titulo: "Bideplus (Bide+)",
    ambito: "Mugikortasuna · Euskal Herria",
    entrada: "Euskal Herriko garraio publiko osoa aplikazio bakarrean: ordutegiak, denbora errealean eta ibilbideak.",
    descripcion: "Bideplus (Bide+): etxeko kexa batetik Euskal Herriko 16 garraio-sare aplikazio bakarrean, denbora errealarekin eta metodoa irekian argitaratuta.",
    funciones: [
      { etiqueta: "01 · Zure geltokian, zuzenean", titulo: "Hurrengo autobusa noiz datorren, denbora errealean.", texto: "Zure geltokiko hurrengo irteerak berehala ikusten dituzu: linea, helmuga, geratzen diren minutuak eta aurreratuta edo atzeratuta datorren.", dato: "Zure geltokiko datu erreala" },
      { etiqueta: "02 · Bidaia, zuzenean", titulo: "Jarraitu zure autobusa geltokiz geltoki.", texto: "Ikusi non dagoen ibilgailua orain bertan, zein geltoki pasatu dituen eta zenbat geratzen zaion zure helmugara iristeko.", dato: "Ibilbidea zuzenean eguneratua" },
      { etiqueta: "03 · Ordutegiak eta linea mapan", titulo: "Linea osoa, geltoki guztiak eta ordutegiak.", texto: "Aukeratu linea edo geltoki bat eta ikusi bere ibilbide osoa mapan, irteera-ordutegiekin eta beste sareekiko loturekin.", dato: "OpenStreetMap mapa irekia" },
      { etiqueta: "04 · Zure gogokoen abisuak", titulo: "Zure sare eta geltokietako gorabeherak, berehala.", texto: "Gorde zure geltoki eta linea gogokoenak eta jaso operadoreen abisuak eta aldaketak pantaila bakarrean.", dato: "Operadore bakoitzaren abisu ofizialak" },
    ],
    metodoTitulo: "Metodoa, argitaratuta",
    metodoTexto: "Bide+-en iragarpen eta ibilbide metodoak Zenodon daude argitaratuta, irekian, edonork irakurri eta egiaztatu ahal izateko.",
  },
  gasolinera: {
    titulo: "Gasolinera+",
    ambito: "Energia eta ibilgailua · Espainia · Frantzia · Portugal",
    entrada: "Zure ondoko gasolindegirik merkeena, gaurko prezio ofizialekin, eta zure autoak benetan zenbat gastatzen duen.",
    descripcion: "Gasolinera+: gaurko prezio ofizialak Espainian, Frantzian eta Portugalen, mugikorrean kalkulatutako ibilbideak eta zure autoaren benetako kontsumoa. Doan eta kode publikoarekin.",
    origenTitulo: "Bide+ hazten ari zen bitartean jaio zen",
    funciones: [
      { etiqueta: "01 · Merkeena, gertu", titulo: "Zure ondoko gasolindegirik merkeenak, gaurko prezioarekin.", texto: "Erregaiaren eguneko prezioak eta mapa pantaila berean, distantziaren, ordutegiaren eta erregaiaren arabera iragazita.", dato: "Eguneko prezio ofizialak" },
      { etiqueta: "02 · Ibilbidea, non gelditu", titulo: "Aurkitu bidean hornitzeko lekurik onena.", texto: "Sartu jatorria eta helmuga, aukeratu ordainsariak saihestu nahi dituzun eta ikusi bideko gasolindegiak mapan.", dato: "Ordainsariekin edo gabe" },
      { etiqueta: "03 · Zure autoa, benetako kontsumoa", titulo: "Zure garajea eta benetako gastua, mugikorrean.", texto: "Gorde zure ibilgailuak, hornidurak eta benetako kontsumoa. Datu guztiak zure gailuan bakarrik gordetzen dira.", dato: "Ezer ez da zure mugikorretik ateratzen" },
      { etiqueta: "04 · Bidaia grabatu", titulo: "Erregistratu zure ibilbideak eta kontsumoa.", texto: "Grabatu bidaia bakoitza distantzia eta kostua kontrolatzeko, konturik gabe eta zure datuak pribatuan mantenduz.", dato: "Zure gailuan bakarrik gordeta" },
    ],
    informesTitulo: "Hileroko txostenak, irekian",
    informesTexto: "Hilero Gasolinera+-ek txosten irekiak argitaratzen ditu 95 gasolinaren, gasolioaren eta gainerako deribatuen prezioekin: lurralde merkeenak, marken arteko aldea eta artxibo historikoa.",
    informes: [
      { titulo: "Espainiako erregaien hileroko txostena", fuente: "MITECO datu ofizialak", enlace: "https://gasolineraplus.app/gasolineras/informe" },
      { titulo: "Frantziako erregaien hileroko txostena", fuente: "prix-carburants.gouv.fr", enlace: "https://gasolineraplus.app/fr/stations-service/rapport" },
      { titulo: "Portugalgo erregaien hileroko txostena", fuente: "DGEG Portugal", enlace: "https://gasolineraplus.app/pt/postos/relatorio" },
      { titulo: "Batez besteko prezioen artxibo historikoa", fuente: "Hileroko serieak", enlace: "https://gasolineraplus.app/gasolineras/informe/historico" },
    ],
  },
  galdutakoak: {
    titulo: "Galdutakoak",
    ambito: "CIFP Zornotza · Bermeoko Udala · 2026",
    rol: "Java aplikazioa eta Docker",
    descripcion: "Galdutakoak: Java aplikazioa eta Dockerrekin muntatutako sistema Bermeoko Udalaren galdutako objektuen zerbitzurako, CIFP Zornotzako DAWko 1. mailako erronka.",
    portada: "Galdutakoak triptikoaren azala",
    presentacionTitulo: "Aurkezpena",
    presentacionTexto: "Diapositibak, euskaraz, aurkeztu genituen bezala.",
    diapos: [
      "Aurkezpenaren azala: Bermeoko Udalaren aplikazioa",
      "Arkitektura: Dockerrekin orkestratutako lau zerbitzu eta aplikazioaren MVC patroia",
      "Ekodiseinuaren emaitzak: 93, 96, 96 eta 90 Lighthousen",
      "Proiektuaren arazoak eta zailtasunak, eta nola konpondu genituen",
    ],
  },
};

const en: TextosCasos = {
  legal: {
    titulo: "Legal information",
    descripcion: "Legal notice, privacy policy and cookies of yeraygarrido.dev.",
    enlaces: ["Legal notice", "Privacy", "Cookies"],
    secciones: [
      { id: "aviso", titulo: "Legal notice", parrafos: ["This website is the professional portfolio of Yeray Garrido. Its purpose is to share my work and my software development services.", "Access is public and free. Linked source code belongs to its GitHub repositories and is governed by its own licences."] },
      { id: "privacidad", titulo: "Privacy", parrafos: ["If you write to me through the contact form or book a meeting in the calendar, your name, email and message reach my enquiry system (Plusa) and I only use them to reply to you. I don't share them with third parties or add them to marketing lists.", "To measure technical performance, this website's host (Vercel) collects basic, anonymous visit and load-speed metrics, with no cookies and without identifying you."] },
      { id: "cookies", titulo: "Cookies", parrafos: ["This website uses no tracking or advertising cookies.", "It only stores in your browser the language you choose and, when you switch language, the point of the page you were at, so the site works as you expect. You can delete it at any time from your browser settings."] },
    ],
  },
  proyectos: {
    titulo: "Projects",
    entrada: "My own products, websites for clients, research and the projects I learned with.",
    descripcion: "All of Yeray Garrido's projects: Bideplus (Bide+), Gasolinera+, Galdutakoak, Zalbi, YGArchive and more.",
    visitar: "Visit",
    codigo: "See the code",
  },
  comun: {
    volver: "Back to the journey",
    verCaso: "See the full case study",
    siguiente: "Next case study",
    escribir: "Write to me",
    funciones: "What it does",
    todosProyectos: "See all projects",
  },
  bideplus: {
    titulo: "Bideplus (Bide+)",
    ambito: "Mobility · Basque Country",
    entrada: "All the public transport in the Basque Country in one app: timetables, real time and routes.",
    descripcion: "Bideplus (Bide+): from a complaint at home to 16 Basque transport networks in one app, with real-time data and an openly published method.",
    funciones: [
      { etiqueta: "01 · Live at your stop", titulo: "When the next bus is due, in real time.", texto: "See upcoming departures from your stop right away: line, destination, live minutes and whether the vehicle is running early or late.", dato: "Live real-time stop arrivals" },
      { etiqueta: "02 · Your trip, live", titulo: "Follow the journey stop by stop.", texto: "Check where your vehicle is right now, which stops it has passed and how long is left until your destination.", dato: "Stop-by-stop live tracking" },
      { etiqueta: "03 · Timetables and line map", titulo: "The whole line, its stops and timetables.", texto: "Pick any line or stop to see its full route on the map, complete with official timetables and connections.", dato: "Open map from OpenStreetMap" },
      { etiqueta: "04 · Alerts for your favourites", titulo: "Service updates for your regular lines and stops.", texto: "Save your go-to stops and networks so operator alerts and schedule changes stay in one clean view.", dato: "Official operator alerts" },
    ],
    metodoTitulo: "The method, published",
    metodoTexto: "Bide+'s prediction and journey-planning methods are published open access on Zenodo, so anyone can read and check them.",
  },
  gasolinera: {
    titulo: "Gasolinera+",
    ambito: "Energy and vehicles · Spain · France · Portugal",
    entrada: "The cheapest petrol station near you, at today's official prices, and what your car really costs to run.",
    descripcion: "Gasolinera+: today's official fuel prices in Spain, France and Portugal, routes worked out on your phone and your car's real consumption. Free, with public code.",
    origenTitulo: "Born while Bide+ was growing",
    funciones: [
      { etiqueta: "01 · Cheapest nearby", titulo: "The cheapest petrol stations near you, at today's price.", texto: "List and map together with official daily prices filtered by fuel type, distance and opening hours.", dato: "Official prices every day" },
      { etiqueta: "02 · Route, where to stop", titulo: "Where to refuel along your trip.", texto: "Enter origin and destination, choose whether to avoid tolls and view the cheapest stations right on your route map.", dato: "With or without tolls" },
      { etiqueta: "03 · Your car, real consumption", titulo: "Your garage and true running costs on your phone.", texto: "Track your vehicles, fill-ups and real fuel consumption. Everything stays strictly on your own device.", dato: "Nothing leaves your phone" },
      { etiqueta: "04 · Record your trip", titulo: "Log your drives and keep track of every journey.", texto: "Record each trip to measure distance and real cost, with no account required and full local privacy.", dato: "Stored only on your device" },
    ],
    informesTitulo: "Monthly reports, open to all",
    informesTexto: "Every month Gasolinera+ publishes open reports on unleaded 95, diesel and other fuels: cheapest provinces and districts, brand savings, and the full historical archive.",
    informes: [
      { titulo: "Spain monthly fuel report", fuente: "Ministry data (MITECO)", enlace: "https://gasolineraplus.app/gasolineras/informe" },
      { titulo: "France monthly fuel report", fuente: "prix-carburants.gouv.fr", enlace: "https://gasolineraplus.app/fr/stations-service/rapport" },
      { titulo: "Portugal monthly fuel report", fuente: "DGEG Portugal", enlace: "https://gasolineraplus.app/pt/postos/relatorio" },
      { titulo: "Historical archive of average prices", fuente: "Monthly series", enlace: "https://gasolineraplus.app/gasolineras/informe/historico" },
    ],
  },
  galdutakoak: {
    titulo: "Galdutakoak",
    ambito: "CIFP Zornotza · Bermeo Town Hall · 2026",
    rol: "Java application and Docker",
    descripcion: "Galdutakoak: the Java application and Docker-based system for Bermeo Town Hall's lost property service, a first-year DAW challenge at CIFP Zornotza.",
    portada: "Cover of the Galdutakoak leaflet",
    presentacionTitulo: "The presentation",
    presentacionTexto: "The slides, in Basque, as we presented them.",
    diapos: [
      "Presentation cover: the Bermeo Town Hall application",
      "Architecture: four services orchestrated with Docker and the application's MVC pattern",
      "Eco-design results: 93, 96, 96 and 90 in Lighthouse",
      "The project's problems and difficulties, and how we solved them",
    ],
  },
};

const TEXTOS_CASOS: Record<Idioma, TextosCasos> = { es, eu, en };

export const C = TEXTOS_CASOS[IDIOMA];
