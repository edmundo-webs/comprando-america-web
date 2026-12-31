// El clic cuenta una acción en la página. La ficha pertenece únicamente al CRM.
export const GPS_CTA = "gps-diagnostico-whatsapp";
export const GPS_AVISO = "Hola, ya completé mi GPS Estratégico de Comprando América™.";
export const GPS_ORIGEN = "web_ca_gps";

// Cambiar la versión cuando cambien las finalidades o el texto de autorización.
export const GPS_VERSION = "gps-2026-12-31-v1";
export const GPS_TEXTO = "Autorizo a Comprando América™ a guardar y usar mis datos de contacto y mis respuestas financieras y patrimoniales para elaborar mi diagnóstico, evaluar si mi perfil es adecuado para una reunión y contactarme por WhatsApp o correo sobre mi solicitud.";
export type ConsentimientoGps = {
  aceptado: true;
  version: typeof GPS_VERSION;
  fecha: string;
};
