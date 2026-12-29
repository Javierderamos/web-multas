// POST /api/contacto — envía la consulta al email del despacho (Resend).
// Variables en Cloudflare: RESEND_API_KEY, MAIL_TO, MAIL_FROM.
import { json, sameOrigin, rateLimited, readJson, clean } from "../../lib/common.mjs";

// Webs del despacho que envían aquí su formulario.
const WEBS = ["abogadoillescas.es", "divorciosillescas.com", "divorciostoledo.com", "drgabogados.com", "drgabogadosmadrid.com"]
  .flatMap((d) => [`https://${d}`, `https://www.${d}`]);

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export async function onRequestPost(context) {
  const res = await atender(context);
  const origin = context.request.headers.get("Origin");
  if (WEBS.includes(origin)) {
    res.headers.set("Access-Control-Allow-Origin", origin);
    res.headers.set("Vary", "Origin");
  }
  return res;
}

async function atender({ request, env }) {
  if (!sameOrigin(request) && !WEBS.includes(request.headers.get("Origin"))) return json({ ok: false, error: "Origen no permitido." }, 403);
  if (rateLimited(request, "contacto", 8)) return json({ ok: false, error: "Demasiados envíos. Inténtelo más tarde." }, 429);

  let b;
  try { b = await readJson(request, 20_000); } catch { return json({ ok: false, error: "Solicitud no válida." }, 400); }

  if (clean(b.web, 200)) return json({ ok: true }); // trampa antispam: se ignora en silencio

  const d = {
    nombre: clean(b.nombre, 120),
    telefono: clean(b.telefono, 30),
    email: clean(b.email, 160),
    area: clean(b.area, 120),
    mensaje: clean(b.mensaje, 3000),
    cuando: clean(b.cuando, 80),
    urgente: b.urgente === "si",
    origen: clean(b.origen, 120),
    pagina: clean(b.pagina, 200),
  };
  if (!d.nombre || !d.telefono) return json({ ok: false, error: "Indique nombre y teléfono." }, 400);
  if (!/^[+\d\s().-]{6,30}$/.test(d.telefono)) return json({ ok: false, error: "Teléfono no válido." }, 400);
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return json({ ok: false, error: "Email no válido." }, 400);
  if (b.rgpd !== "on") return json({ ok: false, error: "Debe aceptar la política de privacidad." }, 400);

  if (!env.RESEND_API_KEY || !env.MAIL_TO || !env.MAIL_FROM) {
    console.error("contacto: faltan RESEND_API_KEY / MAIL_TO / MAIL_FROM");
    return json({ ok: false, error: "El formulario no está disponible ahora mismo." }, 503);
  }

  const fecha = new Date().toLocaleString("es-ES", { timeZone: "Europe/Madrid" });
  const filas = [
    ["Nombre", d.nombre], ["Teléfono", d.telefono], ["Email", d.email || "—"], ["Asunto", d.area || "—"],
    ["Llamar", d.cuando || "—"],
    ["Urgente", d.urgente ? "SÍ" : "No"], ["Formulario", d.origen || d.pagina], ["Fecha", fecha],
  ];
  const html = `<h2 style="font-family:'Segoe UI',system-ui,sans-serif">${d.urgente ? "⚠️ URGENTE — " : ""}Nueva consulta web</h2>
<table style="font-family:'Segoe UI',system-ui,sans-serif;font-size:14px;border-collapse:collapse">${filas
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555"><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>
<p style="font-family:'Segoe UI',system-ui,sans-serif;font-size:14px;white-space:pre-wrap;border-left:3px solid #b8924a;padding-left:10px">${esc(d.mensaje || "(sin mensaje)")}</p>
<p style="font-family:'Segoe UI',system-ui,sans-serif;font-size:12px;color:#888">Consentimiento RGPD aceptado en el formulario. Suprimir si no hay encargo (máx. 12 meses).</p>`;

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.MAIL_FROM,
      to: env.MAIL_TO.split(",").map((s) => s.trim()),
      ...(d.email ? { reply_to: d.email } : {}),
      subject: `${d.urgente ? "[URGENTE] " : ""}Consulta web: ${d.area || "general"} — ${d.nombre}`,
      html,
    }),
  });
  if (!r.ok) {
    console.error("resend", r.status, await r.text());
    return json({ ok: false, error: "No se ha podido enviar." }, 502);
  }
  return json({ ok: true });
}
