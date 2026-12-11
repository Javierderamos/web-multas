// Sello del despacho, redibujado en vector a partir del logotipo de abogadosillescas.com.
// Se inserta en línea para que use la tipografía Montserrat de la web.
export const seal = (cls = "seal", title = "Javier de Ramos Abogados, est. 2009") => `
<svg class="${cls}" viewBox="0 0 200 200" role="img" aria-label="${title}">
  <defs>
    <path id="sealTop" d="M 30 100 A 70 70 0 0 1 170 100"/>
    <path id="sealBot" d="M 24 100 A 76 76 0 0 0 176 100"/>
  </defs>
  <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" stroke-width="3.5"/>
  <circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" stroke-width="3"/>
  <text class="seal-t" font-size="17.5" letter-spacing="1.6"><textPath href="#sealTop" startOffset="50%" text-anchor="middle">JAVIER DE RAMOS</textPath></text>
  <text class="seal-t" font-size="17.5" letter-spacing="2.4"><textPath href="#sealBot" startOffset="50%" text-anchor="middle" dominant-baseline="hanging">ABOGADOS</textPath></text>
  <circle cx="17" cy="100" r="3" fill="currentColor"/><circle cx="183" cy="100" r="3" fill="currentColor"/>
  <g fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="square">
    <path d="M100 56v74M91 67h18M74 76h52"/>
    <circle cx="70" cy="76" r="5"/><circle cx="130" cy="76" r="5"/>
    <path d="M70 81l-13 27h26zM130 81l-13 27h26zM57 113h26M117 113h26M94 128l6 8 6-8"/>
  </g>
  <text class="seal-t" x="100" y="152" text-anchor="middle" font-size="9.5" letter-spacing="1">EST. 2009</text>
</svg>`;
