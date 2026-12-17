// Reproduit le contrôleur PHP (controller.php) pour les adresses qui dépendent des paramètres ou de la langue :
// « / », « /index.php » (avec ?page=…&lang=…) et « /home », « /articles », « /contact » (sans langue).
// public/_routes.json limite la Function à ces adresses ; tout le reste est servi en fichier statique.
//
// Règles du PHP : page inconnue -> accueil ; langue = paramètre « lang » s'il est valide, sinon les deux premières
// lettres de la première langue d'Accept-Language, sinon l'anglais. Seule différence : le PHP retenait en session la
// dernière langue passée en paramètre ; ici, chaque requête est traitée seule.
const PAGES = ["home", "articles", "contact"];
const LANGUAGES = ["fr", "en"];
const DEFAULT_LANGUAGE = "en";

function browserLanguage(request) {
  const acceptLanguage = request.headers.get("Accept-Language") ?? "";
  return acceptLanguage.split(",")[0].trim().slice(0, 2).toLowerCase();
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const pageInPath = url.pathname.slice(1);

  let page = PAGES.includes(pageInPath) ? pageInPath : url.searchParams.get("page");
  if (!PAGES.includes(page)) {
    page = "home";
  }

  let language = url.searchParams.get("lang");
  if (!LANGUAGES.includes(language)) {
    const fromBrowser = browserLanguage(request);
    language = LANGUAGES.includes(fromBrowser) ? fromBrowser : DEFAULT_LANGUAGE;
  }

  const asset = await env.ASSETS.fetch(new URL(`/${page}-${language}`, url));
  const response = new Response(asset.body, asset);
  response.headers.append("Vary", "Accept-Language");
  // _headers ne s'applique pas aux réponses d'une Function : le noindex des adresses pages.dev se pose ici.
  if (url.hostname.endsWith(".pages.dev")) {
    response.headers.set("X-Robots-Tag", "noindex");
  }
  return response;
}
