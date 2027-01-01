// Las cifras de uso salen de plusa.es, que vive en un servidor pequeño.
// Esta función las guarda en la red de Vercel: por muchas visitas que lleguen, plusa.es recibe
// como mucho una petición cada diez minutos por app y región.
const APPS = ["bide-plus", "gasolinera-plus"];

export default async function handler(peticion, respuesta) {
  const app = String(peticion.query.app || "");
  if (!APPS.includes(app)) {
    respuesta.status(404).json({ error: "app desconocida" });
    return;
  }
  try {
    const origen = await fetch(`https://plusa.es/api/public/apps/${app}/uso`, {
      headers: { Accept: "application/json", "User-Agent": "yeraygarrido.dev" },
      signal: AbortSignal.timeout(5000),
    });
    if (!origen.ok) {
      throw new Error(String(origen.status));
    }
    const { visitors, visits } = await origen.json();
    respuesta.setHeader("Cache-Control", "public, max-age=60, s-maxage=600, stale-while-revalidate=86400");
    respuesta.status(200).json({ app, visitors, visits });
  } catch (error) {
    // La causa se ve en la respuesta y en los registros de Vercel; la web pregunta entonces a Plusa por su cuenta
    console.error(`[uso] ${app}: ${error.message}`, error.cause);
    respuesta.setHeader("Cache-Control", "public, s-maxage=30");
    respuesta.status(502).json({ error: "sin datos", causa: String(error.message) });
  }
}
