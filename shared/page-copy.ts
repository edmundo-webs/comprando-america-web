// One set of page titles for the initial HTML, social previews and client navigation.
const pages: Record<string, {title:string; description:string}> = {
  "/": {
    "title": "Invertir y emprender en EE. UU.",
    "description": "Explora opciones para invertir, abrir una empresa o evaluar un proyecto inmobiliario en Estados Unidos. Conoce al equipo y elige por dónde empezar."
  },
  "/for-ai": {
    "title": "Información oficial y fuentes de Comprando América™",
    "description": "Consulta la actividad de Comprando América™, las vías de contacto y los enlaces a sus artículos, noticias y episodios originales."
  },
  "/club-de-inversion-en-estados-unidos": {
    "title": "Club de inversión en Estados Unidos para latinos",
    "description": "Conoce el proceso de evaluación, la dinámica del grupo y las preguntas que conviene resolver antes de solicitar una membresía."
  },
  "/oportunidades-de-inversion-en-estados-unidos": {
    "title": "Oportunidades de inversión en Estados Unidos",
    "description": "Revisa cómo se presentan y analizan los proyectos dentro del grupo, qué información solicitar y cómo evaluar si encajan con tus objetivos."
  },
  "/visa-e2-inversionista-usa": {
    "title": "Visa E-2 para mexicanos y evaluación del negocio",
    "description": "Organiza tus preguntas sobre el negocio, la inversión y la operación antes de consultar a un abogado de inmigración sobre la visa E-2."
  },
  "/estructura-empresarial-en-estados-unidos": {
    "title": "Abrir una LLC en Texas o Florida",
    "description": "Compara Texas y Florida según dónde operarás. Revisa el proceso de apertura, qué incluye el servicio y qué dudas aclarar antes de empezar."
  },
  "/estructura-de-inversion-en-usa": {
    "title": "Estructura de inversión en Estados Unidos",
    "description": "Identifica el activo, los participantes y el objetivo de tu inversión para preparar una revisión de la estructura con tus asesores."
  },
  "/bienes-raices-en-usa": {
    "title": "Bienes raíces en Estados Unidos para inversionistas",
    "description": "Compara propiedades en Estados Unidos por ubicación, gastos, flujo neto y riesgos. Revisa qué información pedir antes de hacer una oferta."
  },
  "/ruta-inmobiliaria-en-estados-unidos": {
    "title": "Ruta Inmobiliaria en Estados Unidos",
    "description": "Conoce la sesión privada de análisis inmobiliario, los perfiles a los que está dirigida y cómo solicitar una invitación."
  },
  "/eventos": {
    "title": "Eventos y visitas para inversionistas en EE. UU.",
    "description": "Explora las sesiones y visitas de Comprando América™. Compara el formato de cada experiencia y consulta cómo participar."
  },
  "/investment-week": {
    "title": "Investment Week y visitas a proyectos en EE. UU.",
    "description": "Consulta el formato de las visitas, los requisitos de participación y los pasos para solicitar acceso a Investment Week."
  },
  "/tierra-estrategica": {
    "title": "Fondo de Tierra Estratégica y criterios de evaluación",
    "description": "Conoce qué terrenos analiza el fondo, cómo funciona el modelo y qué riesgos, plazos y condiciones conviene revisar."
  },
  "/renta-garantizada": {
    "title": "Vivienda en renta con subsidio en Estados Unidos",
    "description": "Revisa cómo se compone el alquiler, qué condiciones debe cumplir la vivienda y qué costos y riesgos conserva el propietario."
  },
  "/activos-disponibles": {
    "title": "Propiedades en Estados Unidos para inversionistas",
    "description": "Consulta las fichas disponibles y compara ubicación, costos y supuestos de renta antes de solicitar información sobre una propiedad."
  },
  "/formacion": {
    "title": "Programa de formación para invertir en EE. UU.",
    "description": "Consulta el temario, los recursos y las condiciones de acceso a la formación de Comprando América™ para inversionistas."
  },
  "/expansion-internacional-empresas": {
    "title": "Expansión de empresas a Estados Unidos",
    "description": "Organiza la entrada de tu empresa al mercado estadounidense. Revisa clientes, operación, recursos y pasos para planear la expansión."
  },
  "/podcast": {
    "title": "Podcast de inversión en EE. UU. de Comprando América™",
    "description": "Encuentra conversaciones sobre negocios, inversión inmobiliaria y experiencias de empresarios latinos en Estados Unidos."
  },
  "/quienes-somos": {
    "title": "Equipo y trayectoria de Comprando América™",
    "description": "Conoce a las personas que integran Comprando América™, su experiencia y el papel del equipo y de los especialistas aliados."
  },
  "/recursos": {
    "title": "Recursos para invertir y emprender en EE. UU.",
    "description": "Encuentra guías, noticias y episodios sobre inversión, empresas y bienes raíces en Estados Unidos, organizados según tu objetivo."
  },
  "/membresia": {
    "title": "Membresía de Comprando América™ y planes de acceso",
    "description": "Compara los planes de membresía, los servicios incluidos y los requisitos de acceso al Grupo Empresarial de Edmundo."
  },
  "/news": {
    "title": "Noticias de inversión y negocios en EE. UU.",
    "description": "Sigue los indicadores de vivienda, las decisiones económicas y los cambios que afectan a empresarios e inversionistas latinos en Estados Unidos."
  },
  "/blog": {
    "title": "Blog de inversión y emprendimiento en EE. UU.",
    "description": "Lee guías y casos sobre negocios, bienes raíces y gestión del riesgo. Identifica las preguntas que conviene hacer antes de invertir."
  },
  "/terminos": {
    "title": "Terms and Conditions | Comprando América™",
    "description": "Read the terms governing access to the Comprando América™ website, including definitions and conditions of use."
  },
  "/privacidad": {
    "title": "Privacy and Cookie Policy | Comprando América™",
    "description": "Read how Comprando América™ handles personal information, cookies and optional analytics on its website."
  },
  "/disclaimers": {
    "title": "Website Disclaimers | Comprando América™",
    "description": "Review the scope and limitations of the information available on the Comprando América™ website."
  },
  "/gps": {
    "title": "Evaluación de proyectos en Estados Unidos",
    "description": "Responde cinco preguntas sobre tus objetivos y explora una ruta para tu negocio, inversión o proyecto familiar en Estados Unidos."
  },
  "/grupo-empresarial-edmundo": {
    "title": "Grupo Empresarial de Edmundo Treviño",
    "description": "Conoce la trayectoria de Edmundo Treviño, la comunidad de empresarios y el proceso para solicitar una conversación de diagnóstico."
  },
  "/arquitectura-patrimonial": {
    "title": "Arquitectura patrimonial en Estados Unidos",
    "description": "Explora cómo ordenar tus objetivos, activos y vehículos patrimoniales antes de evaluar una oportunidad en Estados Unidos."
  },
  "/cumbre-digital": {
    "title": "Cumbre Digital de Comprando América™ del 16 de enero",
    "description": "Consulta el programa de la tercera Cumbre Digital de Comprando América™ del 16 de enero de 2027, el horario de Ciudad de México y el registro."
  },
  "/blog/niveles-y-tipos-de-riesgo-en-una-inversion-2": {
    "title": "Cuánto riesgo asumir según tu objetivo y tu plazo",
    "description": "Compara la búsqueda de crecimiento y la preservación del capital. Examina cómo tu horizonte y tu tolerancia a pérdidas afectan la decisión."
  },
  "/blog/niveles-y-tipos-de-riesgo": {
    "title": "Tipos de riesgo de inversión y cómo clasificarlos",
    "description": "Aprende a distinguir niveles de riesgo bajo, medio y alto, con ejemplos para identificar qué puede salir mal en una inversión."
  },
  "/blog/invertir-bienes-raices-estados-unidos-desde-mexico": {
    "title": "Invertir en bienes raíces en EE. UU. desde México",
    "description": "Siete decisiones antes de comprar una propiedad desde México, desde los gastos y la administración a distancia hasta la salida del proyecto."
  },
  "/blog/plan-de-salida-en-las-inversiones": {
    "title": "Plan de salida de una inversión",
    "description": "Identifica las condiciones que pueden motivar una venta y cómo documentarlas antes de comprometer capital."
  },
  "/blog/empresas-en-tiempos-de-crisis": {
    "title": "Empresas en crisis y decisiones de gestión",
    "description": "Revisa cómo distinguir recortes de corto plazo de cambios operativos que pueden ayudar a una empresa durante una crisis."
  },
  "/blog/sigue-siendo-fuerte-el-dolar": {
    "title": "El dólar y su papel en las reservas mundiales",
    "description": "Explora los factores que sostienen el uso internacional del dólar y cómo ha cambiado su participación en las reservas."
  },
  "/blog/la-importancia-de-los-derivados": {
    "title": "Derivados financieros y cobertura del riesgo",
    "description": "Conoce ejemplos de cobertura con derivados y las preguntas que conviene plantear sobre la exposición a tasas de interés."
  },
  "/blog/consistencia-en-el-trading": {
    "title": "Consistencia y disciplina en el trading",
    "description": "Explora la relación entre planificación, gestión de pérdidas y disciplina a largo plazo en una estrategia de trading."
  },
  "/contacto": {
    "title": "About Us | Comprando América™",
    "description": "Find the company name, mailing address and contact details for USM Investing Group, Inc., the operator of Comprando América™."
  },
  "/news/census-hud-inicios-vivienda-junio-2026-suben-19-inversionistas-latam": {
    "title": "Inicios de vivienda y permisos en junio de 2026",
    "description": "El informe de junio de Census y HUD muestra un repunte de la construcción y menos permisos. Revisa qué cambió en el segmento multifamiliar."
  },
  "/news/credito-consumo-eeuu-g19-abril-2026-inversionistas-latam": {
    "title": "Crédito al consumo en abril de 2026 en EE. UU.",
    "description": "Análisis del informe G.19 de abril de la Reserva Federal y de las preguntas que plantea sobre ventas, cuentas por cobrar y flujo de caja."
  },
  "/news/nar-ventas-vivienda-existente-mayo-2026-inventario-inversionistas-latam": {
    "title": "Ventas y precios de vivienda usada en mayo de 2026",
    "description": "Revisa el informe de mayo de la NAR sobre vivienda usada y cómo comparar el inventario, los precios y las condiciones de una oferta."
  },
  "/news/census-hud-ventas-casas-nuevas-mayo-2026-oferta-inversionistas-latam": {
    "title": "Vivienda nueva en mayo de 2026 en Estados Unidos",
    "description": "Consulta la evolución de las ventas y la oferta de vivienda nueva en mayo y las diferencias que conviene revisar en cada mercado local."
  },
  "/news/inicios-vivienda-eeuu-mayo-2026-caen-154-inversionistas-latam": {
    "title": "Construcción residencial en EE. UU. en mayo de 2026",
    "description": "Compara obras iniciadas, permisos y terminaciones del informe de mayo de Census y HUD para distinguir la oferta actual de la futura."
  }
};
export function pageCopy(path: string) {
  const key = path.replace(/\/$/, "") || "/";
  if (!Object.hasOwn(pages,key)) return undefined;
  // The live event calendar takes precedence after the January edition.
  if (key === "/cumbre-digital" && Date.now() >= Date.parse("2027-01-16T22:00:00Z")) return undefined;
  return pages[key];
}
