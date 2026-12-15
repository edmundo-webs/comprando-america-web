/** Owner14709: optional Clarity only on the approved production domain. */
export const CLARITY_CHOICE_KEY = "ca-clarity-choice-v1";
export const CLARITY_SETTINGS_EVENT = "ca:analytics-preferences";
const DOMAIN = "comprandoamerica.com";
type ClarityCall = ((...args: unknown[]) => void) & { q?: IArguments[] };
type ClarityWindow = Window & { clarity?: ClarityCall };
let loaded = false;
let active = false;
export function isClarityProduction() {
  return location.hostname === DOMAIN || location.hostname === `www.${DOMAIN}`;
}
/** Keep private, administrative and interactive financial/intake routes out. */
export function isClarityPublicPath(path = location.pathname) {
  return !/^\/(?:cms|api|perfil|acceso|auth|login|callback|diagnostico|gps|en-vivo|cumbre-digital|home2|tu-ruta|inicio)(?:\/|$)/i.test(path);
}
let guardsInstalled = false;
export function installClarityRouteGuards() {
  if (guardsInstalled) return;
  guardsInstalled = true;
  for (const name of ["pushState", "replaceState"] as const) {
    const original = history[name];
    history[name] = function (data: unknown, unused: string, url?: string | URL | null) {
      if (url && !isClarityPublicPath(new URL(String(url), location.href).pathname)) setClarityEnabled(false);
      return original.call(this, data, unused, url);
    };
  }
  window.addEventListener("popstate", () => { if (!isClarityPublicPath()) setClarityEnabled(false); }, true);
}
export function isTrackingRestricted() {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true || navigator.doNotTrack === "1";
}
export function readClarityChoice() {
  try { const value = localStorage.getItem(CLARITY_CHOICE_KEY); return value === "allow" || value === "deny" ? value : null; } catch { return null; }
}
function clearClarityCookies() {
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name === "_clck" || name === "_clsk") {
      for (const domain of ["", location.hostname, DOMAIN, `.${DOMAIN}`]) {
        document.cookie = `${name}=;Max-Age=0;path=/${domain ? `;domain=${domain}` : ""};SameSite=Lax`;
      }
    }
  }
}
export function setClarityEnabled(allow: boolean) {
  const api = window as ClarityWindow;
  if (!allow || isTrackingRestricted() || !isClarityProduction() || !isClarityPublicPath()) {
    if (loaded && api.clarity) {
      api.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
      api.clarity("stop");
    }
    active = false;
    if (loaded) clearClarityCookies();
    return;
  }
  if (active) return;
  if (!loaded) {
    loaded = true;
    api.clarity = api.clarity || function () { (api.clarity!.q = api.clarity!.q || []).push(arguments); };
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.clarity.ms/tag/zt9tr8fmwg";
    document.head.appendChild(script);
  } else {
    api.clarity?.("start");
  }
  api.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  active = true;
}
export function saveClarityChoice(choice: "allow" | "deny") {
  try { localStorage.setItem(CLARITY_CHOICE_KEY, choice); } catch { /* Choice still applies to this page. */ }
  setClarityEnabled(choice === "allow");
}
export function openAnalyticsPreferences() {
  window.dispatchEvent(new Event(CLARITY_SETTINGS_EVENT));
}
