// Generador estático de la web de multas: `npm run build` escribe /public.
import { mkdirSync, writeFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { site, hasPending } from "./site.config.mjs";
import { servicios, plazos, datosClave, anatomia, conPrecio, euros } from "./content.mjs";
import { seal } from "./lib/seal.mjs";
import { guias, fechaGuias, fuenteHtml } from "./guias.mjs";

const OUT = "public";
const year = new Date().getFullYear();
const pages = [];

// Limpia las páginas generadas en una ejecución anterior (no toca /assets ni archivos de configuración)
for (const f of readdirSync(OUT)) {
  const p = join(OUT, f);
  if (f === "assets" || f.startsWith("_") || f === "favicon.svg") continue;
  if (statSync(p).isDirectory() || f.endsWith(".html") || ["sitemap.xml", "robots.txt", "llms.txt"].includes(f)) rmSync(p, { recursive: true, force: true });
}

// ------------------------------------------------------------------ utilidades
const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const dir = site.direccion;
const direccionTxt = `${dir.calle}, ${dir.cp} ${dir.localidad} (${dir.provincia})`;
const colegiado = `Colegiado n.º ${site.numColegiado} del ${site.colegio}`;
const I = (name, cls = "ico") => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="/assets/icons.svg#${name}"/></svg>`;
const tel = `<a href="tel:${site.telefonoE164}">${esc(site.telefono)}</a>`;
const mail = `<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>`;
const wa = (txt = "Hola, quiero consultar una multa de tráfico.") => `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(txt)}`;
// Precios orientativos: el definitivo se confirma por escrito (hoja de encargo).
const precioTxt = (s) => s.tramos ? `${s.tramos.map((t) => euros(conPrecio(t.precio).total).replace(" €", "")).join(" – ")} €` : s.precio == null ? "Presupuesto a medida" : euros(conPrecio(s.precio).total);
const precioTotal = (s) => s.tramos ? "IVA incluido · orientativo, según la fase" : s.precio == null ? "Según el expediente" : `IVA incluido · orientativo (${euros(s.precio)} + IVA)`;
const precioMin = (s) => (s.tramos ? Math.min(...s.tramos.map((t) => t.precio)) : s.precio);
const precioMax = (s) => (s.tramos ? Math.max(...s.tramos.map((t) => t.precio)) : s.precio);
const offerLd = (s) => s.tramos
  ? { "@type": "AggregateOffer", lowPrice: conPrecio(precioMin(s)).total, highPrice: conPrecio(precioMax(s)).total, priceCurrency: "EUR", offerCount: s.tramos.length }
  : { "@type": "Offer", price: conPrecio(s.precio).total, priceCurrency: "EUR", priceSpecification: { "@type": "PriceSpecification", price: conPrecio(s.precio).total, priceCurrency: "EUR", valueAddedTaxIncluded: true } };
const pic = (name, alt, w, h, { eager = false, cls = "" } = {}) =>
  `<picture class="${cls}"><source srcset="/assets/${name}.webp" type="image/webp"><img src="/assets/${name}.jpg" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;

// Fotos adaptables: assets/<nombre>-800.webp y -1600.webp
const FOTOS = {
  "javier-titulos": [1600, 1067, `${site.abogado}, con toga, ante sus títulos en el despacho`],
  "javier-mesa": [1200, 1796, `${site.abogado}, con toga, en su mesa del despacho`],
  carretera: [1400, 933, "Autovía de noche con las luces de los coches"],
  velocimetro: [1600, 1067, "Velocímetro de un coche"],
  expedientes: [1400, 933, "Estantes llenos de expedientes en papel"],
  escribiendo: [1600, 1067, "Manos de una persona con traje tomando notas en un cuaderno"],
  codigos: [1400, 933, "Tomos jurídicos encuadernados en una estantería"],
  firma: [1600, 1067, "Una persona firma un documento"],
};
const foto = (n, sizes, pos = "50% 50%") => { const [w, h, alt] = FOTOS[n]; return `<img src="/assets/${n}-800.webp" srcset="/assets/${n}-800.webp 800w, /assets/${n}-1600.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" style="object-position:${pos}" loading="lazy" decoding="async">`; };
const banda = (n, pos) => `<figure class="banda">${foto(n, "100vw", pos)}</figure>`;
const FOTO_SERVICIO = { "multas-velocidad-radar": "velocimetro", "alcoholemia-delitos-trafico": "carretera", "retirada-puntos": "carretera", "identificacion-conductor": "firma", "apremio-embargo": "expedientes", "recurso-reposicion": "codigos", "recurrir-multa": "escribiendo" };

function write(path, html) {
  const file = join(OUT, path === "/" ? "index.html" : path.endsWith(".html") ? path : `${path}/index.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// ------------------------------------------------------------------ layout
// Google corta los titulos a partir de unos 60 caracteres: el nombre solo se anade si cabe.
function titulo(t) {
  return t.length <= 42 ? `${t} | ${site.abogadoCorto}` : t;
}

function layout({ path, title, description, body, jsonld = [], noindex = false, penal = false }) {
  if (!noindex) pages.push(path);
  const canonical = site.url + (path === "/" ? "/" : path + "/");
  const is = (p) => (path === p || path.startsWith(p + "/") ? ' aria-current="page"' : "");
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="author" content="${esc(site.abogado)}">
<meta name="theme-color" content="#16383d">
<meta name="geo.region" content="ES-TO"><meta name="geo.placename" content="${esc(dir.localidad)}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="${esc(site.despacho)} · ${esc(site.marca)}">
<meta property="og:url" content="${canonical}"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}"><meta property="og:image" content="${site.url}/assets/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/source-serif-4-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/open-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css?v=20261229c">
<script>document.documentElement.classList.add("js")</script>
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
</head>
<body>
<a class="skip" href="#main">Saltar al contenido</a>
<header class="header">
  <div class="wrap header-in">
    <a class="brand" href="/">
      <span class="brand-sello" aria-hidden="true"></span>
      <span class="brand-txt"><strong>Javier de Ramos</strong><small>Abogados · ${esc(site.marca)}</small></span>
    </a>
    <button class="menu-btn" aria-expanded="false" aria-controls="nav">${I("menu")}<span class="sr">Abrir menú</span></button>
    <nav id="nav" class="nav" aria-label="Principal">
      <ul>
        <li><a href="/servicios/"${is("/servicios")}>Servicios y precios</a></li>
        <li><a href="/plazos-multas/"${is("/plazos-multas")}>Plazos</a></li>
        <li><a href="/guias/"${is("/guias")}>Guías</a></li>
        <li><a href="/despacho/"${is("/despacho")}>El abogado</a></li>
        <li><a href="/contacto/"${is("/contacto")}>Contacto</a></li>
        ${site.asistenteIA ? `<li class="nav-cta"><a class="btn btn-primary btn-sm" href="/analizar-multa/">Analizar mi multa</a></li>` : ""}
      </ul>
    </nav>
  </div>
  <div class="hdr-urg${penal ? "" : " hdr-consulta"}">
    <div class="wrap hdr-urg-in">
      <span class="hdr-urg-txt">${penal ? "Asistencia urgente a detenidos" : "Consultas sobre multas"}</span>
      <a class="hdr-urg-tel" href="tel:${penal ? "+34640085417" : site.telefonoE164}">${I("telefono")} ${penal ? "640 085 417" : esc(site.telefono)}</a>
    </div>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <p><strong>${esc(site.despacho)}</strong><br>${esc(site.abogado)}<br>${esc(colegiado)}<br>Abogado en ejercicio desde ${site.desde}</p>
      ${site.googleReviewsUrl ? `<p>${site.opiniones.nota} sobre 5 · ${opinionesTxt}<br><a href="${esc(site.googleReviewsUrl)}" target="_blank" rel="noopener">Leer las opiniones en Google</a><br><a href="/aviso-legal/#opiniones">Cómo se muestran las opiniones</a></p>` : ""}
      <p class="footer-social">${Object.entries(site.redes).map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener">${k === "tiktok" ? "TikTok" : k[0].toUpperCase() + k.slice(1)}</a>`).join("")}</p>
      <p class="aeafa"><img src="/assets/aeafa.webp" width="230" height="59" alt="Asociación Española de Abogados de Familia (AEAFA)" loading="lazy" decoding="async"></p>
    </div>
    <div>
      <p class="footer-h">Despacho</p>
      <p>${esc(direccionTxt)}</p>
      <p>${tel}<br>WhatsApp: <a href="${wa()}" target="_blank" rel="noopener">${esc(site.telefono)}</a><br>${mail}</p>
      <p class="footer-muted">${esc(site.horario)}</p>
    </div>
    <div>
      <p class="footer-h">Servicios</p>
      <ul>${servicios.map((s) => `<li><a href="/${s.slug}/">${esc(s.titulo)}</a></li>`).join("")}</ul>
    </div>
    <div>
      <p class="footer-h">Información</p>
      <ul>
        <li><a href="/plazos-multas/">Plazos de una multa</a></li>
        <li><a href="/guias/">Guías prácticas</a></li>
        ${site.asistenteIA ? `<li><a href="/analizar-multa/">Analizar una multa con IA</a></li>` : ""}
        <li><a href="${site.webPrincipal}" rel="noopener">Web del despacho</a></li>
        <li><a href="/aviso-legal/">Aviso legal</a></li>
        <li><a href="/privacidad/">Privacidad</a></li>
        <li><a href="/cookies/">Cookies</a></li>
        <li><a href="#" data-cookies-config>Preferencias de cookies</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <p>© ${year} ${esc(site.despacho)}. Información general, no asesoramiento jurídico: cada multa requiere estudiar su expediente. Precios orientativos por trámite, con el IVA incluido.</p>
  </div>
</footer>
<nav class="dock" aria-label="Contacto rápido">
  <a href="tel:${site.telefonoE164}">${I("telefono")}<span>Llamar</span></a>
  <a href="${wa()}" target="_blank" rel="noopener">${I("whatsapp")}<span>WhatsApp</span></a>
  ${penal ? `<a class="dock-main" href="#consulta">${I("email")}<span>Pedir cita</span></a>` : site.asistenteIA ? `<a class="dock-main" href="/analizar-multa/">${I("lista")}<span>Analizar multa</span></a>` : `<a class="dock-main" href="/contacto/">${I("email")}<span>Consulta</span></a>`}
</nav>
<a class="wa-float" href="${wa()}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${I("whatsapp")}</a>
<script src="/assets/app.js?v=20261224b" defer></script>
<script src="/assets/cookies.js?v=20261224b" defer></script>
${site.asistenteIA ? `<script src="/assets/chat.js?v=20261225" defer></script>` : ""}
</body>
</html>`;
}

// ------------------------------------------------------------------ bloques
const ctaActions = (cls = "") => `
<div class="actions ${cls}">
  ${site.asistenteIA ? `<a class="btn btn-primary" href="/analizar-multa/">${I("lista")} Analizar mi multa gratis</a>` : ""}
  <a class="btn btn-wa" href="${wa()}" target="_blank" rel="noopener">${I("whatsapp")} WhatsApp</a>
  <a class="btn btn-line" href="tel:${site.telefonoE164}">${I("telefono")} ${esc(site.telefono)}</a>
</div>`;

const contactForm = (origen = "") => `
<form class="form" data-form="contacto" novalidate>
  <input type="hidden" name="origen" value="${esc(origen)}">
  <div class="hp" aria-hidden="true"><label>No rellenar<input name="web" tabindex="-1" autocomplete="off"></label></div>
  <div class="row2">
    <label>Nombre *<input name="nombre" required maxlength="120" autocomplete="name"></label>
    <label>Teléfono *<input name="telefono" required maxlength="30" inputmode="tel" autocomplete="tel"></label>
  </div>
  <div class="row2">
    <label>Email<input name="email" type="email" maxlength="160" autocomplete="email"></label>
    <label>Trámite
      <select name="area"><option value="">Seleccione…</option>${servicios.map((s) => `<option${s.titulo === origen ? " selected" : ""}>${esc(s.titulo)}</option>`).join("")}<option>No lo sé</option></select>
    </label>
  </div>
  <label>¿Cuándo le llamo?
    <select name="cuando"><option>Lo antes posible</option><option>Por la mañana, de 9:00 a 14:00</option><option>Por la tarde, de lunes a jueves, de 16:15 a 19:30</option></select>
  </label>
  <label>Qué le ha llegado y cuándo<textarea name="mensaje" rows="4" maxlength="3000" placeholder="Tipo de multa, organismo (DGT, ayuntamiento…) y fecha en que la recibió."></textarea></label>
  <label class="check"><input type="checkbox" name="urgente" value="si"> <span>El plazo vence en los próximos días</span></label>
  <label class="check"><input type="checkbox" name="rgpd" required> <span>He leído la <a href="/privacidad/" target="_blank">política de privacidad</a> y consiento el tratamiento de mis datos para atender esta consulta. *</span></label>
  <p class="form-info">Responsable: ${esc(site.abogado)}. Finalidad: atender su consulta. Derechos: acceso, rectificación, supresión y demás, en ${esc(site.email)}.</p>
  <button class="btn btn-primary" type="submit">${I("enviar")} Enviar consulta</button>
  <p class="form-msg" role="status" aria-live="polite"></p>
</form>`;

const faqBlock = (faq, titulo = "Preguntas frecuentes") =>
  faq?.length ? `<section class="sec"><div class="wrap narrow"><h2>${titulo}</h2><div class="faqs">${faq
    .map((f) => `<details class="faq"><summary>${esc(f.q)}${I("abajo", "ico faq-ico")}</summary><p>${esc(f.a)}</p></details>`).join("")}</div></div></section>` : "";

const faqLd = (faq) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });

const orgLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": site.url + "/#despacho",
  name: `${site.despacho} · ${site.marca}`,
  url: site.url + "/",
  image: site.url + "/assets/fachada.jpg",
  logo: site.url + "/favicon.svg",
  telephone: site.telefonoE164,
  email: site.email,
  foundingDate: String(site.desde),
  priceRange: `${euros(conPrecio(Math.min(...servicios.filter((s) => s.precio).map(precioMin))).total)} - ${euros(conPrecio(Math.max(...servicios.filter((s) => s.precio).map(precioMax))).total)}, IVA incluido (orientativo)`,
  address: { "@type": "PostalAddress", streetAddress: dir.calle, postalCode: dir.cp, addressLocality: dir.localidad, addressRegion: dir.provincia, addressCountry: "ES" },
  ...(site.geo ? { geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng } } : {}),
  areaServed: [{ "@type": "Country", name: "España" }, ...site.zonas.map((z) => ({ "@type": "City", name: z }))],
  sameAs: [site.webPrincipal, ...Object.values(site.redes)],
  employee: { "@type": "Person", name: site.abogado, jobTitle: "Abogado", memberOf: { "@type": "Organization", name: site.colegio } },
  hasOfferCatalog: {
    "@type": "OfferCatalog", name: "Servicios de recurso de multas",
    itemListElement: servicios.filter((s) => s.precio).map((s) => ({ ...offerLd(s), itemOffered: { "@type": "Service", name: s.titulo } })),
  },
};

// Infografía: anatomía de una multa
const spot = (i) => `<button type="button" class="spot" data-spot="${anatomia[i].id}" aria-label="${i + 1}. ${esc(anatomia[i].titulo)}"><span>${i + 1}</span></button>`;
const anatomiaBlock = () => `
<section class="sec anat" id="revise-su-multa">
  <div class="wrap anat-in">
    <div class="anat-copy" data-reveal>
      <h2>Seis datos que revisar antes de pagar</h2>
      <p class="lead">Toda notificación de multa contiene la información que decide si merece la pena recurrir. Pulse cada punto para ver qué mirar.</p>
      <ol class="anat-list">${anatomia.map((a, i) => `<li><button type="button" class="anat-item" data-spot="${a.id}"><span class="num">${i + 1}</span><span><strong>${esc(a.titulo)}</strong><span class="anat-txt">${esc(a.texto)}</span></span></button></li>`).join("")}</ol>
    </div>
    <figure class="ticket" data-reveal aria-label="Esquema de una notificación de multa con seis puntos que revisar">
      <div class="ticket-paper">
        <div class="tk-head"><span class="tk-row tk-org">${spot(0)}<span>ÓRGANO SANCIONADOR</span></span><span class="tk-exp" aria-hidden="true">Expediente n.º 0000/0000</span></div>
        <p class="tk-title" aria-hidden="true">Notificación de denuncia</p>
        <div class="tk-grid">
          <div><span class="tk-row">${spot(1)}<span class="tk-l">Fecha y hora de los hechos</span></span><span class="tk-bar w60"></span></div>
          <div aria-hidden="true"><span class="tk-l">Lugar</span><span class="tk-bar w80"></span></div>
          <div class="span2" aria-hidden="true"><span class="tk-l">Hecho denunciado</span><span class="tk-bar w100"></span><span class="tk-bar w70"></span></div>
          <div><span class="tk-row">${spot(2)}<span class="tk-l">Precepto infringido</span></span><span class="tk-bar w50"></span></div>
          <div><span class="tk-row">${spot(3)}<span class="tk-l">Medio de captación</span></span><span class="tk-bar w60"></span></div>
          <div><span class="tk-row">${spot(4)}<span class="tk-l">Importe</span></span><span class="tk-amt" aria-hidden="true">000 €</span><span class="tk-small" aria-hidden="true">Pronto pago −50 %</span></div>
          <div aria-hidden="true"><span class="tk-l">Puntos</span><span class="tk-amt">0</span></div>
        </div>
        <div class="tk-foot"><span class="tk-row">${spot(5)}<span class="tk-l">Fecha de notificación</span></span><span class="tk-bar w40"></span><span class="tk-stamp" aria-hidden="true">20 DÍAS NATURALES</span></div>
      </div>
      <figcaption class="tk-cap">Esquema ilustrativo: el formato real varía según el organismo.</figcaption>
    </figure>
  </div>
</section>`;

// Infografía: línea de plazos
const timelineBlock = ({ compact = false } = {}) => `
<section class="sec timeline-sec" id="plazos">
  <div class="wrap">
    <div class="sec-head" data-reveal>
      <h2>El calendario de una multa</h2>
      <p class="lead">Los plazos son cortos y, en su mayoría, en días naturales: cuentan sábados, domingos y festivos.</p>
    </div>
    <ol class="timeline" data-reveal>
      ${plazos.map((p) => `<li class="tl-step"><span class="tl-dot" aria-hidden="true"></span><span class="tl-days">${esc(p.dias)}</span><h3>${esc(p.titulo)}</h3>${compact ? "" : `<p>${esc(p.texto)}</p>`}<span class="tl-art">${esc(p.art)}</span></li>`).join("")}
    </ol>
    ${compact ? `<p class="tl-more"><a href="/plazos-multas/">Ver la explicación completa de cada plazo ${I("flecha")}</a></p>` : ""}
  </div>
</section>`;

const datosBlock = () => `
<section class="sec">
  <div class="wrap">
    <h2 data-reveal>Cuatro reglas que conviene conocer</h2>
    <dl class="facts" data-reveal>${datosClave.map((d) => `<div class="fact"><dt>${esc(d.cifra)}</dt><dd>${esc(d.texto)} <span class="art">${esc(d.art)}</span></dd></div>`).join("")}</dl>
  </div>
</section>`;

const decisionBlock = () => `
<section class="sec sec-paper">
  <div class="wrap">
    <div class="sec-head" data-reveal><h2>¿Pagar con descuento o recurrir?</h2><p class="lead">Las dos opciones son legítimas. Lo importante es elegir dentro de los 20 días naturales y sabiendo lo que implica cada una.</p></div>
    <div class="versus" data-reveal>
      <div class="vs-col">
        <h3>${I("euro")} Pagar en 20 días</h3>
        <ul class="ticks">
          <li>La multa se reduce un 50 %.</li>
          <li>Renuncia a presentar alegaciones.</li>
          <li>La sanción queda firme el día del pago.</li>
          <li>Solo cabe ya recurso ante el juzgado.</li>
        </ul>
        <p class="vs-art">Art. 94 de la Ley de Tráfico</p>
      </div>
      <div class="vs-or" aria-hidden="true">o</div>
      <div class="vs-col vs-col-alt">
        <h3>${I("documento")} Presentar alegaciones</h3>
        <ul class="ticks">
          <li>Se discuten los hechos y la prueba.</li>
          <li>Puede pedir la fotografía, el informe del agente o el certificado del radar.</li>
          <li>Si se desestima, se pierde el descuento del 50 %.</li>
          <li>Cabe después recurso de reposición y judicial.</li>
        </ul>
        <p class="vs-art">Arts. 95 y 96 de la Ley de Tráfico</p>
      </div>
    </div>
    <p class="note-line">${I("check")} Le digo con franqueza si su multa tiene argumentos. Si no los tiene, le recomendaré pagar con descuento.</p>
  </div>
</section>`;

const preciosBlock = (titulo = "Servicios y precios") => `
<section class="sec" id="precios">
  <div class="wrap">
    <div class="sec-head" data-reveal><h2>${titulo}</h2><p class="lead">Precios orientativos por trámite. Antes de contratar reviso su multa sin coste y le confirmo el precio por escrito.</p></div>
    <ul class="pricelist" data-reveal>
      ${servicios.map((s) => `<li><a class="price-row" href="/${s.slug}/">
        <span class="pr-ico">${I(s.icono)}</span>
        <span class="pr-main"><strong>${esc(s.titulo)}</strong><span>${esc(s.resumen)}</span></span>
        <span class="pr-price"><strong>${precioTxt(s)}</strong><span>${precioTotal(s)}</span></span>
        <span class="pr-go">${I("flecha")}</span></a></li>`).join("")}
    </ul>
    <p class="small muted">Precios orientativos: el definitivo se fija en la hoja de encargo tras revisar el expediente. Incluyen el IVA (21 %). No se incluyen tasas, el recurso contencioso-administrativo ni la intervención de procurador cuando sea necesaria, que se presupuestan aparte.</p>
  </div>
</section>`;

const aboutBlock = () => `
<section class="sec sec-paper about">
  <div class="wrap about-in">
    <div class="about-photo" data-reveal>${foto("javier-titulos", "(min-width:901px) 55vw, 100vw", "60% 30%")}</div>
    <div class="about-copy" data-reveal>
      <h2>Le atiende el abogado, de principio a fin</h2>
      <p>Soy ${esc(site.abogado)}, abogado colegiado en el ${esc(site.colegio)} con el n.º ${esc(site.numColegiado)} y en ejercicio desde ${site.desde}, titular de mi propio despacho en ${esc(dir.localidad)}.</p>
      <p>Reviso personalmente cada multa, le explico qué se puede hacer y qué no, y presento los escritos por vía telemática ante la DGT, los ayuntamientos y las comunidades autónomas. Las multas pueden tramitarse a distancia; los delitos de tráfico los defiendo en los juzgados de ${esc(site.zonas.slice(0, 4).join(", "))} y partidos cercanos.</p>
      <ul class="ticks">
        <li>Precio orientativo publicado y confirmado por escrito antes de empezar.</li>
        <li>Respuesta clara sobre las posibilidades de su multa, sin promesas.</li>
        <li>Secreto profesional y confidencialidad de su documentación.</li>
      </ul>
      <a class="link-arrow" href="/despacho/">Conocer el despacho ${I("flecha")}</a>
    </div>
  </div>
</section>`;

const opinionesTxt = `${site.opiniones.total} opiniones en Google · ${site.opiniones.fecha}`;
const opinionesBlock = () => !site.googleReviewsUrl ? "" : `
<section class="sec opiniones">
  <div class="wrap opiniones-in" data-reveal>
    <div>
      <h2>Opiniones en Google</h2>
      <p>Las publican los usuarios en la ficha de Google del despacho, donde puede leerlas todas. Se refieren al despacho en general, no solo a multas, y no garantizamos que procedan de clientes. <a href="/aviso-legal/#opiniones">Cómo se muestran</a>.</p>
    </div>
    <a class="google-nota" href="${esc(site.googleReviewsUrl)}" target="_blank" rel="noopener"><span class="nota">${site.opiniones.nota}</span><span class="txt">${opinionesTxt}</span><strong>Leer las opiniones en Google</strong></a>
  </div>
</section>`;

const finalCta = (titulo = "¿Le ha llegado una multa?") => `
<section class="sec sec-ink cta-final">
  <div class="wrap cta-in">
    <div data-reveal>
      <h2>${esc(titulo)}</h2>
      <p class="lead">Envíeme una foto o cuénteme qué le ha llegado. Le digo qué plazo tiene y si merece la pena recurrir.</p>
      ${ctaActions("actions-light")}
    </div>
    <div data-reveal>${contactForm()}</div>
  </div>
</section>`;

// ------------------------------------------------------------------ INICIO
write("/", layout({
  path: "/",
  title: titulo(`Abogado para recurrir multas de tráfico`),
  description: `Recurrimos multas de tráfico de la DGT y ayuntamientos: alegaciones desde 181,50 € (IVA incluido), reposición, apremio y alcoholemias. Abogado en Illescas (Toledo).`,
  jsonld: [orgLd, faqLd(servicios[0].faq)],
  body: `
<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-copy">
      <h1>Abogado para recurrir multas de tráfico. <span>Revísela antes de pagar.</span></h1>
      ${site.googleReviewsUrl ? `<p class="hero-nota"><strong>${site.opiniones.nota}</strong> en Google · ${site.opiniones.total} opiniones, ${site.opiniones.fecha}. <a href="/aviso-legal/#opiniones">Cómo se muestran</a></p>` : ""}
      <p class="lead">Multas de la DGT, ayuntamientos y comunidades, en toda España. Antes de empezar le digo si hay argumentos y cuánto cuesta.</p>
      <div class="actions actions-light hero-unico">
        ${site.asistenteIA ? `<a class="btn btn-primary" href="/analizar-multa/">Analizar mi multa gratis</a>` : `<a class="btn btn-primary" href="/contacto/">Consultar mi multa</a>`}
        <a class="hero-alt" href="${wa()}" target="_blank" rel="noopener">WhatsApp</a>
      </div>
      <ul class="hero-trust">
        <li>${I("escudo")} ${esc(site.colegioSigla)} n.º ${esc(site.numColegiado)}</li>
        <li>${I("casa")} Abogado en ejercicio desde ${site.desde}, con despacho en ${esc(dir.localidad)}</li>
        <li>${I("euro")} Alegaciones desde 181,50 €, IVA incluido (orientativo)</li>
      </ul>
    </div>
    <aside class="hero-plazo"><strong><b>20</b> días naturales</strong><p>Desde la notificación, para pagar con el 50 % o presentar alegaciones.</p><a href="#plazos">Ver todos los plazos</a></aside>
  </div>
</section>
${anatomiaBlock()}
${timelineBlock({ compact: true })}
${preciosBlock()}
${banda("carretera", "50% 60%")}
${decisionBlock()}
${aboutBlock()}
${opinionesBlock()}
${faqBlock([...servicios[0].faq.slice(0, 2), servicios[1].faq[0], servicios[2].faq[0], servicios[5].faq[0]])}
${finalCta()}`,
}));

// ------------------------------------------------------------------ SERVICIOS (índice)
write("/servicios", layout({
  path: "/servicios",
  title: titulo(`Servicios y precios para recurrir multas`),
  description: "Precios orientativos para recurrir multas: alegaciones 181,50 €, radar 242 €, reposición 302,50 €, apremio 363 € y defensa penal desde 1.210 €. IVA incluido.",
  jsonld: [orgLd],
  body: `
<section class="page-hero"><div class="wrap">
  <nav class="crumbs" aria-label="Migas de pan"><a href="/">Inicio</a><span aria-hidden="true">/</span><span>Servicios y precios</span></nav>
  <h1>Servicios y precios</h1>
  <p class="lead">Cada trámite tiene un precio orientativo, que le confirmo por escrito antes de empezar. Si su multa no tiene argumentos, se lo digo antes de cobrar nada.</p>
</div></section>
${preciosBlock("Qué puedo hacer por usted")}
${decisionBlock()}
${finalCta("Cuéntenos qué le ha llegado")}`,
}));

// ------------------------------------------------------------------ SERVICIOS (detalle)
for (const s of servicios) {
  const otros = servicios.filter((o) => o.slug !== s.slug).slice(0, 4);
  write(`/${s.slug}`, layout({
    path: `/${s.slug}`,
    title: titulo(s.title ?? s.h1),
    penal: !!s.penal,
    description: s.meta,
    jsonld: [
      orgLd,
      { "@context": "https://schema.org", "@type": "Service", name: s.titulo, serviceType: s.titulo, provider: { "@id": site.url + "/#despacho" }, areaServed: "España",
        ...(s.precio ? { offers: offerLd(s) } : {}) },
      faqLd(s.faq),
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: site.url + "/" },
        { "@type": "ListItem", position: 2, name: "Servicios", item: site.url + "/servicios/" },
        { "@type": "ListItem", position: 3, name: s.titulo, item: `${site.url}/${s.slug}/` } ] },
    ],
    body: `
<section class="page-hero"><div class="wrap ph-grid">
  <div>
    <nav class="crumbs" aria-label="Migas de pan"><a href="/">Inicio</a><span aria-hidden="true">/</span><a href="/servicios/">Servicios</a><span aria-hidden="true">/</span><span>${esc(s.titulo)}</span></nav>
    <h1>${esc(s.h1)}</h1>
    ${s.intro.map((p, i) => `<p class="${i === 0 ? "lead" : ""}">${esc(p)}</p>`).join("")}
  </div>
  <aside class="price-card" aria-label="Precio del servicio">
    <span class="pc-ico">${I(s.icono)}</span>
    <p class="pc-name">${esc(s.titulo)}</p>
    ${s.tramos ? `<ul class="pc-tramos">${s.tramos.map((t) => `<li><span>${esc(t.fase)}</span><strong>${euros(conPrecio(t.precio).total)}</strong><small>IVA incluido (${euros(t.precio)} + IVA)</small></li>`).join("")}</ul>` : `<p class="pc-price">${precioTxt(s)}</p>
    <p class="pc-total">${s.precio == null ? "Según el expediente" : `IVA incluido (${euros(s.precio)} + IVA)`}</p>`}
    <p class="pc-note">Precio orientativo. El definitivo se confirma por escrito antes de empezar.</p>
    ${s.slug === "alcoholemia-delitos-trafico" ? `<a class="btn btn-primary block" href="tel:${site.telefonoE164}">${I("telefono")} Llamar: ${esc(site.telefono)}</a>
    <a class="btn btn-line block" href="#consulta">Pedir cita</a>` : `<a class="btn btn-primary block" href="/analizar-multa/">${I("lista")} Analizar mi multa</a>
    <a class="btn btn-line block" href="#consulta">Pedir cita</a>`}
    <a class="btn btn-wa block" href="${wa(`Hola, quiero consultar: ${s.titulo}.`)}" target="_blank" rel="noopener">${I("whatsapp")} WhatsApp</a>
    ${s.slug === "alcoholemia-delitos-trafico" ? "" : `<a class="btn btn-line block" href="tel:${site.telefonoE164}">${I("telefono")} ${esc(site.telefono)}</a>`}
  </aside>
</div></section>
<section class="sec"><div class="wrap two">
  <div data-reveal><h2>Cuándo le conviene</h2><ul class="ticks">${s.cuando.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>
  <div data-reveal><h2>Qué incluye</h2><ul class="ticks ticks-alt">${s.hacemos.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>
</div></section>
${s.secciones ? `<section class="sec sec-paper"><div class="wrap two">${s.secciones.map((x) => `<div data-reveal><h2>${esc(x.h2)}</h2>${x.p.map((y) => `<p>${esc(y)}</p>`).join("")}</div>`).join("")}</div></section>` : ""}
${s.slug === "alcoholemia-delitos-trafico" ? "" : timelineBlock({ compact: true })}
${banda(FOTO_SERVICIO[s.slug] ?? "escribiendo")}
${faqBlock(s.faq)}
<section class="sec sec-paper" id="consulta"><div class="wrap two">
  <div data-reveal>
    <h2>Pida cita o que le llame</h2>
    <p>${esc(s.consulta ?? "Deje sus datos y elija cuándo le viene bien. Si el plazo vence en los próximos días, márquelo y daré prioridad a su consulta.")}</p>
    <h3 class="h-small">Otros trámites</h3>
    <ul class="links">${otros.map((o) => `<li><a href="/${o.slug}/">${I(o.icono)} ${esc(o.titulo)}</a></li>`).join("")}</ul>
  </div>
  <div data-reveal>${contactForm(s.titulo)}</div>
</div></section>`,
  }));
}

// ------------------------------------------------------------------ PLAZOS
write("/plazos-multas", layout({
  path: "/plazos-multas",
  title: titulo(`Plazos para recurrir una multa de tráfico`),
  description: "Plazos de una multa de tráfico: 20 días naturales para pagar con el 50 % o alegar, un mes para reponer, dos meses para el contencioso, y prescripción.",
  jsonld: [orgLd],
  body: `
<section class="page-hero"><div class="wrap narrow">
  <nav class="crumbs" aria-label="Migas de pan"><a href="/">Inicio</a><span aria-hidden="true">/</span><span>Plazos</span></nav>
  <h1>Plazos para recurrir una multa de tráfico</h1>
  <p class="lead">Guía práctica del procedimiento sancionador de tráfico, con la referencia del artículo que fija cada plazo. Los plazos se cuentan desde el día siguiente a la notificación.</p>
</div></section>
${timelineBlock()}
${datosBlock()}
${banda("expedientes")}
${decisionBlock()}
<section class="sec"><div class="wrap narrow">
  <h2>Fuentes</h2>
  <p>Real Decreto Legislativo 6/2015, de 30 de octubre, texto refundido de la Ley sobre Tráfico, Circulación de Vehículos a Motor y Seguridad Vial (<a href="https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722" target="_blank" rel="noopener">BOE-A-2015-11722</a>), y Ley 29/1998, reguladora de la Jurisdicción Contencioso-administrativa (<a href="https://www.boe.es/buscar/act.php?id=BOE-A-1998-16718" target="_blank" rel="noopener">BOE-A-1998-16718</a>). Textos consolidados consultados el 9 de diciembre de 2026.</p>
  <p class="small muted">Información general. Algunas comunidades autónomas y ayuntamientos aplican normas propias; el plazo exacto depende de su notificación.</p>
</div></section>
${finalCta("¿Cuándo le notificaron la multa?")}`,
}));


// ------------------------------------------------------------------ GUÍAS
const autorLd = { "@type": "Person", name: site.abogado, jobTitle: "Abogado", worksFor: { "@type": "LegalService", name: site.despacho, url: site.url + "/" } };
const guiaCard = (g) => `<li><a class="guide-link" href="/guias/${g.slug}/"><span>${esc(g.titulo)}</span>${I("flecha")}</a></li>`;

write("/guias", layout({
  path: "/guias",
  title: titulo(`Guías sobre multas de tráfico`),
  description: "Guías sobre multas de tráfico: plazos, notificaciones en la DEV, margen de error del radar, alcoholemia, juicio rápido e identificación del conductor.",
  jsonld: [orgLd],
  body: `
<section class="page-hero"><div class="wrap narrow">
  <nav class="crumbs" aria-label="Migas de pan"><a href="/">Inicio</a><span aria-hidden="true">/</span><span>Guías</span></nav>
  <h1>Guías sobre multas de tráfico</h1>
  <p class="lead">Respuestas claras a las dudas más frecuentes, con el artículo de la ley que lo fija. Redactadas por ${esc(site.abogado)}, abogado en ${esc(dir.localidad)}.</p>
</div></section>
<section class="sec"><div class="wrap narrow"><ul class="guide-list">${guias.map(guiaCard).join("")}</ul></div></section>
${finalCta("¿Tiene una duda concreta sobre su multa?")}`,
}));

for (const g of guias) {
  const path = `/guias/${g.slug}`;
  const serv = servicios.find((s) => s.slug === g.servicio);
  const otras = guias.filter((x) => x.slug !== g.slug);
  write(path, layout({
    path,
    title: titulo(`${g.titulo}`),
    description: g.description,
    jsonld: [
      { "@context": "https://schema.org", "@type": "Article", headline: g.titulo, description: g.description, author: autorLd, publisher: { "@type": "LegalService", name: site.despacho, url: site.url + "/" }, inLanguage: "es-ES", dateModified: "2026-12-16", mainEntityOfPage: `${site.url}${path}/` },
      faqLd(g.faq),
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: site.url + "/" },
        { "@type": "ListItem", position: 2, name: "Guías", item: site.url + "/guias/" },
        { "@type": "ListItem", position: 3, name: g.corto, item: `${site.url}${path}/` } ] },
    ],
    body: `
<section class="page-hero"><div class="wrap narrow">
  <nav class="crumbs" aria-label="Migas de pan"><a href="/">Inicio</a><span aria-hidden="true">/</span><a href="/guias/">Guías</a><span aria-hidden="true">/</span><span>${esc(g.corto)}</span></nav>
  <h1>${esc(g.titulo)}</h1>
  <p class="byline">Por ${esc(site.abogado)}, abogado · Actualizado el ${fechaGuias}</p>
</div></section>
<section class="sec"><div class="wrap narrow guide">
  <div class="answer"><p class="answer-h">${I("check")} Respuesta corta</p><p>${g.respuesta}</p></div>
  ${g.cuerpo}
  ${serv ? `<aside class="guide-cta"><p><strong>${esc(serv.titulo)}</strong> · ${esc(precioTxt(serv))}${serv.precio == null && !serv.tramos ? "" : ", IVA incluido"} (orientativo)</p><p>${esc(serv.resumen)}</p><p><a class="btn btn-primary" href="/${serv.slug}/">Ver el servicio</a> <a class="btn btn-line" href="/analizar-multa/">Analizar mi multa gratis</a></p></aside>` : ""}
  <h2>Fuentes</h2>
  <ul class="small">${g.fuentes.map((k) => `<li>${fuenteHtml(k)}</li>`).join("")}</ul>
  <p class="small muted">Textos consolidados del BOE consultados el ${fechaGuias}. Información general, que no sustituye al estudio de su caso: algunas comunidades autónomas y ayuntamientos aplican normas propias, y la normativa puede cambiar.</p>
</div></section>
${faqBlock(g.faq)}
<section class="sec"><div class="wrap narrow"><h2>Otras guías</h2><ul class="guide-list">${otras.map(guiaCard).join("")}</ul></div></section>
${finalCta("¿Quiere que revise su caso?")}`,
  }));
}

// ------------------------------------------------------------------ ANALIZADOR IA
if (site.asistenteIA) write("/analizar-multa", layout({
  path: "/analizar-multa",
  title: titulo(`Analizar una multa de tráfico con IA, gratis`),
  description: "Suba la foto de su multa y reciba una primera orientación: tipo de multa, plazo a vigilar y qué revisar. Gratis y sin compromiso.",
  body: `
<section class="page-hero"><div class="wrap narrow">
  <nav class="crumbs" aria-label="Migas de pan"><a href="/">Inicio</a><span aria-hidden="true">/</span><span>Analizar mi multa</span></nav>
  <h1>Analice su multa en un minuto</h1>
  <p class="lead">Suba una foto de la notificación y responda tres preguntas. Recibirá una orientación general sobre el tipo de multa, el plazo que debe vigilar y lo que conviene revisar.</p>
  <ol class="mini-steps"><li>${I("documento")} Foto de la multa</li><li>${I("lista")} Tres preguntas</li><li>${I("check")} Orientación al momento</li></ol>
</div></section>
<section class="sec"><div class="wrap narrow">
  <div class="notice">${I("escudo")}<p><strong>Está usando un sistema de inteligencia artificial.</strong> La respuesta es general, puede contener errores y no sustituye la revisión de un abogado. No da probabilidades de éxito. Tape en la foto su nombre, DNI y dirección.</p></div>
  <form class="form" data-form="orientacion" novalidate>
    <label>Tipo de multa *
      <select name="materia" required><option value="">Seleccione…</option>
        <option>Velocidad (radar)</option><option>Alcohol o drogas</option><option>Móvil o cinturón</option><option>Semáforo, stop o señales</option><option>Aparcamiento o zona de bajas emisiones</option><option>Identificación del conductor</option><option>ITV, seguro o documentación</option><option>Embargo o apremio</option><option>Otra</option>
      </select>
    </label>
    <label>¿Qué ha recibido? *
      <select name="fase" required><option value="">Seleccione…</option>
        <option>La denuncia o boletín (primera notificación)</option>
        <option>Un requerimiento para identificar al conductor</option>
        <option>La resolución sancionadora</option>
        <option>Una providencia de apremio o un embargo</option>
        <option>Una citación del juzgado</option>
      </select>
    </label>
    <label>Fecha en que la recibió<input type="date" name="fecha"></label>
    <label>Cuéntenos lo ocurrido *<textarea name="relato" rows="6" required maxlength="4000" placeholder="Qué pasó, dónde, si conducía usted y qué le preocupa. Sin nombres ni datos personales."></textarea></label>
    <label class="file">Foto de la multa (opcional)<input type="file" name="foto" accept="image/jpeg,image/png,image/webp"><span class="file-hint">JPG, PNG o WebP. La foto se reduce de tamaño en su móvil, pero <strong>sí se envía</strong>: llega a nuestro servidor y al servicio de inteligencia artificial que la analiza. No la guardamos. Tape antes su nombre, DNI y dirección.</span></label>
    <label class="check"><input type="checkbox" name="rgpd" required> <span>Entiendo que es una orientación automatizada. He leído la <a href="/privacidad/" target="_blank">política de privacidad</a> y consiento que mi relato y, si la adjunto, la foto se envíen a un servicio de inteligencia artificial (Anthropic, Estados Unidos) para generarla. *</span></label>
    <button class="btn btn-primary" type="submit">${I("lista")} Analizar mi multa</button>
    <p class="form-msg" role="status" aria-live="polite"></p>
  </form>
  <div class="ia-result" hidden>
    <h2>Su orientación</h2>
    <div class="ia-text"></div>
    <div class="notice">${I("escudo")}<p>Orientación general. Para saber si su multa tiene argumentos reales hay que revisar la notificación completa.</p></div>
    ${ctaActions()}
  </div>
</div></section>`,
}));

// ------------------------------------------------------------------ DESPACHO
write("/despacho", layout({
  path: "/despacho",
  title: titulo(`${site.abogado}, abogado de multas en Illescas`),
  description: `${site.abogado}, colegiado n.º ${site.numColegiado}. Abogado en ejercicio desde ${site.desde}, con despacho en Illescas (Toledo). Recursos de multas en toda España y delitos de tráfico.`,
  jsonld: [orgLd, { "@context": "https://schema.org", "@type": "Person", name: site.abogado, jobTitle: "Abogado", image: site.url + "/assets/fachada.jpg", worksFor: { "@id": site.url + "/#despacho" }, memberOf: { "@type": "Organization", name: site.colegio } }],
  body: `
<section class="page-hero"><div class="wrap">
  <nav class="crumbs" aria-label="Migas de pan"><a href="/">Inicio</a><span aria-hidden="true">/</span><span>El abogado</span></nav>
  <h1>${esc(site.abogado)}</h1>
  <p class="lead">${esc(colegiado)}. Abogado en ejercicio desde ${site.desde} y titular de ${esc(site.despacho)}, en ${esc(dir.localidad)}.</p>
</div></section>
<section class="sec"><div class="wrap two">
  <figure class="portrait" data-reveal>${foto("javier-mesa", "(min-width:901px) 42vw, 100vw", "50% 30%")}</figure>
  <div data-reveal>
    <h2>Quién lleva su recurso</h2>
    <p>Comencé a ejercer la abogacía en ${site.desde}. Inicié mi actividad por cuenta propia en Madrid y posteriormente trasladé mi despacho a ${esc(dir.localidad)}. Desde el principio trabajo con una idea sencilla: quien me encarga un asunto sabe en todo momento quién lo lleva y en qué punto está.</p>
    <p>En materia de tráfico preparo alegaciones y recursos contra multas de la DGT, ayuntamientos y comunidades autónomas, que se presentan por vía telemática desde cualquier lugar de España. Cuando la conducta es delito (alcoholemia, velocidad muy elevada, negativa a las pruebas o conducción sin permiso) asumo la defensa ante el juzgado.</p>
    <ul class="ticks">
      <li>Atención personal del abogado titular.</li>
      <li>Precio orientativo publicado y hoja de encargo por escrito.</li>
      <li>Le informo de cada resolución que se dicte.</li>
      <li>Secreto profesional y tratamiento confidencial de su documentación.</li>
    </ul>
    <p><a class="link-arrow" href="${site.webPrincipal}" rel="noopener">Otras áreas del despacho: penal, familia y civil ${I("externo")}</a></p>
  </div>
</div></section>
<section class="sec sec-paper"><div class="wrap donde">
  <h2>Dónde estamos</h2>
  <div class="donde-datos">
    <div><h3>Dirección</h3><p>${esc(direccionTxt)}</p>${site.geo ? `<p><a class="link-arrow" href="https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}" target="_blank" rel="noopener">Cómo llegar ${I("externo")}</a></p>` : `<p><a class="link-arrow" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccionTxt)}" target="_blank" rel="noopener">Ver en el mapa ${I("externo")}</a></p>`}</div>
    <div><h3>Teléfono y correo</h3><p>${I("telefono")} ${tel}<br>${I("email")} ${mail}</p></div>
    <div><h3>Horario</h3><p>${esc(site.horario)}</p></div>
  </div>
  <figure class="facade">${pic("fachada", `${site.abogado} en la puerta de su despacho, en ${dir.localidad}`, 900, 663)}<figcaption>El despacho, en la calle Cardenal Cisneros, 7, de Illescas.</figcaption></figure>
</div></section>
${finalCta()}`,
}));

// ------------------------------------------------------------------ CONTACTO
write("/contacto", layout({
  path: "/contacto",
  title: titulo(`Contacto: abogado de multas en Illescas`),
  description: `Consulte su multa de tráfico con ${site.despacho}: teléfono y WhatsApp ${site.telefono}, email y formulario. Despacho en Illescas (Toledo).`,
  jsonld: [orgLd],
  body: `
<section class="page-hero"><div class="wrap">
  <nav class="crumbs" aria-label="Migas de pan"><a href="/">Inicio</a><span aria-hidden="true">/</span><span>Contacto</span></nav>
  <h1>Cuéntenos qué le ha llegado</h1>
  <p class="lead">La forma más rápida es enviar una foto de la multa por WhatsApp. Le respondo con el plazo que tiene y lo que se puede hacer.</p>
  ${ctaActions("actions-light")}
</div></section>
<section class="sec"><div class="wrap two">
  <div data-reveal>${contactForm("Página de contacto")}</div>
  <div class="contact-box" data-reveal>
    <h2>Datos de contacto</h2>
    <ul class="contact-list">
      <li>${I("telefono")}<span><strong>Teléfono y WhatsApp</strong>${tel}</span></li>
      <li>${I("email")}<span><strong>Email</strong>${mail}</span></li>
      <li>${I("pin")}<span><strong>Despacho</strong>${esc(direccionTxt)}</span></li>
      <li>${I("reloj")}<span><strong>Horario</strong>${esc(site.horario)}</span></li>
    </ul>
  </div>
</div></section>`,
}));

// ------------------------------------------------------------------ LEGALES
const legal = (path, title, html) =>
  write(path, layout({ path, title: titulo(`${title}`), description: `${title} de ${site.despacho} (${site.marca}). Información legal y de protección de datos de este sitio web.`, body: `<section class="page-hero"><div class="wrap narrow"><h1>${esc(title)}</h1></div></section><section class="sec"><div class="wrap narrow legal">${html}<p class="muted small">Última actualización: ${new Date().toLocaleDateString("es-ES")}.</p></div></section>` }));

legal("/aviso-legal", "Aviso legal", `
<h2>1. Datos identificativos (art. 10 de la Ley 34/2002, LSSI-CE)</h2>
<ul>
  <li><strong>Titular:</strong> ${esc(site.abogado)} (${esc(site.despacho)})</li>
  <li><strong>NIF:</strong> ${esc(site.nif)}</li>
  <li><strong>Domicilio profesional:</strong> ${esc(direccionTxt)}</li>
  <li><strong>Correo electrónico:</strong> ${mail} · <strong>Teléfono:</strong> ${tel}</li>
  <li><strong>Profesión regulada:</strong> Abogado. ${esc(colegiado)} (https://www.icatoledo.es). Colegiado también en el Ilustre Colegio de la Abogacía de Madrid, con el n.º 85.060.</li>
  <li><strong>Titulación:</strong> ${esc(site.titulo)}, expedida en ${esc(site.paisTitulo)}.</li>
  <li><strong>Normas profesionales aplicables:</strong> Estatuto General de la Abogacía Española (Real Decreto 135/2021, de 2 de marzo), Código Deontológico de la Abogacía Española y normativa del ${esc(site.colegio)}, accesibles en www.abogacia.es y en la web del Colegio.</li>
</ul>
<h2>2. Objeto</h2>
<p>Esta web informa sobre los servicios profesionales del despacho en materia de multas y delitos de tráfico. Su contenido es general y no constituye asesoramiento jurídico. La relación profesional solo nace con la aceptación del encargo, que se formaliza por escrito con hoja de encargo.</p>
<h2>3. Precios</h2>
<p>Los precios publicados son orientativos. Corresponden a honorarios profesionales por trámite e incluyen el IVA (21 %). No incluyen tasas, procurador ni recursos distintos del contratado. El encargo concreto y su precio se confirman por escrito antes de empezar.</p>
<h2>4. Asistente de inteligencia artificial</h2>
<p>La web incluye un asistente automatizado y una herramienta de análisis de multas que ofrecen información general. Se identifican como tales, no prestan asesoramiento jurídico, no ofrecen probabilidades de éxito y sus respuestas pueden contener errores. Ninguna respuesta implica aceptación de encargo ni valoración del caso por el abogado.</p>
<h2 id="opiniones">5. Opiniones de Google</h2>
<p>La valoración que se muestra procede de la ficha del despacho en Google, en la fecha indicada junto a ella. Las opiniones las publican los usuarios en Google, que aplica sus propias normas. El despacho no garantiza que quienes opinan hayan contratado sus servicios. Se muestran la nota media y el número total, sin seleccionar opiniones. En la ficha pueden leerse todas.</p>
<h2>6. Propiedad intelectual</h2>
<p>Los textos, el diseño, las fotografías y el código de esta web pertenecen al titular, salvo indicación en contrario. Iconos: Lucide (licencia ISC) y Simple Icons (CC0).</p>
<p>Las fotografías genéricas proceden de Unsplash y se usan con su licencia. Autores: amielgross, amstram, chuttersnap, hyson, kimileee, seargreyson. No muestran al despacho ni a sus clientes.</p>
<h2>7. Responsabilidad</h2>
<p>El titular no responde del uso que se haga de la información general publicada ni de interrupciones técnicas del servicio. Los enlaces a sitios de terceros se ofrecen solo como referencia.</p>
<h2>8. Legislación aplicable</h2>
<p>Se aplica la legislación española.</p>`);

legal("/privacidad", "Política de privacidad", `
<h2>1. Responsable del tratamiento</h2>
<p>${esc(site.abogado)} (${esc(site.despacho)}), NIF ${esc(site.nif)}, ${esc(direccionTxt)}. Contacto: ${mail}.</p>
<h2>2. Qué datos tratamos y para qué</h2>
<ul>
  <li><strong>Formulario de contacto:</strong> nombre, teléfono, email y la información que nos facilite sobre su multa, para atender su consulta y, en su caso, preparar el encargo.</li>
  <li><strong>Asistente y análisis de multas con IA:</strong> el texto que escriba y, si la adjunta, la imagen de la notificación, para generar una respuesta automática en ese momento. El despacho no guarda esas conversaciones. El proveedor de inteligencia artificial elimina los textos e imágenes, como regla general, en un plazo máximo de 30 días; puede conservarlos más tiempo por obligación legal o si detecta un incumplimiento de sus normas de uso. Tape en las imágenes los datos personales.</li>
  <li><strong>Navegación y seguridad:</strong> Cloudflare trata datos técnicos de la visita (como la dirección IP y el navegador) para proteger la web (interés legítimo, art. 6.1.f RGPD). Las estadísticas de Google Analytics solo se recogen si acepta las cookies de análisis.</li>
  <li><strong>WhatsApp:</strong> si nos escribe por WhatsApp, los mensajes los trata también WhatsApp Ireland Ltd. conforme a su propia política.</li>
  <li><strong>Clientes:</strong> los datos necesarios para el encargo y para cumplir obligaciones legales.</li>
</ul>
<p>Los datos que se piden como obligatorios son necesarios para atenderle; si no los facilita, no podremos responder a su consulta. El resto son voluntarios. No se toman decisiones automatizadas con efectos jurídicos ni se elaboran perfiles: las respuestas de la inteligencia artificial son orientativas.</p>
<p>Los datos sobre infracciones penales o administrativas solo se tratan para valorar y, en su caso, ejercer su defensa, con sujeción al secreto profesional.</p>
<h2>3. Base jurídica</h2>
<p>Su consentimiento (art. 6.1.a RGPD) para las consultas y el uso del asistente; la ejecución del contrato de servicios (art. 6.1.b) para los clientes; y el cumplimiento de obligaciones legales (art. 6.1.c). La seguridad de la web se basa en el interés legítimo (art. 6.1.f).</p>
<h2>4. Conservación</h2>
<p>Las consultas que no den lugar a encargo se suprimen en un plazo máximo de 12 meses. Los datos de clientes se conservan durante la relación profesional y los plazos legales de prescripción de responsabilidades.</p>
<h2>5. Destinatarios y encargados del tratamiento</h2>
<p>No cedemos sus datos a terceros salvo obligación legal o cuando sea necesario para su defensa (organismos sancionadores, juzgados, procuradores). Para que la web funcione intervienen estos proveedores, como encargados del tratamiento:</p>
<ul>
  <li><strong>Cloudflare, Inc.</strong>: alojamiento y seguridad de la web y procesamiento de los formularios.</li>
  <li><strong>Resend</strong>: envío al despacho, por correo electrónico, de los formularios de contacto.</li>
  <li><strong>Anthropic</strong>: modelo de inteligencia artificial que genera las respuestas del asistente y del analizador.</li>
</ul>
<p>Algunos de estos proveedores están establecidos en Estados Unidos. Las transferencias internacionales se amparan en la decisión de adecuación UE-EE. UU. (Marco de Privacidad de Datos) para las entidades certificadas o, en su defecto, en las cláusulas contractuales tipo aprobadas por la Comisión Europea (art. 46 RGPD).</p>
<h2>6. Sus derechos</h2>
<p>Puede ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, y retirar su consentimiento, escribiendo a ${mail}. Si considera que no se han atendido, puede reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).</p>
<h2>7. Seguridad</h2>
<p>La web funciona solo mediante conexión cifrada (HTTPS). La información se trata con confidencialidad y bajo el secreto profesional del abogado.</p>`);

legal("/cookies", "Política de cookies", `
<h2>Titular</h2>
<p>${esc(site.abogado)}, NIF ${esc(site.nif)}, ${colegiado}. Domicilio profesional: ${esc(direccionTxt)}. Correo electrónico: ${esc(site.email)}.</p>
<h2>Qué cookies se utilizan</h2>
<p>Esta web <strong>no instala ninguna cookie de análisis si usted no las acepta</strong>. Las tipografías y los iconos se sirven desde el propio dominio. Al aceptar las cookies de análisis se carga Google Tag Manager, que activa Google Analytics.</p>
<div style="overflow-x:auto" tabindex="0" role="region" aria-label="Tabla de cookies"><table style="width:100%;border-collapse:collapse;font-size:.95rem">
<thead><tr><th style="text-align:left;padding:8px;border-bottom:2px solid currentColor">Nombre</th><th style="text-align:left;padding:8px;border-bottom:2px solid currentColor">Titular</th><th style="text-align:left;padding:8px;border-bottom:2px solid currentColor">Finalidad</th><th style="text-align:left;padding:8px;border-bottom:2px solid currentColor">Duración</th><th style="text-align:left;padding:8px;border-bottom:2px solid currentColor">Tipo</th></tr></thead>
<tbody>
<tr><td style="padding:8px;border-bottom:1px solid #ccc">cookies-consent-v1</td><td style="padding:8px;border-bottom:1px solid #ccc">Propia (almacenamiento local)</td><td style="padding:8px;border-bottom:1px solid #ccc">Guarda si ha aceptado o rechazado las cookies de análisis.</td><td style="padding:8px;border-bottom:1px solid #ccc">24 meses o hasta que usted la borre</td><td style="padding:8px;border-bottom:1px solid #ccc">Técnica (exenta de consentimiento)</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #ccc">sessionStorage del asistente</td><td style="padding:8px;border-bottom:1px solid #ccc">Propia</td><td style="padding:8px;border-bottom:1px solid #ccc">Conserva la conversación del chat al cambiar de página.</td><td style="padding:8px;border-bottom:1px solid #ccc">Hasta cerrar la pestaña</td><td style="padding:8px;border-bottom:1px solid #ccc">Técnica (exenta de consentimiento)</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #ccc">cf_clearance</td><td style="padding:8px;border-bottom:1px solid #ccc">Cloudflare (seguridad)</td><td style="padding:8px;border-bottom:1px solid #ccc">Comprueba que la visita no procede de un programa automático malicioso.</td><td style="padding:8px;border-bottom:1px solid #ccc">Temporal</td><td style="padding:8px;border-bottom:1px solid #ccc">Técnica (exenta de consentimiento)</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #ccc">_ga</td><td style="padding:8px;border-bottom:1px solid #ccc">Google (tercero)</td><td style="padding:8px;border-bottom:1px solid #ccc">Distingue usuarios para elaborar estadísticas de uso.</td><td style="padding:8px;border-bottom:1px solid #ccc">2 años</td><td style="padding:8px;border-bottom:1px solid #ccc">Análisis (requiere consentimiento)</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #ccc">_ga_&lt;ID&gt;</td><td style="padding:8px;border-bottom:1px solid #ccc">Google (tercero)</td><td style="padding:8px;border-bottom:1px solid #ccc">Mantiene el estado de la sesión de Google Analytics 4.</td><td style="padding:8px;border-bottom:1px solid #ccc">2 años</td><td style="padding:8px;border-bottom:1px solid #ccc">Análisis (requiere consentimiento)</td></tr>
</tbody></table></div>
<p class="muted small">Google Tag Manager es un gestor de etiquetas y no instala cookies por sí mismo. No se utilizan cookies publicitarias ni de perfilado.</p>
<p>El almacenamiento del asistente de chat es estrictamente necesario para el servicio que usted solicita, por lo que no requiere consentimiento (art. 22.2 LSSI).</p>
<h2>Finalidad y base jurídica</h2>
<p>La finalidad es exclusivamente estadística: saber qué páginas se visitan y cómo se llega a ellas, para mejorar la web. La base jurídica es su consentimiento (art. 6.1.a RGPD), que puede retirar en cualquier momento sin que ello afecte a la licitud del tratamiento anterior.</p>
<h2>Cómo gestionar o retirar su consentimiento</h2>
<ul>
<li>Pulse <a href="#" data-cookies-config>Preferencias de cookies</a> para volver a mostrar el aviso y cambiar su decisión.</li>
<li>Puede borrar o bloquear las cookies desde la configuración de su navegador.</li>
<li>Google ofrece un complemento para desactivar Google Analytics: <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">tools.google.com/dlpage/gaoptout</a>.</li>
</ul>
<h2>Transferencias internacionales</h2>
<p>Google puede tratar los datos de análisis fuera del Espacio Económico Europeo, incluidos Estados Unidos, al amparo de las garantías del RGPD, como el Marco de Privacidad de Datos UE-EE. UU. o las cláusulas contractuales tipo. Más información en la <a href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noopener">política de Google</a>.</p>
<h2>Derechos y reclamaciones</h2>
<p>Puede ejercer sus derechos escribiendo a ${esc(site.email)}. Más información en la <a href="/privacidad/">política de privacidad</a>. También puede reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).</p>`);

// ------------------------------------------------------------------ 404, sitemap, robots, llms
write("/404.html", layout({ path: "/404", noindex: true, title: titulo(`Página no encontrada`), description: "Página no encontrada.", body: `<section class="page-hero"><div class="wrap narrow"><h1>Esta página no existe</h1><p class="lead">Puede que la dirección haya cambiado. Si tiene una multa, empiece por aquí:</p>${ctaActions("actions-light")}</div></section>` }));

const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site.url}${p === "/" ? "/" : p + "/"}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);
writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap.xml\n`);
writeFileSync(join(OUT, "llms.txt"), `# ${site.despacho} · ${site.marca}

> Recurso de multas de tráfico y defensa en delitos de tráfico. Abogado: ${site.abogado}, ${colegiado}. Abogado en ejercicio desde ${site.desde}, con despacho en ${dir.localidad} (${dir.provincia}).

## Servicios y precios orientativos (IVA incluido)
${servicios.map((s) => `- [${s.titulo}](${site.url}/${s.slug}/): ${s.resumen} Precio: ${precioTxt(s)}.`).join("\n")}

## Plazos y guías
- [Plazos para recurrir una multa](${site.url}/plazos-multas/)
${guias.map((g) => `- [${g.titulo}](${site.url}/guias/${g.slug}/): ${g.description}`).join("\n")}

## Contacto
- Teléfono y WhatsApp: ${site.telefono}
- Email: ${site.email}
- Dirección: ${direccionTxt}
`);

const pend = [...new Set(hasPending())];
console.log(`✔ ${pages.length} páginas generadas en /${OUT}`);
if (pend.length) console.warn(`\n⚠  Datos PENDIENTES en site.config.mjs (no publique hasta completarlos):\n   - ${pend.join("\n   - ")}\n`);
