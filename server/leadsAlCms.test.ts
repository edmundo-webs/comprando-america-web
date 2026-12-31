import { GPS_TEXTO, GPS_VERSION } from "../shared/gps";
/**
 * Tanda 1: todos los formularios llegan al CMS por un solo camino
 * (navegador → POST /api/leads → CMS con CMS_API_KEY) y nada se escribe en la
 * base de este sitio.
 *
 * Cada caso de FORMULARIOS reproduce lo que manda ese formulario (mismos
 * campos, mismo sourceSlug); la última prueba revisa en el código fuente que
 * cada formulario de verdad use postCrmLead con ese sourceSlug, para que el
 * caso no se quede desfasado del formulario.
 */
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import express from "express";
import type { AddressInfo } from "node:net";
import fs from "node:fs";
import path from "node:path";

process.env.CMS_API_URL = "https://cms.prueba";
process.env.CMS_API_KEY = "clave-de-prueba";
delete process.env.DATABASE_URL;

// Si algo intentara abrir la base de datos, la prueba lo detecta.
const createPool = vi.fn(() => {
  throw new Error("No se debe abrir la base de datos");
});
const createConnection = vi.fn(() => {
  throw new Error("No se debe abrir la base de datos");
});
vi.mock("mysql2/promise", () => ({ default: { createPool, createConnection }, createPool, createConnection }));

const realFetch = globalThis.fetch;
const cms = vi.fn();

let base = "";
let cerrar: () => void;
let leads: typeof import("./routes/leads");
let cmsLead: typeof import("./_core/cmsLead");

beforeAll(async () => {
  leads = await import("./routes/leads");
  cmsLead = await import("./_core/cmsLead");
  const { trackRouter } = await import("./routes/track");
  const app = express();
  app.use(express.json());
  app.use(leads.leadsRouter);
  app.use(trackRouter);
  const server = app.listen(0);
  await new Promise((r) => server.once("listening", r));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  cerrar = () => server.close();
});

afterAll(() => {
  cerrar?.();
  vi.unstubAllGlobals();
});

beforeEach(() => {
  cms.mockReset();
  cms.mockImplementation(async () => Response.json({ success: true, contactId: 42 }, { status: 201 }));
  vi.stubGlobal("fetch", cms);
});

async function enviarFormulario(cuerpo: Record<string, unknown>, ip = String(Math.random())) {
  return realFetch(`${base}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(cuerpo),
  });
}

function llamadaAlCms() {
  expect(cms).toHaveBeenCalledTimes(1);
  const [url, init] = cms.mock.calls[0] as [string, RequestInit];
  return { url, headers: init.headers as Record<string, string>, cuerpo: JSON.parse(String(init.body)) };
}

const ORIGEN = "https://comprandoamerica.com/";
const utm = { utm_source: "facebook", utm_medium: "ads", utm_campaign: null, utm_content: null };

const consentimientoGps = { aceptado: true, version: GPS_VERSION, fecha: "2026-12-31T21:00:00.000Z" };

/** `archivoSlug`: dónde está escrito el sourceSlug, si no es el mismo archivo del formulario. */
const FORMULARIOS: Array<{ nombre: string; archivo: string; archivoSlug?: string; sourceSlug: string; cuerpo: Record<string, unknown> }> = [
  {
    nombre: "GPS Estratégico — contacto (/gps)",
    archivo: "client/src/pages/GpsPage.tsx",
    sourceSlug: "web_ca_gps",
    cuerpo: { name: "Ada Lovelace", email: "ada@example.com", phone: "+523346766178", sourceSlug: "web_ca_gps", consentimientoGps, hito: "diagnostico_parcial", stage: "partial", gpsFicha: null },
  },
  {
    nombre: "GPS Estratégico — ficha completa (/gps)",
    archivo: "client/src/pages/GpsPage.tsx",
    sourceSlug: "web_ca_gps",
    cuerpo: {
      name: "Ada Lovelace", email: "ada@example.com", phone: "+523346766178", sourceSlug: "web_ca_gps", consentimientoGps,
      hito: "diagnostico_completo", stage: "complete", tags: ["perfil:x"], quizSessionId: "quiz-1",
      gpsFicha: { rutaTitulo: "Ruta patrimonial", perfil: { objetivo: "Proteger" } },
    },
  },
  {
    nombre: "Registro a la Cumbre (/ y /cumbre-digital)",
    archivo: "client/src/hooks/useRegistroCumbre.ts",
    sourceSlug: "web_ca_cumbre",
    cuerpo: { name: "Ada Lovelace", email: "ada@example.com", phone: "+573001234567", sourceSlug: "web_ca_cumbre", hito: "registro_cumbre", stage: "partial", tags: ["fuente:home-cumbre"], eventoUrl: "/cumbre-digital" },
  },
  {
    nombre: "Diagnóstico de estructura — referido (LLC)",
    archivo: "client/src/components/EstructuraFlow.tsx",
    archivoSlug: "client/src/pages/EstructuraEmpresarial.tsx",
    sourceSlug: "web_ca_llc",
    cuerpo: {
      name: "Ada Lovelace", email: "ada@example.com", phone: "+17135550123", sourceSlug: "web_ca_llc",
      hito: "referido_estado_solicitado", stage: "complete", submissionId: "sub-1",
      formFields: [{ label: "Nombre", value: "Ada Lovelace" }, { label: "WhatsApp", value: "+17135550123" }, { label: "Estado elegido", value: "No cubierto" }],
    },
  },
  {
    nombre: "Diagnóstico de estructura — llamada (inversión)",
    archivo: "client/src/components/DiagnosticoEstructura.tsx",
    archivoSlug: "client/src/pages/EstructuraInversion.tsx",
    sourceSlug: "web_ca_inversion",
    cuerpo: {
      name: "Ada Lovelace", email: "ada@example.com", phone: "", sourceSlug: "web_ca_inversion",
      hito: "llamada_diagnostico_solicitada", stage: "complete", submissionId: "sub-2",
      formFields: [{ label: "Nombre", value: "Ada Lovelace" }, { label: "Correo", value: "ada@example.com" }],
    },
  },
  {
    nombre: "GPS de /tu-ruta",
    archivo: "client/src/pages/NuevoHome.tsx",
    sourceSlug: "web_ca_tu_ruta",
    cuerpo: { name: "Ada Lovelace", email: "ada@example.com", phone: "+523346766178", sourceSlug: "web_ca_tu_ruta", hito: "tu_ruta_contacto", stage: "partial", submissionId: "sub-3" },
  },
  {
    nombre: "Solicita más información (/formacion)",
    archivo: "client/src/components/ProspectForm.tsx",
    sourceSlug: "web_ca_formacion",
    cuerpo: {
      name: "Ada Lovelace", email: "ada@example.com", phone: "+34612345678", sourceSlug: "web_ca_formacion",
      hito: "formacion_informacion", stage: "partial",
      formFields: [{ label: "Nombre", value: "Ada Lovelace" }, { label: "Teléfono", value: "+34612345678" }, { label: "País", value: "España" }],
    },
  },
];

describe("cada formulario llega al CMS", () => {
  for (const f of FORMULARIOS) {
    it(f.nombre, async () => {
      const res = await enviarFormulario({ ...f.cuerpo, sourceUrl: ORIGEN, utm });
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ ok: true, entregado: true });

      const { url, headers, cuerpo } = llamadaAlCms();
      expect(url).toBe("https://cms.prueba/api/public/leads");
      expect(headers["x-api-key"]).toBe("clave-de-prueba");
      expect(cuerpo.name).toBe("Ada Lovelace");
      expect(cuerpo.email).toBe("ada@example.com");
      expect(cuerpo.sourceSlug).toBe(f.sourceSlug);
      expect(cuerpo.sourceUrl).toBe(ORIGEN);
      if (f.cuerpo.phone) expect(cuerpo.phone).toBe(f.cuerpo.phone);
      // Llega en E.164: no se marca como pendiente.
      const campos = (cuerpo.formFields ?? []) as Array<{ label: string; value: string }>;
      expect(campos.find((c) => c.label === leads.ETIQUETA_PAIS_PENDIENTE)).toBeUndefined();
      // UTM de la visita, como datos del formulario.
      expect(campos).toContainEqual({ label: "utm_source", value: "facebook" });
      // Solo viajan los campos que la API del CMS conoce.
      expect(cuerpo).not.toHaveProperty("hito");
      expect(cuerpo).not.toHaveProperty("tags");
      expect(cuerpo).not.toHaveProperty("utm");
    });
  }

  it("la ficha del GPS llega completa, para que el equipo la vea en la nota", async () => {
    await enviarFormulario({ ...FORMULARIOS[1].cuerpo, sourceUrl: ORIGEN });
    const { cuerpo } = llamadaAlCms();
    expect(cuerpo.stage).toBe("complete");
    expect(cuerpo.quizSessionId).toBe("quiz-1");
    expect(cuerpo.gpsFicha).toEqual({ rutaTitulo: "Ruta patrimonial", perfil: { objetivo: "Proteger" } });
  });

  it("ningún envío abre la base de datos de este sitio", () => {
    expect(createPool).not.toHaveBeenCalled();
    expect(createConnection).not.toHaveBeenCalled();
  });

  it("cada formulario del código usa postCrmLead con su sourceSlug", () => {
    const leer = (archivo: string) => fs.readFileSync(path.resolve(__dirname, "..", archivo), "utf8");
    for (const f of FORMULARIOS) {
      expect(leer(f.archivo), f.archivo).toMatch(/postCrmLead\(|enviarLead\(/);
      expect(leer(f.archivoSlug ?? f.archivo), f.archivoSlug ?? f.archivo).toContain(`"${f.sourceSlug}"`);
    }
  });
});

describe("teléfono sin código de país (CLAUDE.md §5)", () => {
  it("no se rechaza ni se completa: se manda como llegó y se marca pendiente", async () => {
    const res = await enviarFormulario({ name: "Ada", email: "ada@example.com", phone: "33 4676 6178", sourceSlug: "web_ca_cumbre" });
    expect(res.status).toBe(200);
    const { cuerpo } = llamadaAlCms();
    expect(cuerpo.phone).toBe("33 4676 6178");
    expect(cuerpo.formFields).toContainEqual({
      label: "Código de país del teléfono",
      value: "pendiente (llegó como: 33 4676 6178)",
    });
  });

  it("también revisa el WhatsApp que viene dentro de los datos del formulario", async () => {
    await enviarFormulario({ name: "Ada", sourceSlug: "web_ca_llc", formFields: [{ label: "WhatsApp", value: "5551234567" }] });
    const { cuerpo } = llamadaAlCms();
    expect(cuerpo.formFields).toContainEqual({ label: "Código de país del teléfono", value: "pendiente (llegó como: 5551234567)" });
  });

  it("un formulario sin email pero con teléfono se acepta: no se inventa un email", async () => {
    await enviarFormulario({ name: "Ada", phone: "+523346766178", sourceSlug: "web_ca_gps", consentimientoGps });
    const { cuerpo } = llamadaAlCms();
    expect(cuerpo).not.toHaveProperty("email");
    expect(cuerpo.phone).toBe("+523346766178");
  });
});

describe("POST /api/leads — protecciones", () => {
  it("sin nombre o sin forma de contacto responde 400 y no llama al CMS", async () => {
    expect((await enviarFormulario({ email: "ada@example.com" })).status).toBe(400);
    expect((await enviarFormulario({ name: "Ada" })).status).toBe(400);
    expect(cms).not.toHaveBeenCalled();
  });

  it("el campo trampa se contesta como éxito sin enviar nada al CMS", async () => {
    const res = await enviarFormulario({ name: "Bot", email: "bot@example.com", website: "http://spam" });
    expect(await res.json()).toEqual({ ok: true, entregado: true });
    expect(cms).not.toHaveBeenCalled();
  });

  it("si el CMS no responde, al visitante se le confirma igual (el servidor reintenta)", async () => {
    cms.mockRejectedValueOnce(new Error("ECONNREFUSED"));
    const res = await enviarFormulario({ name: "Ada", email: "ada@example.com", sourceSlug: "web_ca_gps", consentimientoGps });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, entregado: false });
  });

  it("limita los envíos seguidos desde una misma IP", async () => {
    let ultimo = 0;
    for (let i = 0; i < 31; i++) ultimo = (await enviarFormulario({ name: "Ada", email: "ada@example.com" }, "10.0.0.9")).status;
    expect(ultimo).toBe(429);
  });
});

describe("enviarAlCms — reintentos y registro", () => {
  const cuerpo = { name: "Ada", email: "ada@example.com" };

  it("reintenta en segundo plano un error pasajero hasta entregar", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce(new Response("caído", { status: 503 }))
      .mockResolvedValueOnce(new Response("{}", { status: 201 }));
    const tareas: Array<() => void> = [];
    const r = await cmsLead.enviarAlCms("/api/public/leads", cuerpo, { fetchImpl, programar: (fn) => tareas.push(fn), esperas: [1, 1] });
    expect(r.entregado).toBe(false);
    await tareas.shift()!();
    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(tareas).toHaveLength(0);
  });

  it("si nunca entra, deja el envío completo en el registro del servidor", async () => {
    const errores: string[] = [];
    const spy = vi.spyOn(console, "error").mockImplementation((...a) => void errores.push(a.join(" ")));
    const fetchImpl = vi.fn().mockResolvedValue(new Response("caído", { status: 500 }));
    const tareas: Array<() => Promise<void> | void> = [];
    await cmsLead.enviarAlCms("/api/public/leads", cuerpo, { fetchImpl, programar: (fn) => tareas.push(fn), esperas: [1, 1] });
    while (tareas.length) await tareas.shift()!();
    spy.mockRestore();
    expect(fetchImpl).toHaveBeenCalledTimes(3);
    expect(errores.join("\n")).toContain("ENVIO FALLIDO");
    expect(errores.join("\n")).toContain("ada@example.com");
  });

  it("un 400 del CMS no se reintenta (daría el mismo error) y queda en el registro", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const fetchImpl = vi.fn().mockResolvedValue(new Response("Payload inválido", { status: 400 }));
    const programar = vi.fn();
    const r = await cmsLead.enviarAlCms("/api/public/leads", cuerpo, { fetchImpl, programar });
    expect(r).toMatchObject({ entregado: false, status: 400, reintentable: false });
    expect(programar).not.toHaveBeenCalled();
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });
});

describe("CMS ocupado (fila de altas llena)", () => {
  const cuerpo = { name: "Ada", email: "ada@example.com" };
  const ocupado = () =>
    new Response(JSON.stringify({ success: false, error: "Estamos recibiendo muchos registros, intenta en unos segundos.", retryAfter: 5 }), {
      status: 503,
      headers: { "Retry-After": "0" },
    });

  it("espera lo que pide el CMS y reintenta una sola vez", async () => {
    const fetchImpl = vi.fn().mockResolvedValueOnce(ocupado()).mockResolvedValueOnce(new Response("{}", { status: 201 }));
    const esperar = vi.fn(async () => {});
    const programar = vi.fn();
    const r = await cmsLead.enviarAlCms("/api/public/leads", cuerpo, { fetchImpl, esperar, programar });
    expect(r).toMatchObject({ entregado: true, status: 201 });
    expect(esperar).toHaveBeenCalledTimes(1);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(programar).not.toHaveBeenCalled();
  });

  it("si sigue ocupado, avisa y deja un último intento a los 60 s que sí entrega", async () => {
    const errores: string[] = [];
    const spy = vi.spyOn(console, "error").mockImplementation((...a) => void errores.push(a.join(" ")));
    const avisos = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetchImpl = vi.fn()
      .mockResolvedValueOnce(ocupado())
      .mockResolvedValueOnce(ocupado())
      .mockResolvedValueOnce(new Response("{}", { status: 201 }));
    const tareas: Array<{ fn: () => Promise<void> | void; ms: number }> = [];
    const r = await cmsLead.enviarAlCms("/api/public/leads", cuerpo, { fetchImpl, esperar: async () => {}, programar: (fn, ms) => void tareas.push({ fn, ms }) });
    expect(r).toMatchObject({ entregado: false, ocupado: true });
    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(tareas).toHaveLength(1);
    expect(tareas[0].ms).toBe(cmsLead.ULTIMO_INTENTO_OCUPADO_MS);
    expect(cmsLead.ULTIMO_INTENTO_OCUPADO_MS).toBe(60_000);
    await tareas[0].fn();
    spy.mockRestore();
    avisos.mockRestore();
    expect(fetchImpl).toHaveBeenCalledTimes(3);
    expect(errores.join("\n")).not.toContain("ENVIO FALLIDO");
  });

  it("si el último intento también falla, queda en el registro con «ENVIO FALLIDO» y no hay más", async () => {
    const errores: string[] = [];
    const spy = vi.spyOn(console, "error").mockImplementation((...a) => void errores.push(a.join(" ")));
    const avisos = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetchImpl = vi.fn().mockImplementation(async () => ocupado());
    const tareas: Array<() => Promise<void> | void> = [];
    await cmsLead.enviarAlCms("/api/public/leads", cuerpo, { fetchImpl, esperar: async () => {}, programar: (fn) => void tareas.push(fn) });
    expect(errores.join("\n")).not.toContain("ENVIO FALLIDO");
    await tareas.shift()!();
    spy.mockRestore();
    avisos.mockRestore();
    expect(fetchImpl).toHaveBeenCalledTimes(3);
    expect(tareas).toHaveLength(0);
    expect(errores.join("\n")).toContain("ENVIO FALLIDO");
    expect(errores.join("\n")).toContain("ada@example.com");
  });

  it("nunca espera más de 5 s, aunque el CMS pida más", async () => {
    const fetchImpl = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ retryAfter: 60 }), { status: 503, headers: { "Retry-After": "60" } }))
      .mockResolvedValueOnce(new Response("{}", { status: 201 }));
    const esperar = vi.fn(async () => {});
    await cmsLead.enviarAlCms("/api/public/leads", cuerpo, { fetchImpl, esperar });
    expect(esperar).toHaveBeenCalledWith(cmsLead.ESPERA_OCUPADO_MAX_MS);
  });

  it("un 503 sin el aviso del CMS (servicio caído) sigue el reintento en segundo plano de siempre", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("Service Unavailable", { status: 503 }));
    const esperar = vi.fn(async () => {});
    const programar = vi.fn();
    const r = await cmsLead.enviarAlCms("/api/public/leads", cuerpo, { fetchImpl, esperar, programar, esperas: [1] });
    expect(r).toMatchObject({ entregado: false, reintentable: true });
    expect(esperar).not.toHaveBeenCalled();
    expect(programar).toHaveBeenCalledTimes(1);
  });

  it("el formulario recibe 503 con el mensaje para el visitante", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    cms.mockImplementation(async () => ocupado());
    const res = await enviarFormulario({ name: "Ada", email: "ada@example.com", sourceSlug: "web_ca_gps", consentimientoGps }, "10.0.0.77");
    spy.mockRestore();
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ ok: false, ocupado: true, error: cmsLead.MENSAJE_OCUPADO });
    expect(cms).toHaveBeenCalledTimes(2);
  });

  it("el navegador muestra el mismo mensaje (contacto, Cumbre y diagnósticos)", () => {
    const leer = (p: string) => fs.readFileSync(path.resolve(__dirname, "..", p), "utf8");
    const crm = leer("client/src/lib/crm.ts");
    expect(crm).toContain(`export const MENSAJE_OCUPADO = "${cmsLead.MENSAJE_OCUPADO}"`);
    expect(crm).toMatch(/res\.status === 503\) return "ocupado"/);
    expect(crm).toMatch(/if \(r === "ocupado"\) toast\.error\(MENSAJE_OCUPADO\)/);
    for (const f of ["client/src/components/ProspectForm.tsx", "client/src/hooks/useRegistroCumbre.ts"]) {
      expect(leer(f)).toMatch(/envio === "ocupado" \? MENSAJE_OCUPADO/);
    }
    expect(leer("server/routers.ts")).toMatch(/envio\.ocupado[\s\S]*TOO_MANY_REQUESTS[\s\S]*MENSAJE_OCUPADO/);
  });
});

describe("/api/track/diagnostic ya no guarda", () => {
  it("responde ok sin escribir", async () => {
    const res = await realFetch(`${base}/api/track/diagnostic`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile: "explorador", nombre: "Ada", email: "ada@example.com" }),
    });
    expect(await res.json()).toEqual({ ok: true, stored: false });
    expect(createPool).not.toHaveBeenCalled();
  });
});

describe("GPS · privacidad y acuse de la ficha", () => {
  const ficha = {
    name: "Prueba", email: "prueba@example.invalid", sourceSlug: "web_ca_gps", consentimientoGps,
    stage: "complete", quizSessionId: "prueba-local",
    gpsFicha: { perfil: { capital: "rango-privado" }, respuestas: { notasAdicionales: "secreto-ficticio" } },
  };

  it.each([200, 201])("confirma %s con contacto sin revelar su ID al navegador", async (status) => {
    cms.mockResolvedValueOnce(Response.json({ success: true, contactId: 42 }, { status }));
    const res = await enviarFormulario(ficha);
    expect(await res.json()).toEqual({ ok: true, entregado: true });
    expect(llamadaAlCms().cuerpo.gpsFicha).toEqual(ficha.gpsFicha);
  });

  it("un registro retenido no genera un segundo envío ni da la ficha por guardada", async () => {
    cms.mockResolvedValueOnce(Response.json({ success: true, received: true }, { status: 202 }));
    const res = await enviarFormulario(ficha);
    expect(res.status).toBe(202);
    expect(await res.json()).toEqual({ ok: true, entregado: false });
    expect(cms).toHaveBeenCalledTimes(1);
  });

  it.each([200, 400, 500])("fallo o acuse incompleto %s sin ficha, datos ni respuesta del CMS en el registro", async (status) => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      const programar = vi.fn();
      const fake = vi.fn(async () => Response.json({ success: true, ...ficha }, { status }));
      const r = await cmsLead.enviarAlCms("/api/public/leads", ficha, { fetchImpl: fake, programar, esperar: async () => {} });
      expect(r.entregado).toBe(false);
      expect(fake).toHaveBeenCalledTimes(status === 500 ? 2 : 1);
      expect(programar).not.toHaveBeenCalled();
      expect(spy.mock.calls).toEqual([["[cms-lead] GPS sin confirmar", status]]);
    } finally { spy.mockRestore(); }
  });

  it("recupera un fallo temporal conservando el identificador del diagnóstico", async () => {
    const fake = vi.fn().mockRejectedValueOnce(new Error("sin conexión"))
      .mockResolvedValueOnce(Response.json({ success: true, contactId: 42 }));
    const r = await cmsLead.enviarAlCms("/api/public/leads", ficha, { fetchImpl: fake, esperar: async () => {} });
    expect(r.entregado).toBe(true);
    expect(fake.mock.calls[0][1].body).toEqual(fake.mock.calls[1][1].body);
  });

  it("protege el contacto parcial incluso si el CMS devuelve sus datos en un error", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      cms.mockResolvedValueOnce(Response.json(ficha, { status: 400 }));
      await enviarFormulario({ ...ficha, stage: "partial", gpsFicha: null });
      expect(spy.mock.calls).toEqual([["[cms-lead] GPS sin confirmar", 400]]);
    } finally { spy.mockRestore(); }
  });
});

describe("Autorización previa del GPS", () => {
  it.each([undefined, null, false, { ...consentimientoGps, aceptado: false },
    { ...consentimientoGps, aceptado: "true" }, { ...consentimientoGps, version: "anterior" },
    { ...consentimientoGps, fecha: "inválida" }])("rechaza la autorización incompleta o no vigente %#", async permiso => {
    for (const formulario of FORMULARIOS.slice(0, 2)) {
      const res = await enviarFormulario({ ...formulario.cuerpo, consentimientoGps: permiso }, "10.3.0.17");
      expect(res.status).toBe(400);
      expect(cms).not.toHaveBeenCalled();
    }
  });

  it("no reenvía la ficha con otra fuente o etapa", async () => {
    for (const cambio of [{ sourceSlug: "otro" }, { stage: "partial" }, { gpsFicha: null }]) {
      const res = await enviarFormulario({ ...FORMULARIOS[1].cuerpo, ...cambio }, "10.3.0.18");
      expect(res.status).toBe(400);
      expect(cms).not.toHaveBeenCalled();
    }
  });

  it.each([0, 1])("registra en el CMS la versión, el texto y la fecha de aceptación del paso %i", async i => {
    await enviarFormulario({ ...FORMULARIOS[i].cuerpo, consentimientoGps: { ...consentimientoGps, texto: "otro" } }, "10.3.0.19");
    const data = llamadaAlCms().cuerpo;
    expect(data.formFields).toContainEqual({ label: "Autorización GPS",
      value: "Aceptada · " + GPS_VERSION + " · " + consentimientoGps.fecha + " (navegador) · " + GPS_TEXTO });
    expect(data).not.toHaveProperty("consentimientoGps");
  });
});
