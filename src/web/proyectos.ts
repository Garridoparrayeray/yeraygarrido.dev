import type { Pieza } from "./Rueda";
import { IDIOMA, type ClaveProyecto, type Idioma } from "./rutas";

// Lo que se enseña en la página de cada proyecto. Las cifras de uso llegan en directo (uso.ts).
export type App = "bide-plus" | "gasolinera-plus";

type Par = [string, string];
type Textos = {
  tipo: string;
  lema: string;
  que: string;
  cifras: Par[];
  hace?: Par[];
  nace: Par[];
};

export type Proyecto = {
  nombre: string;
  ano: string;
  foto: string;
  fondo?: string;
  pieza?: Pieza; // la pieza del logo de Plusa que se enciende en su página
  luz?: string;
  moviles?: string[];
  web?: string;
  movil?: string;
  pantallas?: string[];
  mas?: string[];
  uso?: App[];
  enlaces: { tipo: "abrir" | "visitar" | "codigo" | "play"; destino: string }[];
  siguiente: ClaveProyecto;
  textos: Record<Idioma, Textos>;
};

export const PLAY = "https://play.google.com/store/apps/details?id=app.vercel.gasolineraplus&referrer=utm_source%3Dyeraygarrido%26utm_medium%3Dportfolio";

export const FICHAS: Record<ClaveProyecto, Proyecto> = {
  bideplus: {
    nombre: "Bide+",
    ano: "2026",
    foto: "app-bide-casa",
    fondo: "#01573c",
    pieza: "movilidad",
    moviles: ["app-bide-parada", "app-bide-ruta", "app-bide-estado", "app-bide-mapa"],
    pantallas: ["app-bide-parada", "app-bide-ruta", "app-bide-mapa", "app-bide-estado"],
    uso: ["bide-plus"],
    enlaces: [{ tipo: "abrir", destino: "https://www.bideplus.eus/" }],
    siguiente: "gasolinera-plus",
    textos: {
      es: {
        tipo: "App",
        lema: "Todo el transporte público de Euskal Herria en una sola app.",
        que: "Te dice cuándo llega tu autobús, tu metro o tu tren, y cómo ir de un sitio a otro. Junta en una sola app lo que antes eran muchas.",
        cifras: [["32", "redes de transporte"], ["4", "idiomas"]],
        hace: [
          ["Cuándo llega el próximo", "Las próximas salidas de tu parada, con los minutos reales y si va adelantado o con retraso."],
          ["Cómo llegar", "Dices adónde vas y te da las opciones, con la hora, los transbordos y lo que cuesta."],
          ["Las líneas en el mapa", "Enciendes las redes que quieras y ves sus líneas y sus paradas."],
          ["Cómo va cada red", "Cuántos autobuses y trenes hay en directo y qué avisos ha dado cada operador."],
        ],
        nace: [
          ["El problema", "Una queja en casa. Con la app oficial de Bizkaibus costaba saber cuándo pasaba el siguiente autobús."],
          ["Lo que hice", "El 16 de julio de 2026 subí una primera versión con una sola pantalla. Respondía en dos segundos. Después fui sumando redes y un planificador de rutas que funciona dentro del móvil."],
          ["Cómo sé que funciona", "Lo medí: acierta con un margen de dos minutos el 64 % de las veces, frente al 39 % de la app oficial."],
        ],
      },
      eu: {
        tipo: "Appa",
        lema: "Euskal Herriko garraio publiko osoa app bakar batean.",
        que: "Zure autobusa, metroa edo trena noiz iritsiko den esaten dizu, eta leku batetik bestera nola joan. Lehen hainbat app zirenak bakar batean biltzen ditu.",
        cifras: [["32", "garraio-sare"], ["4", "hizkuntza"]],
        hace: [
          ["Hurrengoa noiz datorren", "Zure geltokiko hurrengo irteerak, benetako minutuekin, eta aurreratuta edo atzeratuta datorren."],
          ["Nola iritsi", "Nora zoazen esan, eta aukerak ematen dizkizu: ordua, aldaketak eta zenbat balio duen."],
          ["Lineak mapan", "Nahi dituzun sareak piztu, eta haien lineak eta geltokiak ikusten dituzu."],
          ["Nola dabilen sare bakoitza", "Zenbat autobus eta tren dauden zuzenean, eta operadore bakoitzak zer abisu eman dituen."],
        ],
        nace: [
          ["Arazoa", "Etxeko kexa bat. Bizkaibusen app ofizialarekin zaila zen hurrengo autobusa noiz pasatzen zen jakitea."],
          ["Egin nuena", "2026ko uztailaren 16an lehen bertsioa argitaratu nuen, pantaila bakarrarekin. Bi segundotan erantzuten zuen. Gero sareak gehitzen joan nintzen, baita mugikorrean bertan dabilen ibilbide-planifikatzailea ere."],
          ["Nola dakidan badabilela", "Neurtu egin nuen: bi minutuko tartearekin, kasuen % 64an asmatzen du; app ofizialak, % 39an."],
        ],
      },
      en: {
        tipo: "App",
        lema: "All the public transport in the Basque Country in one app.",
        que: "It tells you when your bus, metro or train is coming, and how to get from one place to another. What used to be many apps is now one.",
        cifras: [["32", "transport networks"], ["4", "languages"]],
        hace: [
          ["When the next one is due", "Upcoming departures from your stop, with live minutes and whether it's early or late."],
          ["How to get there", "Say where you're going and it gives you the options, with times, changes and the fare."],
          ["The lines on the map", "Switch on the networks you want and see their lines and stops."],
          ["How each network is running", "How many buses and trains are live and what alerts each operator has issued."],
        ],
        nace: [
          ["The problem", "A complaint at home. With the official Bizkaibus app it was hard to know when the next bus was coming."],
          ["What I did", "On 16 July 2026 I released a first version with a single screen. It answered in two seconds. Then I kept adding networks and a journey planner that runs on the phone itself."],
          ["How I know it works", "I measured it: it's right to within two minutes 64% of the time, versus 39% for the official app."],
        ],
      },
    },
  },
  "gasolinera-plus": {
    nombre: "Gasolinera+",
    ano: "2026",
    foto: "grabacion-2",
    fondo: "#ff7a1a",
    pieza: "energia",
    luz: "#0a0a0c",
    moviles: ["app-gas-lista", "app-gas-ruta", "app-gas-coche", "app-gas-precios"],
    pantallas: ["app-gas-lista", "app-gas-ruta", "app-gas-coche", "app-gas-precios"],
    uso: ["gasolinera-plus"],
    enlaces: [{ tipo: "abrir", destino: "https://gasolineraplus.app/" }, { tipo: "play", destino: PLAY }],
    siguiente: "plusa",
    textos: {
      es: {
        tipo: "App",
        lema: "La gasolinera más barata cerca de ti, con los precios oficiales de hoy.",
        que: "Te enseña dónde es más barato repostar, cerca de ti o en mitad de un viaje, y cuánto gasta de verdad tu coche.",
        cifras: [["4", "países: España, Portugal, Francia e Italia"], ["+11.000", "gasolineras con precio cada día"]],
        hace: [
          ["Las más baratas, cerca", "Lista y mapa en la misma pantalla, por carburante, distancia y horario."],
          ["Dónde parar en tu ruta", "Pones origen y destino, eliges si evitar peajes y ves las más baratas del camino."],
          ["Lo que gasta tu coche", "Apuntas los repostajes y te da el consumo real, el coste por kilómetro y el gasto del mes."],
          ["Cómo va el precio", "El histórico de cada carburante y la media de cada provincia."],
        ],
        nace: [
          ["El problema", "Buscar gasolina barata solía ser abrir una app lenta, con anuncios o con precios viejos."],
          ["Lo que hice", "Mientras Bide+ crecía, usé la misma forma de trabajar: datos oficiales, respuesta rápida y tus datos en tu móvil."],
          ["En qué quedó", "Está en Google Play y la contó el diario francés Sud Ouest."],
        ],
      },
      eu: {
        tipo: "Appa",
        lema: "Zure inguruko gasolindegirik merkeena, gaurko prezio ofizialekin.",
        que: "Erregaia hartzea non den merkeagoa erakusten dizu, zure inguruan edo bidaia baten erdian, eta zure autoak benetan zenbat gastatzen duen.",
        cifras: [["4", "herrialde: Espainia, Portugal, Frantzia eta Italia"], ["11.000+", "gasolindegi, egunero prezioarekin"]],
        hace: [
          ["Merkeenak, hurbil", "Zerrenda eta mapa pantaila berean, erregaiaren, distantziaren eta ordutegiaren arabera."],
          ["Non gelditu bidean", "Jatorria eta helmuga sartu, ordainsariak saihestu nahi dituzun aukeratu eta bideko merkeenak ikusten dituzu."],
          ["Zure autoak gastatzen duena", "Hornikuntzak idatzi eta benetako kontsumoa, kilometroko kostua eta hileko gastua ematen dizkizu."],
          ["Prezioa nola doan", "Erregai bakoitzaren historikoa eta probintzia bakoitzeko batez bestekoa."],
        ],
        nace: [
          ["Arazoa", "Gasolina merkea bilatzeko, app motel bat ireki behar izaten zen, iragarkiekin edo prezio zaharrekin."],
          ["Egin nuena", "Bide+ hazten ari zen bitartean, lan egiteko modu bera erabili nuen: datu ofizialak, erantzun azkarra eta zure datuak zure mugikorrean."],
          ["Zertan geratu zen", "Google Playn dago, eta Sud Ouest egunkari frantsesak kontatu zuen."],
        ],
      },
      en: {
        tipo: "App",
        lema: "The cheapest petrol station near you, at today's official prices.",
        que: "It shows you where it's cheapest to fill up, nearby or halfway through a trip, and what your car really uses.",
        cifras: [["4", "countries: Spain, Portugal, France and Italy"], ["11,000+", "stations priced every day"]],
        hace: [
          ["The cheapest, nearby", "List and map on the same screen, by fuel, distance and opening hours."],
          ["Where to stop on your route", "Enter start and destination, choose whether to avoid tolls and see the cheapest along the way."],
          ["What your car uses", "Log your fill-ups and get real consumption, cost per kilometre and monthly spend."],
          ["How prices are moving", "The history of each fuel and the average for each province."],
        ],
        nace: [
          ["The problem", "Finding cheap petrol used to mean opening a slow app, full of ads or with old prices."],
          ["What I did", "While Bide+ was growing, I used the same way of working: official data, quick answers and your data on your phone."],
          ["Where it got to", "It's on Google Play, and the French daily Sud Ouest told its story."],
        ],
      },
    },
  },
  plusa: {
    nombre: "Plusa",
    ano: "2026",
    foto: "app-plusa-inicio",
    pantallas: ["app-plusa-elegir", "app-plusa-atajos", "app-plusa-inicio"],
    uso: ["bide-plus", "gasolinera-plus"],
    enlaces: [{ tipo: "visitar", destino: "https://plusa.es/" }],
    siguiente: "ygarchive",
    textos: {
      es: {
        tipo: "Marca y lanzador",
        lema: "La casa de mis apps: una marca, un lanzador y un panel para cuidar de todas.",
        que: "Reúne en un solo icono las apps que usas y los atajos que más miras. Por detrás tiene un panel privado desde el que las llevo todas.",
        cifras: [["2", "apps publicadas"], ["2", "en camino"]],
        hace: [
          ["Solo lo que usas", "Marcas las apps que quieres llevar y el logo enciende sus piezas."],
          ["Directo a tu pantalla", "Guardas atajos a lo que más miras: tu parada, tus avisos o el mapa de precios."],
          ["Un solo icono", "Tu inicio, en cuadrícula o en lista, con lo tuyo y nada más."],
        ],
        nace: [
          ["El problema", "Bide+ y Gasolinera+ ya estaban en marcha, cada una por su lado."],
          ["Lo que hice", "Una sola marca, las mismas reglas para todas y un único sitio para cuidarlas."],
          ["Lo siguiente", "Próximamente, Gastro+ y Gastro+ Business, mis proyectos para DEMA Enpresari Bizkaia. Una, para encontrar bares y restaurantes accesibles, sin gluten o con horas tranquilas. La otra, para los locales."],
        ],
      },
      eu: {
        tipo: "Marka eta abiarazlea",
        lema: "Nire appen etxea: marka bat, abiarazle bat eta denak zaintzeko panel bat.",
        que: "Erabiltzen dituzun appak eta gehien begiratzen dituzun lasterbideak ikono bakar batean biltzen ditu. Atzean panel pribatu bat du, handik eramaten ditut denak.",
        cifras: [["2", "app argitaratuta"], ["2", "bidean"]],
        hace: [
          ["Erabiltzen duzuna bakarrik", "Eraman nahi dituzun appak markatzen dituzu, eta logoak haien piezak pizten ditu."],
          ["Zuzenean zure pantailara", "Gehien begiratzen duzunerako lasterbideak gordetzen dituzu: zure geltokia, zure abisuak edo prezioen mapa."],
          ["Ikono bakarra", "Zure hasiera, saretan edo zerrendan, zurearekin eta besterik ez."],
        ],
        nace: [
          ["Arazoa", "Bide+ eta Gasolinera+ martxan zeuden jada, bakoitza bere aldetik."],
          ["Egin nuena", "Marka bakarra, arau berak denentzat eta denak zaintzeko leku bakarra."],
          ["Hurrengoa", "Laster, Gastro+ eta Gastro+ Business, DEMA Enpresari Bizkaiarako nire proiektuak. Bata, taberna eta jatetxe irisgarriak, glutenik gabekoak edo ordu lasaiak dituztenak aurkitzeko. Bestea, lokalentzat."],
        ],
      },
      en: {
        tipo: "Brand and launcher",
        lema: "The home of my apps: one brand, one launcher and one panel to look after them all.",
        que: "It gathers the apps you use and the shortcuts you check most behind a single icon. Behind the scenes, a private panel lets me run them all.",
        cifras: [["2", "apps live"], ["2", "on the way"]],
        hace: [
          ["Only what you use", "Pick the apps you want to carry and the logo lights up their pieces."],
          ["Straight to your screen", "Save shortcuts to what you check most: your stop, your alerts or the price map."],
          ["A single icon", "Your home screen, as a grid or a list, with your things and nothing else."],
        ],
        nace: [
          ["The problem", "Bide+ and Gasolinera+ were already running, each on its own."],
          ["What I did", "One brand, the same rules for all of them and a single place to look after them."],
          ["What's next", "Coming soon, Gastro+ and Gastro+ Business, my projects for DEMA Enpresari Bizkaia. One finds bars and restaurants that are accessible, gluten-free or have quiet hours. The other is for the venues."],
        ],
      },
    },
  },
  ygarchive: {
    nombre: "YGArchive",
    ano: "2026",
    foto: "web-archivo-tira",
    fondo: "#d5c6b1",
    web: "web-archivo-tira",
    movil: "app-archivo",
    mas: ["mia-tigre-bosteza", "mia-petirrojo", "mia-macaon", "mia-elefantes"],
    enlaces: [{ tipo: "visitar", destino: "https://archive.yeraygarrido.dev/" }],
    siguiente: "zalbi",
    textos: {
      es: {
        tipo: "Fotografía",
        lema: "Mi archivo de fotografía, hecho desde cero.",
        que: "Mis fotos de animales, coches, motos y macro. En el ordenador se recorren como una tira de negativos; en el móvil, como un carrete.",
        cifras: [],
        nace: [["Por qué", "Empecé a hacer fotos buscando calma. Quería un sitio propio donde volver a ellas."]],
      },
      eu: {
        tipo: "Argazkilaritza",
        lema: "Nire argazki-artxiboa, hutsetik egina.",
        que: "Animalien, autoen, motoen eta makroaren nire argazkiak. Ordenagailuan negatibo-zerrenda bat bezala ikusten dira; mugikorrean, karrete bat bezala.",
        cifras: [],
        nace: [["Zergatik", "Lasaitasun bila hasi nintzen argazkiak egiten. Haietara itzultzeko leku propio bat nahi nuen."]],
      },
      en: {
        tipo: "Photography",
        lema: "My photography archive, built from scratch.",
        que: "My photos of animals, cars, motorbikes and macro. On a computer you browse them like a strip of negatives; on a phone, like a roll of film.",
        cifras: [],
        nace: [["Why", "I started taking photos looking for calm. I wanted a place of my own to come back to them."]],
      },
    },
  },
  zalbi: {
    nombre: "Zalbi",
    ano: "2026",
    foto: "web-zalbi-catalogo",
    fondo: "#00a0e4",
    web: "web-zalbi-catalogo",
    movil: "app-zalbi",
    mas: ["web-zalbi-productos", "web-zalbi-eventos"],
    enlaces: [{ tipo: "visitar", destino: "https://zalbi.eu/" }],
    siguiente: "galdutakoak",
    textos: {
      es: {
        tipo: "Web para cliente",
        lema: "Mi primer cliente: hinchables y eventos infantiles en Sopela.",
        que: "Una web con su catálogo de hinchables, categorías y eventos, que llevan ellos mismos.",
        cifras: [["1,5 s", "o menos en cargar"], ["2", "idiomas: castellano y euskera"]],
        nace: [
          ["El problema", "Para enseñar sus servicios dependían de WhatsApp."],
          ["Lo que hice", "La web entera, con un diseño propio en WordPress. Crean y cambian lo que quieren sin llamarme. Salió en marzo de 2026."],
          ["Lo que dicen", "«Esto me facilita mucho el trabajo para que los clientes vean mis servicios y no depender de WhatsApp»."],
        ],
      },
      eu: {
        tipo: "Bezero baten weba",
        lema: "Nire lehen bezeroa: puzgarriak eta haurrentzako ekitaldiak Sopelan.",
        que: "Puzgarrien katalogoa, kategoriak eta ekitaldiak dituen weba, haiek berek eramaten dutena.",
        cifras: [["1,5 s", "edo gutxiago kargatzeko"], ["2", "hizkuntza: gaztelania eta euskara"]],
        nace: [
          ["Arazoa", "Beren zerbitzuak erakusteko WhatsAppen mende zeuden."],
          ["Egin nuena", "Web osoa, WordPressen diseinu propioarekin. Nahi dutena sortu eta aldatzen dute, niri deitu gabe. 2026ko martxoan argitaratu zen."],
          ["Diotena", "«Honek asko errazten dit lana, bezeroek nire zerbitzuak ikus ditzaten eta WhatsAppen mende ez egoteko»."],
        ],
      },
      en: {
        tipo: "Client website",
        lema: "My first client: bouncy castles and children's events in Sopela.",
        que: "A website with their catalogue of bouncy castles, categories and events, which they run themselves.",
        cifras: [["1.5 s", "or less to load"], ["2", "languages: Spanish and Basque"]],
        nace: [
          ["The problem", "They depended on WhatsApp to show their services."],
          ["What I did", "The whole website, with a custom WordPress design. They create and change whatever they want without calling me. It launched in March 2026."],
          ["What they say", "“It makes my work so much easier: clients can see my services and I don't have to depend on WhatsApp.”"],
        ],
      },
    },
  },
  galdutakoak: {
    nombre: "Galdutakoak",
    ano: "2026",
    foto: "web-bermeo-panel",
    fondo: "#2747b8",
    web: "web-bermeo-panel",
    mas: ["web-bermeo-portal"],
    enlaces: [{ tipo: "codigo", destino: "https://github.com/Garridoparrayeray/Talde14_Erronka_CIFPZornotzaLHII" }],
    siguiente: "bideplus",
    textos: {
      es: {
        tipo: "Programa a medida",
        lema: "Los objetos perdidos del Ayuntamiento de Bermeo, de papel a pantalla.",
        que: "Lleva cada objeto desde que alguien lo entrega hasta que se devuelve, con su documento firmado, en euskera y castellano.",
        cifras: [["23", "pantallas para el personal"], ["9", "módulos"]],
        nace: [
          ["El problema", "El servicio necesitaba pasar a digital. Fue un reto de clase en el CIFP Zornotza con un cliente de verdad."],
          ["Lo que hice", "Lo hicimos entre dos. Eder Martin, el portal para la ciudadanía. Yo, la aplicación del personal y la puesta en marcha."],
        ],
      },
      eu: {
        tipo: "Neurrirako programa",
        lema: "Bermeoko Udaleko galdutako objektuak, paperetik pantailara.",
        que: "Objektu bakoitzari jarraitzen dio, norbaitek entregatzen duenetik itzuli arte, sinatutako dokumentuarekin, euskaraz eta gaztelaniaz.",
        cifras: [["23", "pantaila langileentzat"], ["9", "modulu"]],
        nace: [
          ["Arazoa", "Zerbitzuak digitalera pasatu beharra zuen. CIFP Zornotzako klaseko erronka bat izan zen, benetako bezero batekin."],
          ["Egin nuena", "Bion artean egin genuen. Eder Martinek, herritarrentzako ataria. Nik, langileen aplikazioa eta dena martxan jartzea."],
        ],
      },
      en: {
        tipo: "Custom software",
        lema: "Bermeo Town Hall's lost property, from paper to screen.",
        que: "It follows each object from the moment someone hands it in until it's returned, with a signed document, in Basque and Spanish.",
        cifras: [["23", "screens for staff"], ["9", "modules"]],
        nace: [
          ["The problem", "The service needed to go digital. It was a class challenge at CIFP Zornotza with a real client."],
          ["What I did", "There were two of us. Eder Martin built the public portal. I built the staff application and got everything up and running."],
        ],
      },
    },
  },
};

export const ficha = (clave: ClaveProyecto) => ({ ...FICHAS[clave], ...FICHAS[clave].textos[IDIOMA] });
