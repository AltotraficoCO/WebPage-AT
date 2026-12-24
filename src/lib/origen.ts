declare global {
  interface Window {
    atOrigen?: () => Record<string, string>;
  }
}

/** De dónde llegó la visita (public/site/origen.js). Si ese script no cargó, lo que diga la URL. */
export function leerOrigen(): Record<string, string> {
  if (typeof window === "undefined") return {};
  if (window.atOrigen) return window.atOrigen();
  const params = new URLSearchParams(window.location.search);
  const origen: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
    const val = params.get(key);
    if (val) origen[key] = val;
  }
  return origen;
}
