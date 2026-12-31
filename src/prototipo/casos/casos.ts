import { IDIOMA, type Idioma } from "../textos";

export type ClaveCaso = "plusa" | "bideplus" | "gasolinera-plus" | "galdutakoak" | "ygarchive";

export const ORDEN_CASOS: ClaveCaso[] = ["plusa", "bideplus", "gasolinera-plus", "ygarchive", "galdutakoak"];

export const COLORES_CASO: Record<ClaveCaso, string> = {
  plusa: "#0F0F12",
  bideplus: "#01573C",
  "gasolinera-plus": "#FF7A1A",
  ygarchive: "#0A0A0C",
  galdutakoak: "#0A0A0C",
};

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

export const rutaMedios = (idioma: Idioma = IDIOMA) => {
  if (idioma === "es") {
    return "/medios/";
  }
  return `/${idioma}/medios/`;
};

export const esRutaMedios = (ruta: string) => ruta.split("/").includes("medios");

export const rutaEtb = (idioma: Idioma = IDIOMA) => {
  if (idioma === "es") {
    return "/etb/";
  }
  return `/${idioma}/etb/`;
};

export const esRutaEtb = (ruta: string) => ruta.split("/").includes("etb");

export const claveDeRuta = (ruta: string): ClaveCaso => ORDEN_CASOS.find((clave) => ruta.split("/").includes(clave)) || "bideplus";

type Ficha = { etiqueta: string; titulo: string; texto: string; dato: string };

const es = {
  apoyo: { titulo: "Apóyame", cafe: "Invítame a un café", kofi: "Prefiero Ko-fi" },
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
  medios: {
    titulo: "Medios",
    entrada: "Prensa, televisión, podcasts, charlas y redes sociales donde ha salido mi trabajo.",
    descripcion: "Apariciones de Yeray Garrido en prensa, televisión y redes sociales: Sud Ouest, CIFP Zornotza y más.",
    todos: "Todos",
    filtro: "Filtrar por tipo",
  },
  etb: {
    titulo: "Hola, soy Yeray",
    descripcion: "Yeray Garrido, ingeniero de software de Bizkaia. Prueba Bide+ y Gasolinera+, dos apps gratuitas y sin anuncios.",
    antetitulo: "Si me has visto en ETB",
    h1: "Hola, soy Yeray.",
    entrada: "Soy ingeniero de software de Bizkaia y hago apps gratuitas, sin anuncios y sin rastreadores. Estas son las que puedes probar ahora mismo.",
    probar: "Pruébalas ahora",
    bideTexto: "Horarios y tiempo real de 16 redes de transporte público de Euskal Herria: autobús, metro, tren y tranvía.",
    bideBoton: "Abrir Bide+",
    gasTexto: "La gasolinera más barata cerca de ti, con los precios oficiales de España, Portugal y Francia.",
    gasBoton: "Abrir Gasolinera+",
    qr: "Escanéalo con el móvil",
    quien: "Quién soy",
    quienTexto: "Todo empezó con una queja en casa: la app oficial de Bizkaibus no me decía cuándo pasaba el siguiente autobús. Hice una que respondía en dos segundos, y de ahí salió Bide+. Después llegó Gasolinera+, y Plusa es la casa donde viven todas mis apps.",
    historia: "Leer mi historia completa",
    prensa: "He salido en",
    contacto: "¿Quieres hablar conmigo?",
    escribir: "Escríbeme",
  },
  comun: {
    volver: "Atrás",
    verCaso: "Ver el caso completo",
    siguiente: "Siguiente caso",
    escribir: "Escribirme",
    funciones: "Qué hace",
    todosProyectos: "Ver todos los proyectos",
    todosMedios: "Ver todos los medios",
  },
  plusa: {
    titulo: "Plusa",
    tituloPagina: "Plusa, la marca y el lanzador de mis apps",
    ambito: "Marca y ecosistema de apps · Euskal Herria",
    rol: "Marca y ecosistema de apps",
    entrada: "La casa común de la familia +: una marca, un lanzador móvil para llevar todos los servicios en un solo icono y un panel privado para gestionarlos.",
    descripcion: "Plusa: la marca, la web, el lanzador móvil y el panel privado que reúnen Bide+, Gasolinera+, Gastro+ y Gastro+ Business.",
    visitar: "Visitar plusa.es",
    marcaTitulo: "Por qué nace Plusa",
    marcaTexto1: "Cuando Bide+ y Gasolinera+ ya estaban en marcha junto a yeraygarrido.dev y YGArchive, hacía falta una casa común: una sola marca, las mismas reglas y un único lugar para cuidar de todas.",
    marcaTexto2: "El logo tiene cuatro piezas que forman un «+» en el centro — una por cada app de la familia (Bide+, Gasolinera+, Gastro+ y Gastro+ Business). Al abrir cualquier app, solo se enciende su pieza.",
    pilares: [
      { titulo: "Para todos", texto: "Letra grande, contraste alto y pantallas que se entienden a la primera." },
      { titulo: "Tus datos, en tu móvil", texto: "Sin anuncios, sin rastreadores y sin vender datos. Lo privado no sale de tu dispositivo." },
      { titulo: "Euskera primero", texto: "Cada producto nace en euskera y castellano, y suma francés o inglés donde hace falta." },
    ],
    movilTitulo: "Tus servicios y atajos en un solo icono",
    movilTexto: "Instalas Plusa en el móvil, eliges qué apps usas y guardas accesos directos a las pantallas que más miras. El botón central «+» te lleva a ellas en un toque.",
    funciones: [
      { etiqueta: "01 · Elige tus apps", titulo: "Solo lo que usas, y el logo responde.", texto: "Marcas las apps que quieres llevar (Bide+, Gasolinera+ y las próximas de la familia). En el logo superior solo se encienden tus piezas.", dato: "Logo dinámico" },
      { etiqueta: "02 · Atajos directos", titulo: "Directo a la pantalla que más miras.", texto: "Guarda accesos concretos — Favoritos, Avisos, ¿A dónde vas?, Bizkaibus+ o Mapa de precios — sin dar toques de más.", dato: "Accesos directos" },
      { etiqueta: "03 · Inicio a medida", titulo: "Todas tus apps en un solo sitio.", texto: "Tu pantalla principal muestra solo los servicios activos, en cuadrícula o lista, y puedes editarla cuando quieras.", dato: "Un solo icono" },
      { etiqueta: "04 · Botón central «+»", titulo: "Favoritos y mapa de precios en un toque.", texto: "Pulsa el «+» desde cualquier pantalla para saltar al instante a tu parada habitual o a la gasolinera más barata.", dato: "Acceso rápido" },
      { etiqueta: "05 · Idiomas y avisos", titulo: "Cuatro idiomas, sin crear cuenta.", texto: "Cambia al momento entre euskera, castellano, inglés y francés, actualiza sin perder tus ajustes o escríbeme directo.", dato: "EU · ES · EN · FR" },
      { etiqueta: "06 · Panel privado", titulo: "Gestión interna protegida desde el móvil.", texto: "Acceso privado en dos pasos para controlar incidencias, consultas y estado de cada servicio en cualquier momento.", dato: "Acceso protegido" },
    ] as Ficha[],
    panelTitulo: "Un panel privado para gobernar todas las apps",
    panelTexto: "Detrás de la web pública hay un panel único para ver visitas y estado en directo de cada app, responder consultas y organizar reuniones sin saltar entre herramientas.",
    capturas: [
      "Panel privado de Plusa con estado y tráfico en directo de todas las aplicaciones",
      "Lanzador de aplicaciones de Plusa en escritorio",
      "Web pública de Plusa con el logo de cuatro piezas y los principios de la marca",
    ],
  },
  bideplus: {
    titulo: "Bideplus (Bide+)",
    tituloPagina: "Bideplus, una app de Plusa",
    ambito: "Movilidad · Euskal Herria",
    entrada: "Todo el transporte público de Euskal Herria en una sola app: horarios, tiempo real y rutas.",
    descripcion: "Una queja en casa que se convirtió en Bideplus: 16 redes de transporte de Euskal Herria en una app gratuita, con tiempo real. La app está en bideplus.eus.",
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
    tituloPagina: "Gasolinera+, una app de Plusa",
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
    playEtiqueta: "Ya en Google Play",
    playTitulo: "Gasolinera+, ya también en Android.",
    playTexto: "La misma app, los mismos precios oficiales de cada día en España, Francia y Portugal y el mismo garaje privado sin cuenta, ya lista para instalar directamente desde Google Play.",
    playInsigniaSub: "Disponible en",
    playInsigniaTienda: "Google Play",
  },
  galdutakoak: {
    titulo: "Galdutakoak",
    tituloPagina: "Galdutakoak, objetos perdidos de Bermeo",
    ambito: "CIFP Zornotza · Ayuntamiento de Bermeo · 2026",
    rol: "Aplicación Java y Docker",
    descripcion: "Galdutakoak: la aplicación Java y el sistema con Docker para el servicio de objetos perdidos del Ayuntamiento de Bermeo, un reto de 1º de DAW en CIFP Zornotza.",
    portada: "Panel principal de la aplicación JavaFX de Galdutakoak para el Ayuntamiento de Bermeo",
    appTitulo: "La aplicación y el sistema",
    appTexto: "Aplicación de escritorio para el personal municipal, portal web bilingüe para la ciudadanía y puesta en marcha completa con un solo comando.",
    vistas: [
      { etiqueta: "01 · Aplicación de gestión", titulo: "Panel del personal municipal", texto: "23 pantallas y 9 módulos: inventario, altas, reclamaciones con coincidencias automáticas, entregas firmadas, auditoría y modo sin conexión.", dato: "23 pantallas · 9 módulos" },
      { etiqueta: "02 · Portal ciudadano", titulo: "Catálogo y reclamaciones online", texto: "Web pública en euskera y castellano para consultar objetos perdidos y abrir reclamaciones con accesibilidad cuidada y modo oscuro.", dato: "Euskera y castellano · Ecodiseño A+" },
      { etiqueta: "03 · Puesta en marcha", titulo: "Todo el sistema en un comando", texto: "Portal web, aplicación de escritorio accesible desde el navegador y base de datos compartida sincronizados y listos para arrancar sin instalación compleja.", dato: "4 servicios · 1 comando" },
    ],
    historiaTitulo: "El reto y el tríptico",
    tripticoAlt: [
      "Portada del tríptico de Galdutakoak",
      "Equipo y reparto del proyecto",
      "Portal web ciudadano en el tríptico",
      "Aplicación JavaFX en el tríptico",
      "Arquitectura Docker en el tríptico",
    ],
    presentacionTitulo: "La presentación",
    presentacionTexto: "Las diapositivas, en euskera, tal y como la presentamos.",
    diapos: [
      "Portada de la presentación: la aplicación del Ayuntamiento de Bermeo",
      "Arquitectura: cuatro servicios orquestados con Docker y el patrón MVC de la aplicación",
      "Resultados de ecodiseño: 93, 96, 96 y 90 en Lighthouse",
      "Problemas y dificultades del proyecto, y cómo los resolvimos",
    ],
  },
  ygarchive: {
    titulo: "YGArchive",
    tituloPagina: "YGArchive, mi archivo de fotografía",
    ambito: "Fotografía · Archivo personal · 2026",
    rol: "Web fotográfica propia",
    entrada: "Mi archivo fotográfico hecho desde cero: tira de negativo en escritorio y carrete vertical a pantalla completa en móvil.",
    descripcion: "YGArchive: el archivo fotográfico personal de Yeray Garrido, con recorrido horizontal en escritorio y experiencia vertical a pantalla completa en móvil.",
    visitar: "Visitar archive.yeraygarrido.dev",
    historiaTitulo: "Un archivo personal, no una plantilla",
    historiaTexto1: "La fotografía nació buscando calma fuera del ruido de la ciudad: fauna, naturaleza y calle guardadas en un sitio propio donde volver a cada recuerdo sin distracciones.",
    historiaTexto2: "Diseñé dos formas distintas de recorrerlo: en ordenador funciona como una mesa de luz horizontal; en móvil, como un carrete vertical a pantalla completa pensado para el pulgar.",
    pilares: [
      { titulo: "Dos experiencias reales", texto: "Tira de negativo y ficha de disparo en ordenador; visor vertical fluido pensado desde cero para móvil." },
      { titulo: "Carga rápida en alta calidad", texto: "Las fotos originales se preparan al subirlas para que cada galería abra al instante sin perder detalle." },
      { titulo: "Autoría cuidada", texto: "Cada fotografía descargada lleva una marca sutil y sus datos de autoría y disparo intactos." },
    ],
    movilTitulo: "En móvil, un carrete a pantalla completa",
    movilTexto: "Portada distinta en cada visita, deslizamiento vertical foto a foto con los datos de cámara y vista mosaico para saltar a cualquier imagen de la colección.",
    funciones: [
      { etiqueta: "01 · Portada viva", titulo: "Cada visita abre con una foto distinta.", texto: "Portada editorial sobre crema con una imagen aleatoria del archivo y acceso directo a las colecciones.", dato: "Portada aleatoria" },
      { etiqueta: "02 · Carrete vertical", titulo: "Desliza foto a foto a pantalla completa.", texto: "Recorrido vertical por colección con los ajustes de disparo en pantalla, me gusta, compartir y descarga.", dato: "Datos de cámara" },
      { etiqueta: "03 · Mosaico rápido", titulo: "Toda la colección de un vistazo.", texto: "Cuadrícula limpia con contador de favoritos para saltar al momento a cualquier fotografía.", dato: "Vista colección" },
    ] as Ficha[],
    escritorioTitulo: "En escritorio: tira de negativo, mosaico y ficha",
    escritorioTexto: "Recorrido horizontal por categorías, mosaico en blanco y negro, ficha individual con los datos del disparo y opción directa para pedir copias impresas.",
    capturas: [
      "Tira de negativo horizontal de YGArchive en escritorio",
      "Ficha individual de fotografía con datos de disparo, descarga y solicitud de impresión",
      "Vista mosaico en blanco y negro de la colección Fauna",
      "Página Sobre mí en YGArchive con retrato y cámara",
    ],
  },
};

type TextosCasos = typeof es;

const eu: TextosCasos = {
  apoyo: { titulo: "Lagundu nazazu", cafe: "Gonbidatu nazazu kafe batera", kofi: "Nahiago dut Ko-fi" },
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
  medios: {
    titulo: "Hedabideak",
    entrada: "Nire lana agertu den prentsa, telebista, podcast, hitzaldi eta sare sozialak.",
    descripcion: "Yeray Garridoren agerraldiak prentsan, telebistan eta sare sozialetan: Sud Ouest, CIFP Zornotza eta gehiago.",
    todos: "Guztiak",
    filtro: "Motaren arabera iragazi",
  },
  etb: {
    titulo: "Kaixo, Yeray naiz",
    descripcion: "Yeray Garrido, Bizkaiko software ingeniaria. Probatu Bide+ eta Gasolinera+, doako eta iragarkirik gabeko bi app.",
    antetitulo: "ETBn ikusi banauzu",
    h1: "Kaixo, Yeray naiz.",
    entrada: "Bizkaiko software ingeniaria naiz, eta doako app-ak egiten ditut, iragarkirik eta jarraitzailerik gabe. Hauek dira orain probatu ditzakezunak.",
    probar: "Probatu orain",
    bideTexto: "Euskal Herriko 16 garraio-sareren ordutegiak eta denbora erreala: autobusa, metroa, trena eta tranbia.",
    bideBoton: "Bide+ ireki",
    gasTexto: "Zure inguruko gasolindegirik merkeena, Espainiako, Portugalgo eta Frantziako prezio ofizialekin.",
    gasBoton: "Gasolinera+ ireki",
    qr: "Mugikorrarekin eskaneatu",
    quien: "Nor naiz",
    quienTexto: "Dena etxeko kexa batekin hasi zen: Bizkaibusen app ofizialak ez zidan esaten hurrengo autobusa noiz pasatzen zen. Bi segundotan erantzuten zuen bat egin nuen, eta handik atera zen Bide+. Gero Gasolinera+ etorri zen, eta Plusa nire app guztiak bizi diren etxea da.",
    historia: "Nire istorio osoa irakurri",
    prensa: "Hedabideetan agertu naiz",
    contacto: "Nirekin hitz egin nahi duzu?",
    escribir: "Idatzi iezadazu",
  },
  comun: {
    volver: "Atzera",
    verCaso: "Kasu osoa ikusi",
    siguiente: "Hurrengo kasua",
    escribir: "Idatzi niri",
    funciones: "Zer egiten duen",
    todosProyectos: "Proiektu guztiak ikusi",
    todosMedios: "Hedabide guztiak ikusi",
  },
  plusa: {
    titulo: "Plusa",
    tituloPagina: "Plusa, nire appen marka eta abiarazlea",
    ambito: "Marka eta app-ekosistema · Euskal Herria",
    rol: "Marka eta app-ekosistema",
    entrada: "+ familiaren etxe komuna: marka bat, zerbitzu guztiak ikono bakar batean eramateko mugikorreko abiarazlea eta dena kudeatzeko panel pribatua.",
    descripcion: "Plusa: Bide+, Gasolinera+, Gastro+ eta Gastro+ Business biltzen dituen marka, weba, mugikorreko abiarazlea eta kudeaketa-panel pribatua.",
    visitar: "plusa.es bisitatu",
    marcaTitulo: "Zergatik jaio zen Plusa",
    marcaTexto1: "Bide+ eta Gasolinera+ martxan zeudenean, yeraygarrido.dev eta YGArchiverekin batera, etxe komun bat behar zen: marka bakarra, arau berberak eta dena zaintzeko leku bakarra.",
    marcaTexto2: "Logoak erdian «+» bat osatzen duten lau pieza ditu — familiako app bakoitzeko bat (Bide+, Gasolinera+, Gastro+ eta Gastro+ Business). Edozein app irekitzean, dagokion pieza bakarrik pizten da.",
    pilares: [
      { titulo: "Denontzat", texto: "Letra handia, kontraste altua eta lehen aldian ulertzen diren pantailak." },
      { titulo: "Zure datuak, zurean", texto: "Iragarkirik gabe, jarraipen-tresnarik gabe eta daturik saldu gabe. Pribatua zure mugikorrean geratzen da." },
      { titulo: "Euskara lehenik", texto: "Produktu bakoitza euskaraz eta gaztelaniaz jaiotzen da, eta frantsesa edo ingelesa gehitzen du behar denean." },
    ],
    movilTitulo: "Zure zerbitzuak eta lasterbideak ikono bakarrean",
    movilTexto: "Plusa mugikorrean instalatzen duzu, erabiltzen dituzun appak aukeratzen dituzu eta gehien begiratzen dituzun pantailetara sarbide zuzenak gordetzen dituzu. Erdiko «+» botoiak ukitu bakarrean eramaten zaitu.",
    funciones: [
      { etiqueta: "01 · Aukeratu appak", titulo: "Erabiltzen duzuna bakarrik, eta logoak erantzuten du.", texto: "Eramango dituzun appak markatzen dituzu (Bide+, Gasolinera+ eta hurrengoak). Goiko logoan zure piezak bakarrik pizten dira.", dato: "Logo dinamikoa" },
      { etiqueta: "02 · Lasterbide zuzenak", titulo: "Zuzenean gehien begiratzen duzun pantailara.", texto: "Gorde sarbide zehatzak — Gogokoenak, Abisuak, Nora zoaz?, Bizkaibus+ edo Prezioen mapa — ukitu alferrikakorik gabe.", dato: "Sarbide zuzenak" },
      { etiqueta: "03 · Neurrira egindako hasiera", titulo: "Zure app guztiak leku bakarrean.", texto: "Hasierako pantailak aktibatutako zerbitzuak bakarrik erakusten ditu, sareta edo zerrenda moduan, nahi duzunean editatzeko.", dato: "Ikono bakarra" },
      { etiqueta: "04 · Erdiko «+» botoia", titulo: "Gogokoenak eta prezioen mapa ukitu bakarrean.", texto: "Sakatu «+» edozein pantailatik zure geltoki gogokoenera edo gasolindegirik merkeenera berehala salto egiteko.", dato: "Sarbide azkarra" },
      { etiqueta: "05 · Hizkuntzak eta abisuak", titulo: "Lau hizkuntza, konturik sortu gabe.", texto: "Aldatu berehala euskararen, gaztelaniaren, ingelesaren eta frantsesaren artean, eguneratu ezer galdu gabe edo idatzi zuzenean.", dato: "EU · ES · EN · FR" },
      { etiqueta: "06 · Panel pribatua", titulo: "Barne-kudeaketa babestua mugikorretik.", texto: "Bi urratseko sarbide pribatua gorabeherak, kontsultak eta zerbitzu bakoitzaren egoera edonoiz kontrolatzeko.", dato: "Sarbide babestua" },
    ],
    panelTitulo: "App guztiak kudeatzeko panel pribatu bat",
    panelTexto: "Web publikoaren atzean panel bakarra dago app bakoitzaren bisitak eta egoera zuzenean ikusteko, kontsultei erantzuteko eta bilerak antolatzeko.",
    capturas: [
      "Plusaren panel pribatua aplikazio guztien egoera eta zuzeneko trafikoarekin",
      "Plusaren mahaigaineko aplikazio-abiarazlea",
      "Plusaren web publikoa lau piezako logoarekin eta markaren printzipioekin",
    ],
  },
  bideplus: {
    titulo: "Bideplus (Bide+)",
    tituloPagina: "Bideplus, Plusaren aplikazioa",
    ambito: "Mugikortasuna · Euskal Herria",
    entrada: "Euskal Herriko garraio publiko osoa aplikazio bakarrean: ordutegiak, denbora errealean eta ibilbideak.",
    descripcion: "Etxeko kexa bat Bideplus bihurtu zen: Euskal Herriko 16 garraio-sare doako aplikazio batean, denbora errealean. Aplikazioa bideplus.eus-en dago.",
    funciones: [
      { etiqueta: "01 · Zure geltokian, zuzenean", titulo: "Hurrengo autobusa noiz datorren, denbora errealean.", texto: "Zure geltokiko hurrengo irteerak berehala ikusten dituzu: linea, helmuga, geratzen diren minutuak eta aurreratuta edo atzeratuta datorren.", dato: "Zure geltokiko datu erreala" },
      { etiqueta: "02 · Bidaia, zuzenean", titulo: "Jarraitu zure autobusa geltokiz geltoki.", texto: "Ikusi non dagoen ibilgailua orain bertan, zein geltoki pasatu dituen eta zenbat geratzen zaion zure helmugara iristeko.", dato: "Ibilbidea zuzenean eguneratua" },
      { etiqueta: "03 · Ordutegiak eta linea mapan", titulo: "Linea osoa, geltoki guztiak eta ordutegiak.", texto: "Aukeratu linea edo geltoki bat eta ikusi haren ibilbide osoa mapan, irteera-ordutegiekin eta beste sareekiko loturekin.", dato: "OpenStreetMap mapa irekia" },
      { etiqueta: "04 · Zure gogokoen abisuak", titulo: "Zure sare eta geltokietako gorabeherak, berehala.", texto: "Gorde zure geltoki eta linea gogokoenak eta jaso operadoreen abisuak eta aldaketak pantaila bakarrean.", dato: "Operadore bakoitzaren abisu ofizialak" },
    ],
    metodoTitulo: "Metodoa, argitaratuta",
    metodoTexto: "Bide+-en iragarpen eta ibilbide metodoak Zenodon daude argitaratuta, irekian, edonork irakurri eta egiaztatu ahal izateko.",
  },
  gasolinera: {
    titulo: "Gasolinera+",
    tituloPagina: "Gasolinera+, Plusaren aplikazioa",
    ambito: "Energia eta ibilgailua · Espainia · Frantzia · Portugal",
    entrada: "Zure ondoko gasolindegirik merkeena, gaurko prezio ofizialekin, eta zure autoak benetan zenbat gastatzen duen.",
    descripcion: "Gasolinera+: gaurko prezio ofizialak Espainian, Frantzian eta Portugalen, ibilbideak mugikorrean eta zure autoaren benetako kontsumoa. Doan eta kode publikoarekin.",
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
    playEtiqueta: "Dagoeneko Google Playn",
    playTitulo: "Gasolinera+, dagoeneko Androiden ere bai.",
    playTexto: "Aplikazio bera, Espainia, Frantzia eta Portugalgo eguneko prezio ofizial berberak eta konturik gabeko garaje pribatua, dagoeneko Google Playtik zuzenean instalatzeko prest.",
    playInsigniaSub: "Eskuragarri hemen:",
    playInsigniaTienda: "Google Play",
  },
  galdutakoak: {
    titulo: "Galdutakoak",
    tituloPagina: "Galdutakoak, Bermeoko galdutako objektuak",
    ambito: "CIFP Zornotza · Bermeoko Udala · 2026",
    rol: "Java aplikazioa eta Docker",
    descripcion: "Galdutakoak: Java aplikazioa eta Dockerrekin muntatutako sistema Bermeoko Udalaren galdutako objektuen zerbitzurako, CIFP Zornotzako DAWko 1. mailako erronka.",
    portada: "Bermeoko Udalarentzako Galdutakoak JavaFX aplikazioaren panel nagusia",
    appTitulo: "Aplikazioa eta sistema",
    appTexto: "Udaleko langileentzako mahaigaineko aplikazioa, herritarrentzako web atari elebiduna eta komando bakarrean martxan jartzen den sistema osoa.",
    vistas: [
      { etiqueta: "01 · Kudeaketa aplikazioa", titulo: "Udaleko langileen panela", texto: "23 pantaila eta 9 modulu: inbentarioa, erregistroa, bat-etortze automatikoak dituzten erreklamazioak, emanaldi sinatuak, auditoria eta offline modua.", dato: "23 pantaila · 9 modulu" },
      { etiqueta: "02 · Herritarren ataria", titulo: "Katalogoa eta erreklamazioak online", texto: "Euskarazko eta gaztelaniazko web publikoa galdutako objektuak kontsultatzeko eta erreklamazioak irekitzeko, modu ilunarekin eta irisgarritasun zainduarekin.", dato: "Euskara eta gaztelania · Ekodiseinua A+" },
      { etiqueta: "03 · Hedapena", titulo: "Sistema osoa komando bakarrean", texto: "Web ataria, nabigatzailetik irekitzen den mahaigaineko aplikazioa eta datu-base partekatua batera sinkronizatuta, instalazio konplexurik gabe.", dato: "4 zerbitzu · Komando bakarra" },
    ],
    historiaTitulo: "Erronka eta triptikoa",
    tripticoAlt: [
      "Galdutakoak triptikoaren azala",
      "Taldea eta lan banaketa",
      "Herritarren web ataria triptikoan",
      "JavaFX aplikazioa triptikoan",
      "Docker arkitektura triptikoan",
    ],
    presentacionTitulo: "Aurkezpena",
    presentacionTexto: "Diapositibak, euskaraz, aurkeztu genituen bezala.",
    diapos: [
      "Aurkezpenaren azala: Bermeoko Udalaren aplikazioa",
      "Arkitektura: Dockerrekin orkestratutako lau zerbitzu eta aplikazioaren MVC patroia",
      "Ekodiseinuaren emaitzak: 93, 96, 96 eta 90 Lighthousen",
      "Proiektuaren arazoak eta zailtasunak, eta nola konpondu genituen",
    ],
  },
  ygarchive: {
    titulo: "YGArchive",
    tituloPagina: "YGArchive, nire argazki-artxiboa",
    ambito: "Argazkilaritza · Artxibo pertsonala · 2026",
    rol: "Argazki-web propioa",
    entrada: "Hutsetik egindako nire argazki-artxiboa: negatibo-zerrenda mahaigainean eta pantaila osoko erroilu bertikala mugikorrean.",
    descripcion: "YGArchive: Yeray Garridoren argazki-artxibo pertsonala, mahaigaineko ibilbide horizontalarekin eta mugikorreko pantaila osoko ikuspegi bertikalarekin.",
    visitar: "archive.yeraygarrido.dev bisitatu",
    historiaTitulo: "Artxibo pertsonal bat, ez txantiloi bat",
    historiaTexto1: "Argazkilaritza hiriaren zaratatik kanpo lasaitasuna bilatzetik jaio zen: fauna, natura eta kalea leku propio batean gordeta, oroitzapen bakoitzera distrakziorik gabe itzultzeko.",
    historiaTexto2: "Bi modu desberdin diseinatu nituen arakatzeko: ordenagailuan argi-mahai horizontal baten moduan; mugikorrean, hatz lodirako pentsatutako pantaila osoko erroilu bertikal baten moduan.",
    pilares: [
      { titulo: "Bi esperientzia erreal", texto: "Negatibo-zerrenda eta tiro-fitxa ordenagailuan; mugikorrerako hutsetik egindako bisore bertikal arina." },
      { titulo: "Karga azkarra kalitate handian", texto: "Argazkiak igotzean prestatzen dira galeria bakoitza berehala ireki dadin xehetasunik galdu gabe." },
      { titulo: "Egiletza zaindua", texto: "Deskargatutako argazki bakoitzak marka leuna eta egiletza zein tiro datuak gordetzen ditu." },
    ],
    movilTitulo: "Mugikorrean, pantaila osoko erroilua",
    movilTexto: "Bisita bakoitzean azal desberdina, argazkiz argazki irristaketa bertikala kameraren datuekin eta bildumako edozein irudira salto egiteko mosaikoa.",
    funciones: [
      { etiqueta: "01 · Azal bizia", titulo: "Bisita bakoitza argazki berri batekin irekitzen da.", texto: "Krema koloreko azal editoriala artxiboko ausazko argazki batekin eta bildumetara sarbide zuzenarekin.", dato: "Ausazko azala" },
      { etiqueta: "02 · Erroilu bertikala", titulo: "Irristatu argazkiz argazki pantaila osoan.", texto: "Bildumaka ibilbide bertikala kameraren ezarpenekin, atsegin dut, partekatu eta deskargarekin.", dato: "Kameraren datuak" },
      { etiqueta: "03 · Mosaiko azkarra", titulo: "Bilduma osoa begirada batean.", texto: "Sareta garbia gogokoen kontagailuarekin edozein argazkira berehala joateko.", dato: "Bilduma ikuspegia" },
    ],
    escritorioTitulo: "Mahaigainean: negatibo-zerrenda, mosaikoa eta fitxa",
    escritorioTexto: "Kategoriaka ibilbide horizontala, zuri-beltzeko mosaikoa, tiroaren datuak dituen fitxa indibiduala eta kopia inprimatuak eskatzeko aukera zuzena.",
    capturas: [
      "YGArchiveren negatibo-zerrenda horizontala mahaigainean",
      "Argazki-fitxa indibiduala tiro-datuekin, deskargarekin eta inprimatzeko eskaerarekin",
      "Fauna bildumaren zuri-beltzeko mosaiko ikuspegia",
      "Niri buruz orria YGArchiven, erretratua eta kamerarekin",
    ],
  },
};

const en: TextosCasos = {
  apoyo: { titulo: "Support me", cafe: "Buy me a coffee", kofi: "I prefer Ko-fi" },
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
  medios: {
    titulo: "Media",
    entrada: "Press, television, podcasts, talks and social media where my work has appeared.",
    descripcion: "Yeray Garrido's appearances in press, TV and social media: Sud Ouest, CIFP Zornotza and more.",
    todos: "All",
    filtro: "Filter by type",
  },
  etb: {
    titulo: "Hi, I'm Yeray",
    descripcion: "Yeray Garrido, software engineer from Biscay. Try Bide+ and Gasolinera+, two free apps with no ads.",
    antetitulo: "If you saw me on ETB",
    h1: "Hi, I'm Yeray.",
    entrada: "I'm a software engineer from Biscay and I make free apps with no ads and no trackers. These are the ones you can try right now.",
    probar: "Try them now",
    bideTexto: "Timetables and live times for 16 public transport networks in the Basque Country: bus, metro, train and tram.",
    bideBoton: "Open Bide+",
    gasTexto: "The cheapest petrol station near you, with official prices from Spain, Portugal and France.",
    gasBoton: "Open Gasolinera+",
    qr: "Scan it with your phone",
    quien: "Who I am",
    quienTexto: "It all started with a complaint at home: the official Bizkaibus app didn't tell me when the next bus was coming. I built one that answered in two seconds, and Bide+ came out of that. Then came Gasolinera+, and Plusa is the home where all my apps live.",
    historia: "Read my full story",
    prensa: "I've been in",
    contacto: "Want to talk to me?",
    escribir: "Write to me",
  },
  comun: {
    volver: "Back",
    verCaso: "See the full case study",
    siguiente: "Next case study",
    escribir: "Write to me",
    funciones: "What it does",
    todosProyectos: "See all projects",
    todosMedios: "See all media",
  },
  plusa: {
    titulo: "Plusa",
    tituloPagina: "Plusa, the brand and launcher for my apps",
    ambito: "App brand & ecosystem · Basque Country",
    rol: "App brand & ecosystem",
    entrada: "The common home for the + family: one brand, a mobile launcher keeping every service inside a single icon, and a private dashboard to run them all.",
    descripcion: "Plusa: the brand, website, mobile launcher and private dashboard uniting Bide+, Gasolinera+, Gastro+ and Gastro+ Business.",
    visitar: "Visit plusa.es",
    marcaTitulo: "Why Plusa exists",
    marcaTexto1: "Once Bide+ and Gasolinera+ were live alongside yeraygarrido.dev and YGArchive, they needed a common home: one brand, shared principles and one place to look after them all.",
    marcaTexto2: "The emblem has four pieces forming a «+» at the centre — one for each app in the family (Bide+, Gasolinera+, Gastro+ and Gastro+ Business). Opening any app lights up only its piece.",
    pilares: [
      { titulo: "For everyone", texto: "Large type, high contrast and screens that make sense on the very first try." },
      { titulo: "Your data stays yours", texto: "No ads, no trackers and zero data selling. Private data never leaves your phone." },
      { titulo: "Basque first", texto: "Every product is built in Basque and Spanish from day one, adding French or English where needed." },
    ],
    movilTitulo: "Your services and shortcuts in one icon",
    movilTexto: "Install Plusa on your phone, choose which apps you use and pin shortcuts to the screens you check most. The central «+» opens them in a single tap.",
    funciones: [
      { etiqueta: "01 · Pick your apps", titulo: "Only what you use, and the logo responds.", texto: "Select the apps you want to carry (Bide+, Gasolinera+ and upcoming releases). The header logo lights up only your chosen pieces.", dato: "Dynamic logo" },
      { etiqueta: "02 · Direct shortcuts", titulo: "Straight to the screen you check most.", texto: "Pin deep shortcuts — Favourites, Alerts, Where to?, Bizkaibus+ or Price map — so you never waste a tap.", dato: "Direct shortcuts" },
      { etiqueta: "03 · Custom home", titulo: "All your apps in one place.", texto: "Your home screen shows only the services you enabled, in grid or list view, editable anytime.", dato: "Single icon" },
      { etiqueta: "04 · Central «+» button", titulo: "Favourites and price map in one tap.", texto: "Tap «+» from any screen to jump straight to your regular bus stop or the cheapest nearby fuel station.", dato: "Quick access" },
      { etiqueta: "05 · Languages & updates", titulo: "Four languages, no account needed.", texto: "Switch instantly between Basque, Spanish, English and French, update without losing your setup or message me directly.", dato: "EU · ES · EN · FR" },
      { etiqueta: "06 · Private portal", titulo: "Protected management on the go.", texto: "Two-step private access to monitor status, enquiries and operations across every service from your phone.", dato: "Protected access" },
    ],
    panelTitulo: "One private dashboard to run every app",
    panelTexto: "Behind the public site lives a single dashboard to monitor live visits and uptime across every app, answer enquiries and manage bookings in one place.",
    capturas: [
      "Plusa private dashboard with live status and traffic across every app",
      "Plusa desktop app launcher",
      "Plusa public website with the four-piece emblem and brand principles",
    ],
  },
  bideplus: {
    titulo: "Bideplus (Bide+)",
    tituloPagina: "Bideplus, an app by Plusa",
    ambito: "Mobility · Basque Country",
    entrada: "All the public transport in the Basque Country in one app: timetables, real time and routes.",
    descripcion: "A complaint at home that became Bideplus: 16 Basque transport networks in one free app, with real-time data. The app lives at bideplus.eus.",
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
    tituloPagina: "Gasolinera+, an app by Plusa",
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
    playEtiqueta: "Now on Google Play",
    playTitulo: "Gasolinera+, now on Android too.",
    playTexto: "The same fast app, today's official fuel prices across Spain, France and Portugal, and your private on-device garage — now ready to install straight from Google Play.",
    playInsigniaSub: "Get it on",
    playInsigniaTienda: "Google Play",
  },
  galdutakoak: {
    titulo: "Galdutakoak",
    tituloPagina: "Galdutakoak, lost property for Bermeo",
    ambito: "CIFP Zornotza · Bermeo Town Hall · 2026",
    rol: "Java application and Docker",
    descripcion: "Galdutakoak: the Java application and Docker-based system for Bermeo Town Hall's lost property service, a first-year DAW challenge at CIFP Zornotza.",
    portada: "Main dashboard of the Galdutakoak JavaFX application for Bermeo Town Hall",
    appTitulo: "The application and the system",
    appTexto: "A desktop app for council staff, a bilingual public web portal for citizens and a complete system that spins up with a single command.",
    vistas: [
      { etiqueta: "01 · Management app", titulo: "Council staff dashboard", texto: "23 screens and 9 modules: inventory, item logging, automatic claim matching, signed handovers, audit trail and offline mode.", dato: "23 screens · 9 modules" },
      { etiqueta: "02 · Citizen web portal", titulo: "Public catalogue & online claims", texto: "Bilingual Basque/Spanish website to browse lost items and file claims online with accessible markup and dark mode.", dato: "Basque & Spanish · Eco A+" },
      { etiqueta: "03 · Deployment", titulo: "The whole system in one command", texto: "Public web portal, desktop app accessible straight from the browser and shared database synced together with zero complex setup.", dato: "4 services · 1 command" },
    ],
    historiaTitulo: "The challenge and leaflet",
    tripticoAlt: [
      "Cover of the Galdutakoak leaflet",
      "Team and split of responsibilities",
      "Citizen web portal panel in the leaflet",
      "JavaFX application panel in the leaflet",
      "Docker architecture panel in the leaflet",
    ],
    presentacionTitulo: "The presentation",
    presentacionTexto: "The slides, in Basque, as we presented them.",
    diapos: [
      "Presentation cover: the Bermeo Town Hall application",
      "Architecture: four services orchestrated with Docker and the application's MVC pattern",
      "Eco-design results: 93, 96, 96 and 90 in Lighthouse",
      "The project's problems and difficulties, and how we solved them",
    ],
  },
  ygarchive: {
    titulo: "YGArchive",
    tituloPagina: "YGArchive, my photography archive",
    ambito: "Photography · Personal archive · 2026",
    rol: "Personal photography website",
    entrada: "My personal photography archive built from scratch: a horizontal filmstrip on desktop and a full-screen vertical reel on mobile.",
    descripcion: "YGArchive: Yeray Garrido's personal photography archive, with a horizontal desktop filmstrip and a full-screen vertical mobile experience.",
    visitar: "Visit archive.yeraygarrido.dev",
    historiaTitulo: "A personal archive, not a template",
    historiaTexto1: "Photography started as a search for calm away from city noise: wildlife, nature and street moments kept in a quiet place of their own.",
    historiaTexto2: "I designed two distinct ways to browse it: a horizontal light-table filmstrip on desktop, and a full-screen vertical reel built for one-handed browsing on mobile.",
    pilares: [
      { titulo: "Two tailored experiences", texto: "Horizontal filmstrip and shooting sheet on desktop; a fluid vertical viewer crafted for mobile." },
      { titulo: "Fast high-res browsing", texto: "Photos are prepared on upload so every gallery opens immediately without losing detail." },
      { titulo: "Authorship preserved", texto: "Every downloaded photo carries a subtle author mark along with its camera and authorship details." },
    ],
    movilTitulo: "On mobile, a full-screen photo reel",
    movilTexto: "A fresh cover on every visit, smooth vertical swiping with shooting settings on screen, and a fast mosaic to jump to any photograph in the collection.",
    funciones: [
      { etiqueta: "01 · Living cover", titulo: "Every visit opens with a new frame.", texto: "Warm editorial cover featuring a random photo from the archive and direct entry into the collections.", dato: "Random cover" },
      { etiqueta: "02 · Vertical reel", titulo: "Swipe frame by frame in full screen.", texto: "Smooth vertical browsing by collection with camera settings on screen, likes, share and download.", dato: "Camera details" },
      { etiqueta: "03 · Quick mosaic", titulo: "The whole collection at a glance.", texto: "Clean grid with favourite counts to jump straight to any photograph.", dato: "Collection view" },
    ],
    escritorioTitulo: "On desktop: filmstrip, mosaic and detail view",
    escritorioTexto: "Horizontal browsing by category, monochrome contact-sheet mosaics, individual photo sheets with camera settings and direct print requests.",
    capturas: [
      "YGArchive horizontal desktop filmstrip",
      "Individual photograph sheet with shooting details, download and print request",
      "Monochrome mosaic grid of the Wildlife collection",
      "About page on YGArchive with portrait and camera",
    ],
  },
};

const TEXTOS_CASOS: Record<Idioma, TextosCasos> = { es, eu, en };

export const C = TEXTOS_CASOS[IDIOMA];
