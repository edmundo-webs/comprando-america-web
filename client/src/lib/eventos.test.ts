import { describe, expect, it } from "vitest";
import { CUMBRE_BLOQUES, aEvento, cartel, diasDelEvento, ediciones, fechaHoraCdmx, mensajeAplicar, proximaCumbre, type EventoApi } from "./eventos";

// Datos ficticios con la forma que manda GET /api/public/eventos del CMS.
function api(over: Partial<EventoApi> = {}): EventoApi {
  return {
    slug: "cumbre-ficticia", type: "Cumbre", typeSlug: "cumbre",
    startsAt: "2026-11-14T16:00:00.000Z", endsAt: "2026-11-14T22:00:00.000Z", allDay: false, kicker: "2ª Cumbre Ficticia", title: "Título ficticio",
    summary: "Resumen", objective: "Objetivo", why: "Por qué", modalityLabel: "Online",
    location: null, platform: "Facebook y YouTube", priceLabel: "Gratuito",
    imageUrl: "https://res.cloudinary.com/demo/image/upload/v1/comprando-america/eventos/flyer.jpg",
    registrationUrl: null, programUrl: null, cancelled: false,
    dateLabel: "Sábado 14 de noviembre, 2026", rangeLabel: "Sábado 14 de noviembre de 2026",
    scheduleLabel: "6 horas · 10:00 AM Houston / 10:00 AM Ciudad de México",
    agenda: [], liveStream: null,
    ...over,
  };
}

describe("eventos del CMS", () => {
  it("la Cumbre trae sus bloques y el registro", () => {
    const e = aEvento(api());
    expect(e.tipo).toBe("Online · Gratuito");
    expect(e.lugar).toBe("Facebook y YouTube");
    expect(e.bloques).toBe(CUMBRE_BLOQUES);
    expect(e.cta).toBe("Ver programa y registrarme");
    expect(e.horario).toContain("Houston");
  });

  it("un viaje trae su agenda con el día de la semana", () => {
    const e = aEvento(api({
      slug: "iw-ficticia", type: "Investment Week", typeSlug: "investment-week", allDay: true,
      startsAt: "2026-11-03T08:00:00.000Z", endsAt: "2026-11-08T08:00:00.000Z", location: "Ciudad Ficticia", modalityLabel: "Presencial", priceLabel: null,
      agenda: [{ date: "2026-11-03", label: "Martes 3 de noviembre", title: "Llegada", description: null }],
    }));
    expect(e.tipo).toBe("Presencial");
    expect(e.lugar).toBe("Ciudad Ficticia");
    expect(e.bloques).toBeUndefined();
    expect(e.agenda).toEqual([{ fecha: "Martes 3 de noviembre", titulo: "Llegada" }]);
    expect(e.cta).toBe("Ver el programa");
    expect(ediciones([e])).toHaveLength(1);
  });

  it("la transmisión: botón con liga, o el aviso del CMS", () => {
    expect(aEvento(api({ liveStream: { state: "abierta", url: "https://youtube.example/live", message: null } })).transmision)
      .toEqual({ url: "https://youtube.example/live", mensaje: null });
    expect(aEvento(api({ liveStream: { state: "antes", url: null, message: "La transmisión estará disponible aquí el día del evento." } })).transmision?.mensaje)
      .toContain("día del evento");
    expect(aEvento(api()).transmision).toBeNull();
  });

  it("la imagen se pide recortada a cartel", () => {
    expect(cartel("https://res.cloudinary.com/demo/image/upload/v1/a.jpg"))
      .toBe("https://res.cloudinary.com/demo/image/upload/c_fill,w_700,h_875,g_auto,q_auto,f_auto/v1/a.jpg");
    expect(cartel("https://res.cloudinary.com/demo/image/upload/c_fill,w_10/v1/a.jpg")).toBe("https://res.cloudinary.com/demo/image/upload/c_fill,w_10/v1/a.jpg");
    expect(cartel("https://otro.example/a.jpg")).toBe("https://otro.example/a.jpg");
    expect(cartel(null)).toBe("");
  });

  it("la próxima Cumbre prefiere la que sigue en pie", () => {
    const cancelada = aEvento(api({ slug: "a", cancelled: true }));
    const vigente = aEvento(api({ slug: "b" }));
    expect(proximaCumbre([cancelada, vigente])?.id).toBe("b");
    expect(proximaCumbre([cancelada])?.id).toBe("a");
    expect(proximaCumbre([])).toBeUndefined();
  });

  it("reconoce cada tipo por su clave, aunque lo renombren en el CMS", () => {
    const renombrada = aEvento(api({ type: "Gran Cumbre Anual" }));
    expect(renombrada.bloques).toBe(CUMBRE_BLOQUES);
    expect(proximaCumbre([renombrada])?.id).toBe("cumbre-ficticia");
    // Un tipo que se llame «Cumbre» pero con otra clave no es la Cumbre del sitio.
    const otra = aEvento(api({ slug: "otra", type: "Cumbre", typeSlug: "cumbre-2" }));
    expect(otra.bloques).toBeUndefined();
    expect(proximaCumbre([otra])).toBeUndefined();
  });

  it("la fecha confirmada de la Cumbre, en hora de Ciudad de México", () => {
    expect(fechaHoraCdmx(aEvento(api()))).toBe("Sábado 14 de noviembre · 10:00 a. m. (hora de Ciudad de México)");
    expect(fechaHoraCdmx(aEvento(api({ startsAt: "2026-11-14T22:30:00.000Z" })))).toBe("Sábado 14 de noviembre · 4:30 p. m. (hora de Ciudad de México)");
  });

  it("los días y el mensaje de WhatsApp salen del CMS", () => {
    const iw = aEvento(api({ slug: "iw", type: "Investment Week", typeSlug: "investment-week", title: "Investment Week · Ciudad Ficticia",
      dateLabel: "3 al 7 de noviembre, 2026", allDay: true, startsAt: "2026-11-03T08:00:00.000Z", endsAt: "2026-11-08T08:00:00.000Z" }));
    expect(diasDelEvento(iw)).toBe(5);
    expect(diasDelEvento(aEvento(api()))).toBeNull();
    expect(mensajeAplicar([iw])).toBe("Hola, me interesa aplicar a Investment Week · Ciudad Ficticia (3 al 7 de noviembre, 2026).");
    expect(mensajeAplicar([])).toBe("Hola, me interesa aplicar a Investment Week.");
  });

  it("nada de Zoom en lo que dibuja el sitio", () => {
    const conExtra = { ...api(), memberJoinUrl: "https://zoom.example/j/1" } as EventoApi;
    expect(JSON.stringify(aEvento(conExtra))).not.toContain("zoom");
  });
});

describe("Confirmación de la tercera Cumbre Digital", () => {
  const enero = api({
    slug: "cumbre-digital-monterrey", kicker: "Fecha tentativa",
    startsAt: "2027-01-16T15:00:00.000Z", endsAt: "2027-01-16T22:00:00.000Z",
    rangeLabel: "Sábado 16 de enero de 2027",
    registrationUrl: "https://example.org/registro", scheduleLabel: "7 horas · 9:00 AM Ciudad de México",
  });
  it("confirma la fecha de enero y conserva los datos de registro", () => {
    expect(aEvento(enero)).toMatchObject({
      kicker: "3.ª Cumbre Digital", rango: "Fecha confirmada · Sábado 16 de enero de 2027",
      inicio: enero.startsAt, fin: enero.endsAt, horario: "9:00 a. m. a 4:00 p. m. (hora de Ciudad de México)", registro: enero.registrationUrl,
    });
  });
  it("respeta cancelaciones, reprogramaciones, otras ediciones y actualizaciones del CMS", () => {
    for (const edit of [{ cancelled: true }, { slug: "otra" }, { typeSlug: "otro" },
      { startsAt: "2027-01-17T15:00:00.000Z" }, { endsAt: "2027-01-16T23:00:00.000Z" },
      { allDay: true }, { modalityLabel: "Presencial" }, { kicker: "Pospuesta" }]) {
      const e = { ...enero, ...edit };
      expect(aEvento(e)).toMatchObject({ kicker: e.kicker, rango: e.rangeLabel });
    }
  });
});
