import type {Request, Response, NextFunction} from "express";

const aliases: Record<string, string> = {
  "/membresia/": "/membresia",
  "/formacion/": "/formacion",
  "/expansion-internacional-empresas/": "/expansion-internacional-empresas",
  "/estructura-de-inversion-en-usa/": "/estructura-de-inversion-en-usa",
  "/circulo-cercano": "/grupo-empresarial-edmundo",
  "/cumbre-digital-2": "/cumbre-digital"
};
const merged: Record<string, string> = {
  "/news/census-inicios-vivienda-junio-2026-suben-19-permisos-caen-3": "/news/census-hud-inicios-vivienda-junio-2026-suben-19-inversionistas-latam",
  "/news/fed-credito-consumidor-abril-2026-flujo-caja-empresarios-latam": "/news/credito-consumo-eeuu-g19-abril-2026-inversionistas-latam",
  "/news/nar-ventas-viviendas-usadas-mayo-2026-precio-record-inversionistas-latam": "/news/nar-ventas-vivienda-existente-mayo-2026-inventario-inversionistas-latam",
  "/news/census-hud-ventas-viviendas-nuevas-mayo-2026-inventario-inversionistas-latam": "/news/census-hud-ventas-casas-nuevas-mayo-2026-oferta-inversionistas-latam",
  "/news/census-hud-inicios-vivienda-mayo-2026-mercado-inmobiliario-latam": "/news/inicios-vivienda-eeuu-mayo-2026-caen-154-inversionistas-latam"
};
export const mergedNewsSlugs = Object.keys(merged).map(path => path.slice("/news/".length));

export function destination(path:string) {
  return aliases[path] ?? merged[path.replace(/\/$/, "")];
}

export function permanentRedirect(req:Request, res:Response, next:NextFunction) {
  if (!["GET","HEAD"].includes(req.method)) return next();
  const target = destination(req.path);
  if (!target) return next();
  const pos = req.originalUrl.indexOf("?");
  return res.redirect(301, target + (pos < 0 ? "" : req.originalUrl.slice(pos)));
}
