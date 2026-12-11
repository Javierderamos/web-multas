// POST /api/chat — asistente virtual. No guarda las conversaciones.
import { json, sameOrigin, rateLimited, readJson, clean, askClaude, iaErrorMessage } from "../../lib/common.mjs";
import { SYSTEM_CHAT } from "../../lib/prompts.mjs";

export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: "Origen no permitido." }, 403);
  if (rateLimited(request, "chat", 40)) return json({ reply: "Ha alcanzado el límite de mensajes por hora. Puede contactar directamente con el despacho.", contacto: true }, 429);

  let b;
  try { b = await readJson(request, 60_000); } catch { return json({ error: "Solicitud no válida." }, 400); }

  let messages = (Array.isArray(b.messages) ? b.messages : [])
    .slice(-20)
    .filter((m) => m && (m.role === "user" || m.role === "assistant"))
    .map((m) => ({ role: m.role, content: clean(m.content, 1500) }))
    .filter((m) => m.content);
  while (messages.length && messages[0].role !== "user") messages.shift(); // debe empezar por el usuario
  // fusiona turnos consecutivos del mismo rol
  messages = messages.reduce((acc, m) => {
    const last = acc[acc.length - 1];
    if (last && last.role === m.role) last.content += "\n" + m.content; else acc.push({ ...m });
    return acc;
  }, []);
  if (!messages.length || messages[messages.length - 1].role !== "user") return json({ error: "Mensaje vacío." }, 400);

  try {
    const { text } = await askClaude(env, { system: SYSTEM_CHAT, messages, maxTokens: 3000, effort: "low" });
    const contacto = text.includes("[[CONTACTO]]");
    return json({ reply: text.replace(/\[\[CONTACTO\]\]/g, "").trim(), contacto });
  } catch (err) {
    console.error("chat", err?.status || "", err?.message);
    return json({ reply: iaErrorMessage(err), contacto: true }, 503);
  }
}
