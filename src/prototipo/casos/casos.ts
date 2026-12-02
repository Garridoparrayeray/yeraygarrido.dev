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
    volver: "Atrás",
    verCaso: "Ver el caso completo",
    siguiente: "Siguiente caso",
    escribir: "Escribirme",
    funciones: "Qué hace",
    todosProyectos: "Ver todos los proyectos",
  },
  plusa: {
    titulo: "Plusa",
    ambito: "Marca y ecosistema de apps · Euskal Herria",
    rol: "Marca y ecosistema de apps",
    entrada: "La casa común de la familia +: una marca, un lanzador móvil para llevar todos los servicios en un solo icono y un panel privado para gobernarlos.",
    descripcion: "Plusa: la marca, la web, el lanzador móvil instalable y el panel privado de operaciones que reúnen Bide+, Gasolinera+, Gastro+ y Gastro+ Business.",
    visitar: "Visitar plusa.es",
    marcaTitulo: "Por qué nace la marca y el logo de cuatro piezas",
    marcaTexto1: "Plusa no salió de un plan de empresa. Cuando Bide+ y Gasolinera+ ya estaban en marcha junto a yeraygarrido.dev y YGArchive, hacía falta una casa común: una sola marca, las mismas reglas y un panel privado para cuidar de todas sin hacer dos veces el mismo trabajo.",
    marcaTexto2: "El símbolo empezó siendo un «+» color arena, pero se quedaba corto. Tras varias iteraciones quedaron cuatro piezas que forman un «+» en el centro — una por cada app de la familia (Bide+, Gasolinera+, Gastro+ y Gastro+ Business). Cuando abres cualquier app, solo se enciende su pieza.",
    pilares: [
      { titulo: "Para todos", texto: "Letra grande, contraste alto y pantallas pensadas para entenderse a la primera sin tutoriales." },
      { titulo: "Tus datos, en tu dispositivo", texto: "Sin anuncios, sin rastreadores y sin vender datos. Lo sensible se queda siempre en tu móvil." },
      { titulo: "Euskera primero", texto: "Cada producto nace en euskera y castellano (y en francés e inglés cuando el territorio lo pide), no traducido al final." },
    ],
    movilTitulo: "La app de Plusa en el móvil: tus servicios y atajos a medida",
    movilTexto: "Plusa se instala en el móvil como aplicación web (PWA) para llevar toda la familia + en un único icono. Eliges qué apps usas, configuras accesos directos a las pantallas que más miras y el botón central «+» te lleva a ellas en un toque.",
    funciones: [
      { etiqueta: "01 · Elige qué apps usas", titulo: "Solo las apps que necesitas, y el logo responde.", texto: "En el primer paso tocas las apps que vas a usar (Bide+, Gasolinera+, y próximamente Gastro+ y Gastro+ Business). Arriba, en el logo de Plusa, solo se encienden las piezas de las que has elegido.", dato: "Logo dinámico · A tu medida" },
      { etiqueta: "02 · Elige tus atajos directos", titulo: "Directo a la pantalla que más consultas.", texto: "Escoge accesos concretos dentro de cada app — Tus favoritos, Avisos, ¿A dónde vas?, Mapa de la red, Bizkaibus+ o Mapa de precios — para no dar ni un toque de más.", dato: "Accesos profundos por servicio" },
      { etiqueta: "03 · Tu inicio personalizado", titulo: "Todas tus apps en un solo icono.", texto: "Tu pantalla principal reúne únicamente los servicios que has activado, con vista en cuadrícula o lista y botón de editar cuando quieras cambiar algo.", dato: "PWA instalable · Un solo icono" },
      { etiqueta: "04 · El botón «+» y Tus atajos", titulo: "Tus favoritos y el mapa de precios, en un toque.", texto: "Desde la barra inferior, pulsar el «+» central despliega Tus atajos para saltar al instante a tu parada favorita o a las gasolineras más baratas cerca de ti.", dato: "Cajón rápido desde cualquier vista" },
      { etiqueta: "05 · Idiomas y actualizaciones", titulo: "Cuatro idiomas y actualización sin perder nada.", texto: "Cambia al instante entre euskera, castellano, inglés y francés, descarga la última versión de Plusa manteniendo tus apps y atajos intactos o escríbeme directo.", dato: "EU · ES · EN · FR · Sin cuenta" },
      { etiqueta: "06 · Portal privado con 2FA", titulo: "Acceso protegido con contraseña y Google Authenticator.", texto: "Entrada blindada con verificación en dos pasos (código TOTP de 6 cifras) para gestionar todo el ecosistema desde el móvil.", dato: "2FA · Google Authenticator" },
    ] as Ficha[],
    panelTitulo: "Gestión de las aplicaciones de Plusa",
    panelTexto: "Detrás de la web pública vive un panel privado y modular para gestionar toda la familia desde un solo sitio: seguir el estado de cada app, atender consultas, organizar reuniones y sumar nuevos módulos a medida que crecen los productos.",
    capturas: [
      "Panel de control privado de Plusa con tráfico en vivo de Vercel, monitores 4/4 y listado de aplicaciones",
      "Lanzador de aplicaciones de Plusa en escritorio con acceso directo a toda la familia +",
      "Web pública de Plusa en escritorio con el logo de cuatro piezas y los principios de la marca",
    ],
    stackTitulo: "Qué hemos usado por dentro",
    stackTexto: "Una base compartida y ligera para que añadir una app o un idioma nuevo nunca obligue a reescribir lo anterior.",
    stack: [
      { que: "Backend y API compartida", como: "PHP 8 con tipado estricto y base de datos SQL relacional para consultas, agenda pública, auditoría, monitores y el endpoint de métricas en vivo de 30 días." },
      { que: "Seguridad y operaciones", como: "Acceso al portal con 2FA (Google Authenticator TOTP), control de roles y permisos, registro auditable e integración en vivo con la API de Vercel y GitHub." },
      { que: "Frontend, diseño y PWA", como: "HTML semántico, CSS propio de alto contraste, JavaScript modular sin dependencias pesadas, cuatro idiomas nativos y manifiesto PWA instalable." },
      { que: "Widgets embebibles", como: "El calendario de reservas (PlusaCalendar) y las métricas de uso en directo se sirven desde Plusa y se integran directamente en yeraygarrido.dev." },
    ],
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
    playEtiqueta: "Próximamente en Google Play",
    playTitulo: "Gasolinera+, muy pronto también en Android.",
    playTexto: "La misma app, los mismos precios oficiales de cada día en España, Francia y Portugal y el mismo garaje privado sin cuenta, pronto lista para instalar directamente desde Google Play.",
    playInsigniaSub: "Próximamente en",
    playInsigniaTienda: "Google Play",
  },
  galdutakoak: {
    titulo: "Galdutakoak",
    ambito: "CIFP Zornotza · Ayuntamiento de Bermeo · 2026",
    rol: "Aplicación Java y Docker",
    descripcion: "Galdutakoak: la aplicación Java y el sistema con Docker para el servicio de objetos perdidos del Ayuntamiento de Bermeo, un reto de 1º de DAW en CIFP Zornotza.",
    portada: "Panel principal de la aplicación JavaFX de Galdutakoak para el Ayuntamiento de Bermeo",
    appTitulo: "La aplicación y el sistema",
    appTexto: "Aplicación de escritorio en JavaFX para el personal municipal, portal web bilingüe para la ciudadanía, modelo relacional en MariaDB y despliegue completo en Docker.",
    vistas: [
      { etiqueta: "01 · Aplicación JavaFX", titulo: "Panel de gestión municipal", texto: "23 pantallas y 9 módulos: inventario, altas, reclamaciones con coincidencias, entregas firmadas, auditoría y modo sin conexión.", dato: "JavaFX · MVC + DAO" },
      { etiqueta: "02 · Portal ciudadano", titulo: "Catálogo y reclamaciones online", texto: "Web pública en euskera y castellano para consultar objetos perdidos y abrir reclamaciones con accesibilidad cuidada y modo oscuro.", dato: "XML / XSLT · Ecodiseño A+" },
      { etiqueta: "03 · Base de datos", titulo: "Modelo relacional compartido", texto: "Esquema diseñado para artículos, ubicaciones, roles, personal, reclamaciones, entregas, movimientos y notificaciones automáticas.", dato: "MariaDB · BCrypt" },
      { etiqueta: "04 · Arquitectura", titulo: "Cuatro servicios en un comando", texto: "Portal web en Nginx, app JavaFX accesible vía noVNC, MariaDB y Adminer compartiendo volumen de datos XML e imágenes.", dato: "Docker Compose" },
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
    ambito: "Fotografía · Archivo personal · 2026",
    rol: "Web fotográfica a medida",
    entrada: "Mi archivo fotográfico construido desde cero: tira de negativo y visor técnico en escritorio, flujo vertical tipo Reels en móvil y procesado de imágenes propio.",
    descripcion: "YGArchive: el portfolio y archivo fotográfico de Yeray Garrido, con tira de negativo en escritorio, formato tipo Reels en móvil, miniaturas con Imagick y metadatos IPTC.",
    visitar: "Visitar archive.yeraygarrido.dev",
    historiaTitulo: "Un archivo personal, no una plantilla de galería",
    historiaTexto1: "La fotografía nació del ruido de la ciudad y las ganas de calma: esperar el momento en naturaleza, fauna o calle y poder volver a cada recuerdo cuando quiera. Ninguna galería genérica encajaba con cómo quería enseñarlo.",
    historiaTexto2: "Diseñé dos experiencias distintas con la misma identidad crema y noche: en ordenador, una tira de negativo horizontal que invita a mirar sin prisas; en móvil, un visor vertical tipo Reels con gesto táctil, datos de disparo y mosaico por colecciones.",
    pilares: [
      { titulo: "Dos experiencias reales", texto: "Tira de negativo y ficha EXIF en ordenador; flujo móvil independiente tipo Reels pensado desde cero para el pulgar." },
      { titulo: "Miniaturas al subir", texto: "Las fotos de 6.000 px agotaban el hosting al procesarlas al vuelo. Con Imagick se generan una sola vez desde el panel." },
      { titulo: "Autoría en cada archivo", texto: "Cada descarga incrusta marca de agua sutil y metadatos IPTC con la autoría y el copyright dentro del propio archivo." },
    ],
    movilTitulo: "En el móvil, un carrete a pantalla completa",
    movilTexto: "Un flujo móvil construido a mano sin frameworks: portada editorial con foto aleatoria, visor vertical tipo Reels con deslizamiento fluido, metadatos de cámara y mosaico rápido por colección.",
    funciones: [
      { etiqueta: "01 · Portada aleatoria", titulo: "Cada entrada abre con una fotografía distinta.", texto: "Estética editorial sobre papel crema con una foto seleccionada del archivo, fecha actual y acceso directo a las colecciones.", dato: "Portada viva · Sin recargas" },
      { etiqueta: "02 · Visor tipo Reels", titulo: "Desliza foto a foto a pantalla completa.", texto: "Swipe vertical fluido por categoría, apertura y parámetros de disparo en pantalla, me gusta, compartir y descarga directa con marca de autor.", dato: "Swipe vertical · Datos EXIF" },
      { etiqueta: "03 · Lupa y mosaico", titulo: "Toda la colección de un vistazo.", texto: "Cuadrícula limpia de miniaturas preprocesadas con contador de favoritos y salto instantáneo a cualquier fotografía.", dato: "Miniaturas Imagick · Carga instantánea" },
    ] as Ficha[],
    escritorioTitulo: "En escritorio: tira de negativo, mosaico y ficha técnica",
    escritorioTexto: "En pantallas grandes el archivo respira como una mesa de luz: recorrido horizontal por categorías, vista mosaico en blanco y negro, ficha individual con los datos EXIF de la cámara (ISO, apertura, obturación, focal) y solicitud de impresión.",
    capturas: [
      "Tira de negativo horizontal de YGArchive en escritorio recorriendo categorías como Fauna y Otros",
      "Ficha individual de fotografía en YGArchive con datos EXIF de la Nikon D3200, descarga con marca de autor y solicitud de impresión",
      "Vista mosaico en blanco y negro de la colección Fauna en YGArchive",
      "Página editorial Sobre mí en YGArchive con retrato de Yeray Garrido y su cámara Nikon",
    ],
    stackTitulo: "Cómo está construido por dentro",
    stackTexto: "Código nativo y ligero pensado para servir fotografía en alta resolución desde un hosting compartido sin caídas ni tiempos de espera.",
    stack: [
      { que: "Backend PHP 8 y MySQL", como: "Arquitectura propia limpia (Core y Models) con panel privado de administración para subir series, gestionar categorías y moderar favoritos." },
      { que: "Procesado con Imagick", como: "Decodificación con muestreo reducido y generación de miniaturas en el momento de la subida, evitando picos de memoria ante visitas concurrentes." },
      { que: "Metadatos IPTC y marca de autor", como: "Incrustación automática de autoría y copyright en la cabecera IPTC de cada fotografía descargada, junto con la lectura automática de EXIF." },
      { que: "Frontend nativo sin frameworks", como: "HTML semántico, CSS editorial con paleta crema y carbón, y JavaScript modular independiente para escritorio y móvil." },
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
    volver: "Atzera",
    verCaso: "Kasu osoa ikusi",
    siguiente: "Hurrengo kasua",
    escribir: "Idatzi niri",
    funciones: "Zer egiten duen",
    todosProyectos: "Proiektu guztiak ikusi",
  },
  plusa: {
    titulo: "Plusa",
    ambito: "Marka eta app-ekosistema · Euskal Herria",
    rol: "Marka eta app-ekosistema",
    entrada: "+ familiaren etxe komuna: marka bat, zerbitzu guztiak ikono bakar batean eramateko mugikorreko abiarazlea eta dena gobernatzeko panel pribatua.",
    descripcion: "Plusa: Bide+, Gasolinera+, Gastro+ eta Gastro+ Business biltzen dituen marka, weba, mugikorreko abiarazlea eta kudeaketa-panel pribatua.",
    visitar: "plusa.es bisitatu",
    marcaTitulo: "Zergatik jaio zen marka eta lau piezako logoa",
    marcaTexto1: "Plusa ez zen enpresa-plan batetik sortu. Bide+ eta Gasolinera+ martxan zeudenean, yeraygarrido.dev eta YGArchiverekin batera, etxe komun bat behar zen: marka bakarra, arau berberak eta panel pribatu bat lan bera birritan ez egiteko.",
    marcaTexto2: "Hasieran harea koloreko «+» sinple bat zen, baina motz geratu zen. Hainbat saiakeraren ondoren, erdian «+» bat osatzen duten lau pieza geratu ziren — familiako app bakoitzeko bat. Edozein app irekitzean, bere pieza bakarrik pizten da.",
    pilares: [
      { titulo: "Denontzat", texto: "Letra handia, kontraste altua eta lehen aldian ulertzeko moduko pantailak." },
      { titulo: "Zure datuak, zurean", texto: "Iragarkirik gabe, jarraipen-tresnarik gabe eta daturik saldu gabe. Sentikorra zure mugikorrean geratzen da." },
      { titulo: "Euskara lehenik", texto: "Produktu bakoitza euskaraz eta gaztelaniaz jaiotzen da (eta frantsesez eta ingelesez lurraldeak eskatzen duenean), ez bukaeran itzulita." },
    ],
    movilTitulo: "Plusaren mugikorreko appa: zure zerbitzuak eta lasterbideak neurrira",
    movilTexto: "Plusa mugikorrean instalatzen da (PWA) + familia osoa ikono bakar batean eramateko. Erabiltzen dituzun appak eta pantaila gogokoenak aukeratzen dituzu, eta erdiko «+» botoiak ukitu bakarrean eramaten zaitu haietara.",
    funciones: [
      { etiqueta: "01 · Aukeratu erabiltzen dituzun appak", titulo: "Behar dituzun appak bakarrik, eta logoak erantzuten du.", texto: "Lehen urratsean erabiliko dituzun appak markatzen dituzu (Bide+, Gasolinera+, eta laster Gastro+ eta Gastro+ Business). Goiko logoan hautatu dituzunen piezak bakarrik pizten dira.", dato: "Logo dinamikoa · Zure neurrira" },
      { etiqueta: "02 · Aukeratu zuzeneko lasterbideak", titulo: "Zuzenean gehien begiratzen duzun pantailara.", texto: "Hautatu app bakoitzeko sarbide zehatzak — Gogokoenak, Abisuak, Nora zoaz?, Sarearen mapa, Bizkaibus+ edo Prezioen mapa — ukitu alferrikakorik gabe.", dato: "Zerbitzu bakoitzeko sarbide zuzenak" },
      { etiqueta: "03 · Zure hasiera pertsonalizatua", titulo: "Zure app guztiak ikono bakar batean.", texto: "Hasierako pantailak aktibatu dituzun zerbitzuak bakarrik biltzen ditu, sareta edo zerrenda ikuspegiarekin eta edozein unetan editatzeko aukerarekin.", dato: "PWA instalagarria · Ikono bakarra" },
      { etiqueta: "04 · «+» botoia eta Zure lasterbideak", titulo: "Gogokoenak eta prezioen mapa, ukitu bakarrean.", texto: "Beheko barratik, erdiko «+» botoiak Zure lasterbideak irekitzen ditu, berehala zure geltoki gogokoenera edo gertuko gasolindegietara joateko.", dato: "Lasterbide-tiradera edozein pantailatik" },
      { etiqueta: "05 · Hizkuntzak eta eguneraketak", titulo: "Lau hizkuntza eta eguneraketa ezer galdu gabe.", texto: "Aldatu berehala euskara, gaztelania, ingelesa eta frantsesaren artean, deskargatu azken bertsioa zure ezarpenak mantenduz edo idatzi zuzenean.", dato: "EU · ES · EN · FR · Konturik gabe" },
      { etiqueta: "06 · 2FA bidez babestutako ataria", titulo: "Sarbide pribatua pasahitzarekin eta Google Authenticatorrekin.", texto: "Bi urratseko egiaztapenarekin (6 zifrako TOTP) ekosistema osoa mugikorretik kudeatzeko.", dato: "2FA · Google Authenticator" },
    ],
    panelTitulo: "Plusaren aplikazioen kudeaketa",
    panelTexto: "Web publikoaren atzean panel pribatu eta modular bat dago familia osoa leku bakarretik kudeatzeko: app bakoitzaren egoera jarraitu, kontsultei erantzun, bilerak antolatu eta produktuak hazi ahala modulu berriak gehitu.",
    capturas: [
      "Plusaren kontrol-panel pribatua Vercelen zuzeneko trafikoarekin, 4/4 monitoreekin eta aplikazioen zerrendarekin",
      "Plusaren mahaigaineko aplikazio-abiarazlea + familia osorako sarbide zuzenarekin",
      "Plusaren web publikoa mahaigainean lau piezako logoarekin eta markaren printzipioekin",
    ],
    stackTitulo: "Zer erabili dugun barruan",
    stackTexto: "Oinarri partekatu eta arina, aplikazio edo hizkuntza berri bat gehitzean aurrekoa berridatzi behar ez izateko.",
    stack: [
      { que: "Backend eta API partekatua", como: "PHP 8 tipatze zorrotzarekin eta SQL datu-base erlazionala kontsultetarako, agenda publikorako, auditoriarako, monitoreetarako eta 30 eguneko zuzeneko metriketarako." },
      { que: "Segurtasuna eta operazioak", como: "Atarirako sarbidea 2FArekin (Google Authenticator TOTP), rol eta baimenen kontrola, erregistro auditagarria eta Vercel zein GitHub APIekin lotura zuzena." },
      { que: "Frontend, diseinua eta PWA", como: "HTML semantikoa, kontraste altuko CSS propioa, JavaScript modularra menpekotasun astunik gabe, lau hizkuntza natibo eta PWA instalagarria." },
      { que: "Widget txertagarriak", como: "Bilera-egutegia (PlusaCalendar) eta zuzeneko erabilera-datuak Plusatik zerbitzatzen dira eta zuzenean yeraygarrido.dev-en txertatzen dira." },
    ],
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
    playEtiqueta: "Laster Google Playn",
    playTitulo: "Gasolinera+, laster Androiden ere bai.",
    playTexto: "Aplikazio bera, Espainia, Frantzia eta Portugalgo eguneko prezio ofizial berberak eta konturik gabeko garaje pribatua, laster Google Playtik zuzenean instalatzeko prest.",
    playInsigniaSub: "Laster eskuragarri",
    playInsigniaTienda: "Google Play",
  },
  galdutakoak: {
    titulo: "Galdutakoak",
    ambito: "CIFP Zornotza · Bermeoko Udala · 2026",
    rol: "Java aplikazioa eta Docker",
    descripcion: "Galdutakoak: Java aplikazioa eta Dockerrekin muntatutako sistema Bermeoko Udalaren galdutako objektuen zerbitzurako, CIFP Zornotzako DAWko 1. mailako erronka.",
    portada: "Bermeoko Udalarentzako Galdutakoak JavaFX aplikazioaren panel nagusia",
    appTitulo: "Aplikazioa eta sistema",
    appTexto: "Udaleko langileentzako JavaFX mahaigaineko aplikazioa, herritarrentzako web atari elebiduna, MariaDBko datu-eredua eta Dockerreko hedapen osoa.",
    vistas: [
      { etiqueta: "01 · JavaFX aplikazioa", titulo: "Udal kudeaketa panela", texto: "23 pantaila eta 9 modulu: inbentarioa, erregistroa, bat-etortze automatikoak dituzten erreklamazioak, emanaldi sinatuak, auditoria eta offline modua.", dato: "JavaFX · MVC + DAO" },
      { etiqueta: "02 · Herritarren ataria", titulo: "Katalogoa eta erreklamazioak online", texto: "Euskarazko eta gaztelaniazko web publikoa galdutako objektuak kontsultatzeko eta erreklamazioak irekitzeko, modu ilunarekin eta irisgarritasun zainduarekin.", dato: "XML / XSLT · Ekodiseinua A+" },
      { etiqueta: "03 · Datu-basea", titulo: "Eredu erlazional partekatua", texto: "Artikuluak, kokalekuak, rolak, langileak, erreklamazioak, emanaldiak, mugimenduak eta jakinarazpen automatikoak kudeatzeko eskema.", dato: "MariaDB · BCrypt" },
      { etiqueta: "04 · Arkitektura", titulo: "Lau zerbitzu komando bakarrean", texto: "Nginx web ataria, noVNC bidezko JavaFX aplikazioa, MariaDB eta Adminer, XML datuak eta irudiak bolumen bidez partekatuz.", dato: "Docker Compose" },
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
    ambito: "Argazkilaritza · Artxibo pertsonala · 2026",
    rol: "Neurrira egindako argazki-weba",
    entrada: "Hutsetik eraikitako nire argazki-artxiboa: negatibo-zerrenda eta fitxa teknikoa mahaigainean, Reels estiloko fluxua mugikorrean eta irudi-prozesaketa propioa.",
    descripcion: "YGArchive: Yeray Garridoren argazki-portfolio eta artxiboa, mahaigaineko negatibo-zerrendarekin, mugikorreko Reels fluxuarekin, Imagick miniaturekin eta IPTC metadatuekin.",
    visitar: "archive.yeraygarrido.dev bisitatu",
    historiaTitulo: "Artxibo pertsonal bat, ez galeria-txantiloi bat",
    historiaTexto1: "Argazkilaritza hiriaren zaratatik eta naturaren lasaitasunaren beharretik jaio zen: une egokiaren zain egon eta oroitzapen bakoitzera nahi duzunean itzultzea. Galeria generiko batek ere ez zuen nik erakutsi nahi nuen modua jasotzen.",
    historiaTexto2: "Bi esperientzia desberdin diseinatu nituen krema eta gau identitate berarekin: ordenagailuan, patxadaz begiratzeko negatibo-zerrenda horizontala; mugikorrean, Reels estiloko bisore bertikala ukimen-keinuarekin, EXIF datuekin eta bildumaka antolatutako mosaikoarekin.",
    pilares: [
      { titulo: "Bi esperientzia erreal", texto: "Negatibo-zerrenda eta EXIF fitxa ordenagailuan; mugikorrerako eskuz egindako Reels fluxu independentea." },
      { titulo: "Miniaturak igotzean", texto: "6.000 px-ko argazkiek ostalaritzaren memoria agortzen zuten. Imagick-ekin behin bakarrik sortzen dira igotzerakoan." },
      { titulo: "Egiletza fitxategi bakoitzean", texto: "Deskarga bakoitzak ur-marka leuna eta IPTC egiletza- zein copyright-metadatuak txertatzen ditu barruan." },
    ],
    movilTitulo: "Mugikorrean, pantaila osoko argazki-erroilua",
    movilTexto: "Frameworkrik gabe eskuz eraikitako mugikorreko fluxua: ausazko argazkia duen azala, Reels estiloko bisore bertikala, kameraren datuak eta bildumen mosaiko azkarra.",
    funciones: [
      { etiqueta: "01 · Ausazko azala", titulo: "Sarrera bakoitza argazki desberdin batekin irekitzen da.", texto: "Krema koloreko estetika editoriala artxiboko argazki batekin, eguneko datarekin eta bildumetara sarbide zuzenarekin.", dato: "Azal bizia · Azkarra" },
      { etiqueta: "02 · Reels estiloko bisorea", titulo: "Irristatu argazkiz argazki pantaila osoan.", texto: "Kategoriaka swipe bertikal leuna, irekiera eta tiro-datuak pantailan, atsegin dut, partekatu eta egile-markadun deskarga zuzena.", dato: "Swipe bertikala · EXIF datuak" },
      { etiqueta: "03 · Lupa eta mosaikoa", titulo: "Bilduma osoa begirada batean.", texto: "Aurreprozesatutako miniaturen sareta garbia gogokoen kontagailuarekin eta edozein argazkira jauzi zuzenarekin.", dato: "Imagick miniaturak · Berehalako karga" },
    ],
    escritorioTitulo: "Mahaigainean: negatibo-zerrenda, mosaikoa eta fitxa teknikoa",
    escritorioTexto: "Pantaila handietan artxiboak argi-mahai baten moduan arnasten du: kategoriaka ibilbide horizontala, zuri-beltzeko mosaikoa, kameraren EXIF datuak dituen fitxa indibiduala (ISO, irekiera, obturazioa, fokala) eta inprimatzeko eskaera.",
    capturas: [
      "YGArchiveren negatibo-zerrenda horizontala mahaigainean Fauna eta Otros kategoriak erakusten",
      "YGArchiveren argazki-fitxa indibiduala Nikon D3200 EXIF datuekin, egile-markadun deskargarekin eta inprimatzeko eskaerarekin",
      "Fauna bildumaren zuri-beltzeko mosaiko ikuspegia YGArchiven",
      "Niri buruz orri editoriala YGArchiven, Yeray Garrido bere Nikon kamerarekin",
    ],
    stackTitulo: "Barruan nola dagoen eraikita",
    stackTexto: "Kode natibo eta arina, bereizmen handiko argazkiak ostalaritza partekatu batetik erorikorik eta itxaronaldirik gabe zerbitzatzeko.",
    stack: [
      { que: "PHP 8 backend-a eta MySQL", como: "Arkitektura propio garbia (Core eta Models) serieak igotzeko, kategoriak kudeatzeko eta gogokoak kontrolatzeko panel pribatuarekin." },
      { que: "Imagick prozesaketa", como: "Laginketa murriztuko dekodifikazioa eta miniaturen sorrera igotze-unean, aldi bereko bisitetan memoria-pikoak saihesteko." },
      { que: "IPTC metadatuak eta ur-marka", como: "Deskargatutako argazki bakoitzaren IPTC goiburuan egiletza eta copyright-a automatikoki txertatzea eta EXIF irakurketa." },
      { que: "Frameworkrik gabeko frontenda", como: "HTML semantikoa, krema eta ikatz paletadun CSS editoriala, eta mahaigainerako zein mugikorrerako JavaScript modularra." },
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
    volver: "Back",
    verCaso: "See the full case study",
    siguiente: "Next case study",
    escribir: "Write to me",
    funciones: "What it does",
    todosProyectos: "See all projects",
  },
  plusa: {
    titulo: "Plusa",
    ambito: "App brand & ecosystem · Basque Country",
    rol: "App brand & ecosystem",
    entrada: "The common home for the + family: a brand, an installable mobile launcher keeping every service in one icon, and a private dashboard to run them all.",
    descripcion: "Plusa: the brand, corporate site, installable mobile launcher and private operations dashboard uniting Bide+, Gasolinera+, Gastro+ and Gastro+ Business.",
    visitar: "Visit plusa.es",
    marcaTitulo: "Why the brand exists and the four-piece logo",
    marcaTexto1: "Plusa wasn't born out of a business plan. Once Bide+ and Gasolinera+ were live alongside yeraygarrido.dev and YGArchive, they needed a common home: one brand, shared rules and a private dashboard so nothing had to be built twice.",
    marcaTexto2: "The emblem started as a plain sand-coloured «+», but soon felt too small for a growing family of apps. After several studies, four pieces remained forming a «+» at the centre — one for each app. Whenever you open any app, only its piece lights up.",
    pilares: [
      { titulo: "For everyone", texto: "Large type, high contrast and screens designed to make sense on the very first try." },
      { titulo: "Your data stays yours", texto: "No ads, no trackers and zero data selling. Sensitive information never leaves your phone." },
      { titulo: "Basque first", texto: "Every product is built natively in Basque and Spanish (plus French and English where needed), never bolted on later." },
    ],
    movilTitulo: "The Plusa mobile app: your services and shortcuts, tailored",
    movilTexto: "Plusa installs on your phone as a PWA so the entire + family lives inside one icon. You pick which apps you use, choose direct shortcuts to the screens you check most, and the central «+» opens them in a single tap.",
    funciones: [
      { etiqueta: "01 · Pick your apps", titulo: "Only the apps you need, and the logo responds.", texto: "Tap the apps you actually use (Bide+, Gasolinera+, and soon Gastro+ and Gastro+ Business). In the header logo, only the pieces of your chosen apps light up.", dato: "Dynamic logo · Tailored to you" },
      { etiqueta: "02 · Pick direct shortcuts", titulo: "Jump straight to the screen you check most.", texto: "Select deep shortcuts inside each app — Favourites, Alerts, Where to?, Network map, Bizkaibus+ or Price map — so you never waste a tap.", dato: "Deep per-service shortcuts" },
      { etiqueta: "03 · Your custom home", titulo: "All your apps inside a single icon.", texto: "Your home screen shows only the services you enabled, with grid or list views and an edit button whenever your routine changes.", dato: "Installable PWA · Single icon" },
      { etiqueta: "04 · The «+» button & Your shortcuts", titulo: "Favourites and the price map in one tap.", texto: "From any screen, tapping the bottom-centre «+» opens Your shortcuts to jump straight to your regular bus stop or the cheapest nearby fuel stations.", dato: "Instant drawer from any view" },
      { etiqueta: "05 · Languages & seamless updates", titulo: "Four languages and updates that keep your setup.", texto: "Switch on the fly between Basque, Spanish, English and French, update Plusa without losing your apps or shortcuts, or message me directly.", dato: "EU · ES · EN · FR · No account" },
      { etiqueta: "06 · 2FA-protected portal", titulo: "Private login with password & Google Authenticator.", texto: "Hardened entry with 6-digit TOTP verification to manage the whole ecosystem safely from your phone.", dato: "2FA · Google Authenticator" },
    ],
    panelTitulo: "Managing the Plusa apps",
    panelTexto: "Behind the public site sits a private, modular dashboard to manage the whole family from one place: check how each app is running, handle enquiries, schedule meetings and add new modules as the products grow.",
    capturas: [
      "Plusa private control panel with live Vercel traffic, 4/4 monitors and application inventory",
      "Plusa desktop app launcher with instant access to the entire + family",
      "Plusa public desktop site featuring the four-piece emblem and brand principles",
    ],
    stackTitulo: "What powers it under the hood",
    stackTexto: "A lean shared foundation so adding a new app or language never forces rewriting the core.",
    stack: [
      { que: "Shared backend & API", como: "Strict PHP 8 and a relational SQL database handling enquiries, public scheduling, audit logs, health monitors and the live 30-day usage metrics API." },
      { que: "Security & operations", como: "Portal authentication with 2FA (Google Authenticator TOTP), role-based permissions, auditable logs and live integration with the Vercel and GitHub APIs." },
      { que: "Frontend, design & PWA", como: "Semantic HTML, custom high-contrast CSS, lean modular JavaScript, four native languages and an installable PWA manifest." },
      { que: "Embeddable widgets", como: "The booking calendar (PlusaCalendar) and live usage counters are served directly from Plusa and embedded seamlessly in yeraygarrido.dev." },
    ],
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
    playEtiqueta: "Coming soon to Google Play",
    playTitulo: "Gasolinera+, coming soon to Android too.",
    playTexto: "The same fast app, today's official fuel prices across Spain, France and Portugal, and your private on-device garage — soon ready to install straight from Google Play.",
    playInsigniaSub: "Coming soon on",
    playInsigniaTienda: "Google Play",
  },
  galdutakoak: {
    titulo: "Galdutakoak",
    ambito: "CIFP Zornotza · Bermeo Town Hall · 2026",
    rol: "Java application and Docker",
    descripcion: "Galdutakoak: the Java application and Docker-based system for Bermeo Town Hall's lost property service, a first-year DAW challenge at CIFP Zornotza.",
    portada: "Main dashboard of the Galdutakoak JavaFX application for Bermeo Town Hall",
    appTitulo: "The application and the system",
    appTexto: "A JavaFX desktop app for council staff, a bilingual public web portal for citizens, a relational MariaDB schema and full Docker orchestration.",
    vistas: [
      { etiqueta: "01 · JavaFX application", titulo: "Staff management dashboard", texto: "23 screens and 9 modules: inventory, item logging, automatic claim matching, signed handovers, audit trail and offline mode.", dato: "JavaFX · MVC + DAO" },
      { etiqueta: "02 · Citizen web portal", titulo: "Public catalogue & online claims", texto: "Bilingual Basque/Spanish website to browse lost items and file claims online with accessible markup and dark mode.", dato: "XML / XSLT · Eco A+" },
      { etiqueta: "03 · Database", titulo: "Shared relational model", texto: "Relational schema covering items, locations, roles, staff, claims, handovers, audit logs and automatic notifications.", dato: "MariaDB · BCrypt" },
      { etiqueta: "04 · Architecture", titulo: "Four services, one command", texto: "Nginx web portal, JavaFX app streamed over noVNC, MariaDB and Adminer sharing an XML and images volume.", dato: "Docker Compose" },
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
    ambito: "Photography · Personal archive · 2026",
    rol: "Custom photography website",
    entrada: "My personal photography archive built from scratch: a filmstrip and technical viewer on desktop, a vertical Reels-style flow on mobile, and custom image processing.",
    descripcion: "YGArchive: Yeray Garrido's custom photography portfolio and archive, with a desktop filmstrip, mobile Reels flow, Imagick thumbnails and embedded IPTC metadata.",
    visitar: "Visit archive.yeraygarrido.dev",
    historiaTitulo: "A personal archive, not a generic gallery template",
    historiaTexto1: "Photography started as a break from city noise and a search for calm: waiting patiently for a moment in wildlife, nature or the street and keeping it to revisit anytime. No off-the-shelf gallery matched how I wanted to show it.",
    historiaTexto2: "I built two distinct experiences sharing the same cream-and-obsidian identity: on desktop, a horizontal filmstrip that invites unhurried browsing; on mobile, a full-screen vertical Reels viewer with touch swipe, camera settings and collection mosaics.",
    pilares: [
      { titulo: "Two tailored experiences", texto: "Horizontal filmstrip and EXIF detail sheet on desktop; an independent thumb-first Reels flow built by hand for mobile." },
      { titulo: "Thumbnails on upload", texto: "6,000 px photos used to exhaust shared-hosting memory on the fly. With Imagick, every thumbnail is generated once on upload." },
      { titulo: "Authorship inside every file", texto: "Every download embeds a subtle author mark and full IPTC authorship and copyright metadata directly into the image." },
    ],
    movilTitulo: "On mobile, a full-screen photo reel",
    movilTexto: "A hand-built mobile experience with zero front-end frameworks: editorial cover with a random frame, vertical Reels-style swipe viewer, camera metadata and a fast collection mosaic.",
    funciones: [
      { etiqueta: "01 · Random cover", titulo: "Every visit opens with a different frame.", texto: "Warm cream editorial cover pairing a random photograph from the archive with the date and a direct jump into the collections.", dato: "Living cover · Instant load" },
      { etiqueta: "02 · Reels-style viewer", titulo: "Swipe frame by frame in full screen.", texto: "Fluid vertical swipe through each category, aperture and shooting settings on screen, likes, share and direct watermarked downloads.", dato: "Vertical swipe · EXIF data" },
      { etiqueta: "03 · Loupe & mosaic", titulo: "The entire collection at a glance.", texto: "Clean grid of pre-generated thumbnails with favourite counts and instant jump to any photograph.", dato: "Imagick thumbnails · Instant grid" },
    ],
    escritorioTitulo: "On desktop: filmstrip, mosaic and EXIF detail",
    escritorioTexto: "On larger screens the archive works like a light table: horizontal category filmstrips, monochrome contact-sheet mosaics, full EXIF detail pages (camera, ISO, aperture, shutter, focal length) and print requests.",
    capturas: [
      "YGArchive desktop horizontal filmstrip browsing categories such as Wildlife and Others",
      "YGArchive individual photo view showing Nikon D3200 EXIF data, watermarked download and print request",
      "Monochrome mosaic grid of the Wildlife collection in YGArchive",
      "Editorial About page on YGArchive featuring Yeray Garrido with his Nikon camera",
    ],
    stackTitulo: "What powers it under the hood",
    stackTexto: "Lean native code built to serve high-resolution photography from shared hosting with zero crashes and fast load times.",
    stack: [
      { que: "PHP 8 backend & MySQL", como: "Clean custom MVC-style architecture (Core & Models) with a private admin panel to upload series, organise categories and track favourites." },
      { que: "Imagick processing", como: "Reduced-sample decoding and isolated thumbnail generation at upload time, preventing memory spikes under concurrent traffic." },
      { que: "IPTC metadata & author mark", como: "Automatic embedding of authorship and copyright inside IPTC headers on every download, alongside automatic EXIF extraction." },
      { que: "Zero-framework frontend", como: "Semantic HTML, editorial cream-and-charcoal CSS and independent modular JavaScript tailored for desktop and mobile." },
    ],
  },
};

const TEXTOS_CASOS: Record<Idioma, TextosCasos> = { es, eu, en };

export const C = TEXTOS_CASOS[IDIOMA];
