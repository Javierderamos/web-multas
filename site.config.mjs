// =============================================================================
//  DATOS DEL DESPACHO — único archivo que hay que rellenar.
//  Todo lo que empieza por "PENDIENTE" aparece en la web y `npm run build`
//  avisa de ello. No publique la web con datos pendientes.
// =============================================================================

export const site = {
  // Dominio definitivo de la web de multas (sin barra final).
  url: "https://triplexabogados.es",

  marca: "Multas de tráfico",
  despacho: "Javier de Ramos Abogados",
  abogado: "Javier de Ramos Gimeno",
  abogadoCorto: "Javier de Ramos",
  colegio: "Ilustre Colegio de la Abogacía de Toledo",
  colegioSigla: "ICA Toledo",
  numColegiado: "2.885",
  desde: 2009,
  titulo: "Licenciado en Derecho", // LSSI art. 10.1.d.2º
  paisTitulo: "España",

  nif: "07234718E", // LSSI art. 10.1.e — obligatorio

  direccion: { calle: "C/ Cardenal Cisneros, 7 (local)", cp: "45200", localidad: "Illescas", provincia: "Toledo" },
  geo: { lat: 40.1260182, lng: -3.8506445 }, // { lat: 40.12, lng: -3.84 } para el enlace «Cómo llegar»

  telefono: "698 418 109",
  telefonoE164: "+34698418109",
  whatsappE164: "34698418109",
  email: "trafico@triplexabogados.es",
  horario: "Lunes a jueves, de 9:00 a 14:00 y de 16:15 a 19:30; viernes, de 9:00 a 14:00 (cita previa)",

  redes: {
    facebook: "https://www.facebook.com/DRGABOGADOSMADRID",
    instagram: "https://www.instagram.com/abogado_deramosjavier/",
    tiktok: "https://www.tiktok.com/@abogadojavierdramos",
  },
  webPrincipal: "https://abogadosillescas.com",

  // Multas de toda España se tramitan por vía telemática; delitos de tráfico, en estos partidos judiciales.
  zonas: ["Illescas", "Toledo", "Madrid", "Valdemoro", "Getafe", "Parla", "Fuenlabrada", "Seseña", "Yuncos", "Esquivias"],

  // Opiniones de Google: actualice nota, número y mes a la vez (texto fijo, no se actualiza solo).
  googleReviewsUrl: "https://www.google.com/maps/place/Javier+De+Ramos+Gimeno+ABOGADO/@40.1260182,-3.8506445,17z/data=!4m8!3m7!1s0xd42288e8a8a3f03:0x71c3f269bed3d110!8m2!3d40.1260182!4d-3.8506445!9m1!1b1!16s%2Fg%2F1264gqjh4?hl=es",
  opiniones: { nota: "4,8", total: 303, fecha: "diciembre de 2026" },
  asistenteIA: true,
};

export const hasPending = (obj = site) => JSON.stringify(obj).match(/PENDIENTE[^"]*/g) || [];
