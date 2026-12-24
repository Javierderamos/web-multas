(() => {
  "use strict";
  // Menú móvil
  const btn = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  if (btn && nav) btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });

  // Medición de contactos: solo si la persona ha aceptado las cookies de análisis. Sin nombres, teléfonos ni asunto.
  const medir = (event, datos = {}) => { if (window.__gtmLoaded && window.dataLayer) window.dataLayer.push({ event, ...datos }); };
  document.addEventListener("click", (e) => {
    const h = e.target.closest?.("a[href]")?.getAttribute("href");
    if (!h) return;
    if (h.startsWith("tel:")) medir("contacto_llamada", { linea: "movil" });
    else if (h.includes("wa.me")) medir("contacto_whatsapp");
    else if (h === "#consulta") medir("boton_pedir_cita");
    else if (h.startsWith("/analizar-multa")) medir("boton_analizar_multa");
  });

  // Aparición discreta de secciones (el contenido es visible sin JS)
  const els = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  } else els.forEach((el) => el.classList.add("in"));

  // Infografía «Seis datos que revisar»: enlaza puntos del esquema y lista
  const items = document.querySelectorAll("[data-spot]");
  const mark = (id) => items.forEach((el) => el.classList.toggle("on", el.dataset.spot === id));
  items.forEach((el) => {
    el.addEventListener("mouseenter", () => mark(el.dataset.spot));
    el.addEventListener("focus", () => mark(el.dataset.spot));
    el.addEventListener("click", () => {
      mark(el.dataset.spot);
      if (el.classList.contains("spot")) {
        const li = document.querySelector(`.anat-item[data-spot="${el.dataset.spot}"]`);
        if (li && window.matchMedia("(max-width: 900px)").matches) li.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });

  const setMsg = (el, text, ok) => { el.textContent = text; el.className = "form-msg " + (ok ? "ok" : "err"); };
  const formData = (f) => Object.fromEntries([...new FormData(f).entries()].filter(([, v]) => typeof v === "string"));
  const busy = (b, on, label) => { if (on) { b.dataset.html = b.innerHTML; b.disabled = true; b.textContent = label; } else { b.disabled = false; b.innerHTML = b.dataset.html; } };

  // Formulario de contacto
  document.querySelectorAll('form[data-form="contacto"]').forEach((f) => {
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const msg = f.querySelector(".form-msg");
      const data = formData(f);
      if (!data.nombre?.trim() || !data.telefono?.trim()) return setMsg(msg, "Indique al menos su nombre y un teléfono.", false);
      if (!f.rgpd.checked) return setMsg(msg, "Debe aceptar la política de privacidad.", false);
      const b = f.querySelector("button[type=submit]");
      busy(b, true, "Enviando…");
      try {
        const r = await fetch("/api/contacto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, pagina: location.pathname }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.ok) throw new Error(j.error || "No se ha podido enviar.");
        f.reset();
        medir("cita_solicitada", { via: "formulario" });
        setMsg(msg, "Solicitud recibida. Le llamaré para confirmar la cita.", true);
      } catch (err) {
        setMsg(msg, err.message + " Puede llamar o escribir por WhatsApp.", false);
      } finally { busy(b, false); }
    });
  });

  // Reduce la imagen antes de enviarla (máx. 1600 px, JPEG)
  const shrink = (file) => new Promise((res, rej) => {
    if (!file || !file.size) return res(null);
    if (file.size > 12 * 1024 * 1024) return rej(new Error("La imagen es demasiado grande (máx. 12 MB)."));
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      const max = 1600; let { width: w, height: h } = img;
      if (w > max || h > max) { const k = Math.min(max / w, max / h); w = Math.round(w * k); h = Math.round(h * k); }
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const ctx = c.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      res({ mediaType: "image/jpeg", data: c.toDataURL("image/jpeg", 0.82).split(",")[1] });
    };
    img.onerror = () => rej(new Error("No se ha podido leer la imagen."));
    img.src = url;
  });

  // Analizador de multas con IA
  const of = document.querySelector('form[data-form="orientacion"]');
  if (of) of.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = of.querySelector(".form-msg");
    const data = formData(of);
    if (!data.materia || !data.fase || !data.relato?.trim()) return setMsg(msg, "Indique el tipo de multa, qué ha recibido y lo ocurrido.", false);
    if (!of.rgpd.checked) return setMsg(msg, "Debe aceptar las condiciones.", false);
    const b = of.querySelector("button[type=submit]");
    busy(b, true, "Analizando… (hasta 1 minuto)"); msg.textContent = "";
    try {
      const imagen = await shrink(of.foto.files[0]);
      const r = await fetch("/api/orientacion", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ materia: data.materia, fase: data.fase, fecha: data.fecha, relato: data.relato, imagen }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "No se ha podido analizar la multa.");
      const box = document.querySelector(".ia-result");
      box.querySelector(".ia-text").textContent = j.texto;
      box.hidden = false; box.scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      setMsg(msg, err.message, false);
    } finally { busy(b, false); }
  });
})();
