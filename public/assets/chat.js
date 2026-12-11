(() => {
  "use strict";
  if (window.__drChat) return; window.__drChat = true;
  const KEY = "drm-chat-v1";
  const MAX_TURNS = 20;
  let msgs = [];
  try { msgs = JSON.parse(sessionStorage.getItem(KEY) || "[]"); } catch { msgs = []; }
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-MAX_TURNS))); } catch {} };

  const host = document.createElement("div");
  document.body.appendChild(host);
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `
<style>
  :host{all:initial}
  *{box-sizing:border-box;font-family:"Open Sans","Segoe UI",Arial,sans-serif}
  .fab{position:fixed;right:20px;bottom:20px;z-index:9999;display:flex;align-items:center;gap:8px;border:0;border-radius:999px;background:#1b2349;color:#fff;padding:14px 20px;font:700 15px "Montserrat","Segoe UI",Arial,sans-serif;cursor:pointer;box-shadow:0 14px 30px -12px rgba(0,0,0,.5)}
  .panel{position:fixed;right:18px;bottom:84px;z-index:9999;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 110px));background:#fff;border-radius:16px;box-shadow:0 30px 70px -20px rgba(0,0,0,.45);display:none;flex-direction:column;overflow:hidden;border:1px solid #e3e7ec}
  .panel.open{display:flex}
  .head{background:#1b2349;color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center}
  .head b{font-size:15px}.head small{display:block;color:#b9c4d2;font-size:12px}
  .x{background:none;border:0;color:#fff;font-size:22px;cursor:pointer}
  .body{flex:1;overflow:auto;padding:14px;background:#f5f6fa;font-size:14.5px;line-height:1.5}
  .m{max-width:88%;padding:10px 13px;border-radius:14px;margin:0 0 10px;white-space:pre-wrap;word-wrap:break-word}
  .bot{background:#fff;border:1px solid #dde1ec;color:#1a1f36}
  .usr{background:#4054b2;color:#fff;margin-left:auto}
  .note{font-size:12px;color:#5b6876;background:#e9ecf8;border:1px solid #cfd5ef;border-radius:10px;padding:8px 10px;margin-bottom:10px}
  .cta{display:block;text-align:center;background:#4054b2;color:#fff;text-decoration:none;padding:9px;border-radius:10px;font-weight:600;font-size:14px;margin:4px 0 10px}
  form{display:flex;gap:8px;padding:10px;border-top:1px solid #e3e7ec;background:#fff}
  textarea{flex:1;resize:none;border:1px solid #cdd4dc;border-radius:10px;padding:9px 11px;font-size:14.5px;max-height:110px}
  button.send{border:0;background:#4054b2;color:#fff;border-radius:10px;padding:0 14px;font-weight:600;cursor:pointer}
  button[disabled]{opacity:.55}
  .fab svg{width:20px;height:20px}
  .fab:focus-visible,.x:focus-visible,button.send:focus-visible,textarea:focus-visible{outline:3px solid #9fb0ff;outline-offset:2px}
  @media (max-width:720px){.fab{padding:12px;bottom:84px;right:12px}.fab .t{display:none}.panel{right:12px;bottom:146px;height:min(520px,calc(100vh - 170px))}}
</style>
<button class="fab" aria-expanded="false" aria-controls="p" aria-label="Dudas sobre su multa: abrir el asistente virtual"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg><span class="t">Dudas sobre su multa</span></button>
<section class="panel" id="p" role="dialog" aria-label="Asistente virtual">
  <div class="head"><div><b>Asistente virtual</b><small>Inteligencia artificial · información general</small></div><button class="x" aria-label="Cerrar">×</button></div>
  <div class="body" aria-live="polite">
    <div class="note">Está hablando con un <b>sistema de inteligencia artificial</b>, no con el abogado. Ofrece información general que puede contener errores. No escriba nombres, DNI ni datos de otras personas.</div>
  </div>
  <form><textarea rows="1" maxlength="1500" placeholder="Escriba su consulta…" aria-label="Mensaje"></textarea><button class="send" type="submit">Enviar</button></form>
</section>`;

  const fab = root.querySelector(".fab"), panel = root.querySelector(".panel"), body = root.querySelector(".body");
  const form = root.querySelector("form"), ta = root.querySelector("textarea"), sendBtn = root.querySelector(".send");

  const add = (role, text) => {
    const d = document.createElement("div");
    d.className = "m " + (role === "user" ? "usr" : "bot");
    d.textContent = text; // nunca innerHTML con texto del modelo o del usuario
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
    return d;
  };
  const addCta = () => {
    const a = document.createElement("a");
    a.className = "cta"; a.href = "/contacto/"; a.textContent = "Contactar con el abogado";
    body.appendChild(a); body.scrollTop = body.scrollHeight;
  };

  if (!msgs.length) msgs.push({ role: "assistant", content: "Hola. Puedo explicarle en términos generales los plazos de una multa de tráfico, cómo se recurre y cómo trabaja el despacho. ¿Qué le ha llegado?" });
  msgs.forEach((m) => add(m.role, m.content));

  const toggle = (open) => {
    panel.classList.toggle("open", open);
    fab.setAttribute("aria-expanded", String(open));
    if (open) setTimeout(() => ta.focus(), 50);
  };
  fab.addEventListener("click", () => toggle(!panel.classList.contains("open")));
  root.querySelector(".x").addEventListener("click", () => toggle(false));
  ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = ta.value.trim();
    if (!text) return;
    if (msgs.filter((m) => m.role === "user").length >= MAX_TURNS / 2) {
      add("assistant", "Hemos llegado al límite de esta conversación. Para seguir, lo mejor es que el abogado estudie su caso.");
      return addCta();
    }
    ta.value = ""; add("user", text); msgs.push({ role: "user", content: text }); save();
    sendBtn.disabled = ta.disabled = true;
    const typing = add("assistant", "Escribiendo…");
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: msgs.slice(-MAX_TURNS) }) });
      const j = await r.json().catch(() => ({}));
      typing.remove();
      const reply = j.reply || "Ahora mismo no puedo responder. Puede contactar directamente con el despacho.";
      add("assistant", reply); msgs.push({ role: "assistant", content: reply }); save();
      if (j.contacto || !r.ok) addCta();
    } catch {
      typing.remove(); add("assistant", "Problema de conexión. Puede contactar directamente con el despacho."); addCta();
    } finally { sendBtn.disabled = ta.disabled = false; ta.focus(); }
  });
})();
