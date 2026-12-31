import { describe, it, expect } from "vitest";
import { limitarClicGps } from "./_core/gpsAnalytics";
import { GPS_CTA } from "../shared/gps";

describe("Privacidad de las estadísticas del GPS", () => {
  const antiguo = {
    cta: GPS_CTA, location: "/gps", sessionId: "id-ficticio",
    destination: "https://wa.me/000?text=datos-ficticios", referrer: "https://example.invalid/?nombre=dato",
    userAgent: "prueba", utmSource: "origen", utmCampaign: "campaña", id: 7,
  };
  it("limpia el registro anterior sin modificar la fila histórica", () => {
    const clean = limitarClicGps(antiguo);
    expect(clean).toEqual({
      id: 7, cta: GPS_CTA, location: "/gps", destination: null, sessionId: null,
      referrer: null, userAgent: null, utmSource: null, utmCampaign: null,
    });
    expect(antiguo.destination).toContain("datos-ficticios");
    expect(limitarClicGps({ ...antiguo, location: null }).destination).toBeNull();
  });
  it("conserva las métricas de otros formularios", () => {
    const otro = { ...antiguo, cta: "ejemplo", location: "/contacto" };
    expect(limitarClicGps(otro)).toBe(otro);
  });
});
