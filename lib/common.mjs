import Anthropic from "@anthropic-ai/sdk";

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

// Rechaza peticiones enviadas desde otras webs.
export function sameOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return true;
  try { return new URL(origin).host === new URL(request.url).host; } catch { return false; }
}

// Límite orientativo por IP dentro de cada instancia. Complete la protección con
// una regla de "Rate limiting" en Cloudflare (ver README).
const hits = new Map();
export function rateLimited(request, key, max, windowMs = 60 * 60 * 1000) {
  const ip = request.headers.get("CF-Connecting-IP") || "local";
  const id = `${key}:${ip}`;
  const now = Date.now();
  const arr = (hits.get(id) || []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(id, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > max;
}

export async function readJson(request, maxBytes) {
  const len = Number(request.headers.get("Content-Length") || 0);
  if (len > maxBytes) throw new Error("too_large");
  const text = await request.text();
  if (text.length > maxBytes) throw new Error("too_large");
  return JSON.parse(text);
}

export const clean = (v, max) => (typeof v === "string" ? v.replace(/\u0000/g, "").trim().slice(0, max) : "");

// Llamada al modelo. Devuelve { text } o lanza un error.
// Modelo por defecto: claude-opus-5-5. Puede cambiarse con la variable ANTHROPIC_MODEL.
export async function askClaude(env, { system, messages, maxTokens = 4000, effort = "low" }) {
  if (!env.ANTHROPIC_API_KEY) throw new Error("no_api_key");
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, maxRetries: 1, timeout: 55_000, ...(env.ANTHROPIC_BASE_URL ? { baseURL: env.ANTHROPIC_BASE_URL } : {}) });
  const model = env.ANTHROPIC_MODEL || "claude-opus-5-5";
  const params = {
    model,
    max_tokens: maxTokens,
    system,
    messages,
    cache_control: { type: "ephemeral" },
    output_config: { effort },
  };
  // Si el modelo rechaza una petición por política de seguridad, la API la reintenta
  // automáticamente con un modelo alternativo ("fallbacks").
  const fallbackOk = /^claude-(opus-5|fable-5|sonnet-5-5)/.test(model);
  const res = fallbackOk
    ? await client.beta.messages.create({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" })
    : await client.messages.create(params);

  if (res.stop_reason === "refusal") throw new Error("refusal");
  const text = res.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
  if (!text) throw new Error("empty");
  return { text, truncated: res.stop_reason === "max_tokens" };
}

export function iaErrorMessage(err) {
  if (err instanceof Anthropic.RateLimitError) return "El asistente está muy solicitado. Inténtelo en unos minutos.";
  if (err instanceof Anthropic.AuthenticationError) return "El asistente no está disponible en este momento.";
  if (err instanceof Anthropic.APIError) return "El asistente no está disponible en este momento.";
  if (err?.message === "refusal") return "No puedo responder a esa consulta. Puede contactar directamente con el despacho.";
  return "El asistente no está disponible en este momento.";
}
