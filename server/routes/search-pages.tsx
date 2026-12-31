import { pageCopy } from "../../shared/page-copy";
import type { Request, Response, NextFunction } from "express";
import React from "react";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const escape = (v: string) => v.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const cache = new Map<string,string>();
export function searchPages(req: Request, res: Response, next: NextFunction) {
 if (req.method !== "GET" && req.method !== "HEAD") return next();
 const route = req.path.replace(/\/$/, "") || "/";
 if (route === "/visa-e2-inversion-en-estados-unidos") return res.redirect(301, "/visa-e2-inversionista-usa");
 const reviewed = pageCopy(route);
 const page = PAGES[route];
 if (!page && (!reviewed || route.startsWith("/blog/") || route.startsWith("/news/") || route === "/for-ai")) return next();
 const entry = { ...page, ...reviewed };
 // Same complete component tree for visitors and crawlers, without UA sniffing.
 try {
  if (!cache.has(route)) {
   const filename = process.env.NODE_ENV === "production"
    ? path.join(path.dirname(fileURLToPath(import.meta.url)), "public/index.html")
    : path.join(process.cwd(), "dist/public/index.html");
   if (!fs.existsSync(filename)) return next();
   const queryClient = new QueryClient({defaultOptions:{queries:{retry:false}}});
   const body = page ? renderToString(<QueryClientProvider client={queryClient}><Router ssrPath={route}>{entry.element}</Router></QueryClientProvider>)
    .replace(/<form(?![^>]*\bmethod=)/g, '<form method="post"')
    .replace(/style="[^"]*opacity:\s*0(?:;[^"]*)?"/g, attr => attr.replace(/opacity:\s*0/, "opacity:1")) : "";
   queryClient.clear();
   let html = fs.readFileSync(filename, "utf8");
   html = html.replace(/<title>[\s\S]*?<\/title>/gi, "").replace(/<meta\b[^>]*(?:name|property)=["'](?:description|keywords|og:[^"']*|twitter:[^"']*)["'][^>]*>/gi, "")
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "")
    .replace(/<link\b[^>]*hreflang=["'][^"']*["'][^>]*>/gi, "")
    .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, "");
   const canonical=SITE+route;
   const pageType = ["/blog","/news"].includes(route) ? "CollectionPage" : route === "/contacto" ? "ContactPage" : route === "/quienes-somos" ? "AboutPage" : "WebPage";
   const schema=[{"@context":"https://schema.org","@type":pageType,url:canonical,name:entry.title,description:entry.description},{"@context":"https://schema.org","@type":"Organization",name:BRAND,url:SITE,description:"Comprando América es una comunidad privada para empresarios e inversionistas latinoamericanos interesados en inversiones y bienes raíces en Estados Unidos. Publica contenido educativo, experiencias empresariales y conversaciones con especialistas. Es una marca privada independiente de las agencias e iniciativas gubernamentales estadounidenses. Su contenido y la participación en la comunidad no garantizan resultados de inversión ni decisiones migratorias."}, ...(entry.schema ? [entry.schema] : [])];
   const head=`<title>${escape(entry.title)}</title><meta name="description" content="${escape(entry.description)}"><link rel="canonical" href="${canonical}"><meta property="og:type" content="website"><meta property="og:site_name" content="${BRAND}"><meta property="og:title" content="${escape(entry.title)}"><meta property="og:description" content="${escape(entry.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${IMAGE}"><meta name="twitter:url" content="${canonical}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(entry.title)}"><meta name="twitter:description" content="${escape(entry.description)}"><meta name="twitter:image" content="${IMAGE}"><script type="application/ld+json" data-page-schema="true">${JSON.stringify(schema).replace(/</g,"\\u003c")}</script>`;
   html=html.replace("</head>",() => head+"</head>").replace(/<div id="root">\s*<\/div>/,()=>`<div id="root">${body}</div>`);
   if (!html.includes(body)) throw new Error("SPA root not found");
   cache.set(route,html);
  }
  res.type("html").send(cache.get(route));
 } catch(error) { console.error("[search-pages] render failed",error);next(error); }
}

import Contacto, { CONTACT_SEO } from "../../client/src/pages/Contacto";
import Home, { PAGE_SEO } from "../../client/src/pages/Home";
import VisaE2 from "../../client/src/pages/VisaE2";
import EstructuraInversion, { PAGE_SEO as STRUCTURE_SEO } from "../../client/src/pages/EstructuraInversion";
import { INVESTOR_SEO, INVESTOR_SCHEMA } from "../../shared/investor-search";
const SITE="https://comprandoamerica.com", BRAND="Comprando América", IMAGE="https://res.cloudinary.com/dgruohz6f/image/upload/v1773439317/comprando-america/smuMGomxJclpEXzg.png";
const PAGES: Record<string,{title:string;description:string;schema?:object;element:React.ReactNode}> = {
 [CONTACT_SEO.path]: {...CONTACT_SEO,element:<Contacto/>},
 "/": {...PAGE_SEO,element:<Home/>},
 [CLUB_SEO.path]: {...CLUB_SEO,element:<ClubInversion/>},
 [OPPORTUNITIES_SEO.path]: {...OPPORTUNITIES_SEO,element:<Oportunidades/>},
 [COMPANY_SEO.path]: {...COMPANY_SEO,element:<EstructuraEmpresarial/>},
 [INVESTOR_SEO.path]: {...INVESTOR_SEO,schema:INVESTOR_SCHEMA,element:<VisaE2/>},
 [STRUCTURE_SEO.path]: {...STRUCTURE_SEO,element:<EstructuraInversion/>}
};

import ClubInversion, { PAGE_SEO as CLUB_SEO } from "../../client/src/pages/ClubInversion";
import Oportunidades, { PAGE_SEO as OPPORTUNITIES_SEO } from "../../client/src/pages/Oportunidades";
import EstructuraEmpresarial, { PAGE_SEO as COMPANY_SEO } from "../../client/src/pages/EstructuraEmpresarial";
