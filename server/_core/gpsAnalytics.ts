import { GPS_CTA } from "../../shared/gps";

// También protege clics de pestañas abiertas antes del cambio y la lectura
// administrativa de registros antiguos, sin borrar datos históricos.
export function limitarClicGps<T extends { cta: string; location?: string | null }>(row: T) {
  if (row.cta !== GPS_CTA && row.location !== "/gps") return row;
  return {
    ...row, location: "/gps", destination: null, sessionId: null,
    referrer: null, userAgent: null, utmSource: null, utmCampaign: null,
  };
}
