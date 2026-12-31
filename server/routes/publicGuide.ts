/** Public, editorially reviewed sources. Only pass published records to the renderer. */
export type Entry = { title: string; href: string };
export type Section = { heading: string; text?: string; links: Entry[] };
const profile = {
  name: "Comprando América",
  origin: "https://comprandoamerica.com",
  language: "es",
  kicker: "Información y fuentes",
  accent: "#174e94",
  intro:
    "Comprando América es un club de inversión para empresarios e inversionistas latinoamericanos que quieren conocer el mercado de Estados Unidos, abrir una empresa o evaluar oportunidades inmobiliarias.",
  sections: [
    {
      heading: "Quiénes somos y qué servicios prestamos",
      text: "El equipo reúne experiencia en emprendimiento, operación de empresas y bienes raíces. La presentación del equipo detalla la trayectoria de sus integrantes y sus funciones.",
      links: [
        {
          title: "Equipo y trayectoria",
          href: "/quienes-somos",
        },
        {
          title: "Membresía y beneficios del club",
          href: "/membresia",
        },
      ],
    },
    {
      heading: "Cómo evaluar un proyecto en Estados Unidos",
      text: "El punto de partida depende de tu objetivo. Para operar un negocio, revisa cómo funciona una LLC. Si buscas una propiedad, consulta el proceso de evaluación inmobiliaria. Los requisitos migratorios se revisan por separado.",
      links: [
        {
          title: "Constitución de una LLC",
          href: "/estructura-empresarial-en-estados-unidos",
        },
        {
          title: "Bienes raíces en Estados Unidos",
          href: "/bienes-raices-en-usa",
        },
        {
          title: "Información sobre la visa E-2",
          href: "/visa-e2-inversionista-usa",
        },
      ],
    },
    {
      heading: "Dónde consultar noticias y artículos originales",
      text: "El podcast recoge conversaciones con empresarios e inversionistas. En la agenda puedes consultar las fechas y los detalles de cada encuentro.",
      links: [
        {
          title: "Podcast de Comprando América",
          href: "/podcast",
        },
        {
          title: "Agenda de eventos",
          href: "/eventos",
        },
        {
          title: "Artículos",
          href: "/blog",
        },
        {
          title: "Noticias",
          href: "/news",
        },
      ],
    },
  ],
};
const base = profile.origin;
const title = "Información oficial y fuentes de Comprando América™";
const description = "Consulta la actividad de Comprando América™, las vías de contacto y los enlaces a sus artículos, noticias y episodios originales.";
const image = "https://res.cloudinary.com/dgruohz6f/image/upload/v1773439317/comprando-america/smuMGomxJclpEXzg.png";
const en = profile.language === "en";
const clean = (s: string) =>
  s
    .replace(/[\u0000-\u001f<>\[\]]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
function publicUrl(href: string) {
  try {
    const u = new URL(href, base);
    if (u.username || u.password || u.port || u.protocol !== "https:")
      return "";
    if (
      u.origin === base &&
      !u.search &&
      !/^\/(?:admin|api|cms|preview|login|private)(?:\/|$)/i.test(u.pathname)
    )
      return u.href;
    if (
      u.origin === "https://www.youtube.com" &&
      u.pathname === "/watch" &&
      /^[a-zA-Z0-9_-]{11}$/.test(u.searchParams.get("v") || "")
    )
      return u.origin + "/watch?v=" + u.searchParams.get("v");
  } catch {}
  return "";
}
export function renderGuide(extra: Section[], html: boolean) {
  const sections: Section[] = [...profile.sections, ...extra];
  const safe = sections
    .map(s => ({
      ...s,
      links: s.links
        .map(l => ({ title: clean(l.title), href: publicUrl(l.href) }))
        .filter(l => l.title && l.href),
    }))
    .filter(s => s.links.length);
  if (!html) {
    const out = [
      "# " + profile.name,
      "",
      "> " + profile.intro,
      "",
      "- [" + profile.kicker + "](" + base + "/for-ai)",
      "- [Sitemap](" + base + "/sitemap.xml)",
    ];
    for (const s of safe) {
      out.push("", "## " + s.heading, "");
      if (s.text) out.push(s.text, "");
      for (const l of s.links)
        out.push(
          "- [" +
            l.title +
            "](" +
            l.href.replace(/\)/g, "%29").replace(/\(/g, "%28") +
            ")"
        );
    }
    return out.join("\n") + "\n";
  }
  return `<!doctype html>
<html lang="${profile.language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${base}/for-ai"><meta property="og:image" content="${image}"><meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${image}">
<meta name="description" content="${esc(description)}"><link rel="canonical" href="${base}/for-ai">
<style>
*{box-sizing:border-box}body{margin:0;color:#1e2f42;background:#fff;font:17px/1.6 system-ui,sans-serif;overflow-wrap:anywhere}
main,header,footer{max-width:50rem;margin:auto;padding:1.5rem clamp(1rem,5vw,3rem)}header{border-bottom:1px solid #cbd4de}header a{font-weight:700}
a{color:${profile.accent};text-underline-offset:.21em}a:focus-visible{outline:3px solid currentColor;outline-offset:3px}
h1,h2{line-height:1.17;text-wrap:balance}h1{font-size:clamp(2rem,5vw,3.1rem);letter-spacing:-.04em;margin:.45rem 0 1rem}h2{font-size:1.42rem;margin:0 0 .8rem}
small{font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${profile.accent}}section{margin-top:2rem;border-top:1px solid #d8dfe5;padding-top:1.6rem}ul{padding-left:1.2rem}li{margin:.6rem 0}footer{border-top:1px solid #cbd4de;font-size:.95rem}
</style></head><body>
<header><a href="/">← ${esc(profile.name)}</a></header>
<main><small>${esc(profile.kicker)}</small><h1>Comprando América™ en cifras y fuentes oficiales</h1><p>${esc(profile.intro)}</p>
${safe.map(s => `<section><h2>${esc(s.heading)}</h2>${s.text ? `<p>${esc(s.text)}</p>` : ""}<ul>${s.links.map(l => `<li><a href="${esc(l.href)}">${esc(l.title)}</a></li>`).join("")}</ul></section>`).join("\n")}
<section><h2>Cómo verificar nuestros datos</h2><p>Consulta los <a href="/contacto">datos de la empresa</a> y las fuentes enlazadas en cada publicación.</p></section></main><footer><a href="/llms.txt">${en ? "Text version" : "Versión de texto"}</a> · <a href="/sitemap.xml">${en ? "Sitemap" : "Mapa del sitio"}</a></footer></body></html>`;
}
