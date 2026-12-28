// Guías prácticas. Cada dato legal se comprobó en el BOE consolidado el 16/12/2026.
// Para añadir una guía: copie un bloque, cambie el slug y revise las fuentes.

const BOE = {
  ltsv: { t: "Real Decreto Legislativo 6/2015, texto refundido de la Ley sobre Tráfico, Circulación de Vehículos a Motor y Seguridad Vial", id: "BOE-A-2015-11722" },
  ljca: { t: "Ley 29/1998, reguladora de la Jurisdicción Contencioso-administrativa", id: "BOE-A-1998-16718" },
  lpac: { t: "Ley 39/2015, del Procedimiento Administrativo Común de las Administraciones Públicas", id: "BOE-A-2015-10565" },
  ict: { t: "Orden ICT/155/2020, por la que se regula el control metrológico del Estado de determinados instrumentos de medida (anexo de cinemómetros)", id: "BOE-A-2020-2573" },
  cp: { t: "Ley Orgánica 10/1995, del Código Penal", id: "BOE-A-1995-25444" },
  lecrim: { t: "Ley de Enjuiciamiento Criminal", id: "BOE-A-1882-6036" },
  rgc: { t: "Real Decreto 1428/2003, Reglamento General de Circulación", id: "BOE-A-2003-23514" },
  stc52: { t: "Sentencia del Tribunal Constitucional 52/2014, de 10 de abril (Pleno), FJ 5", id: "BOE-A-2014-4822", url: "https://hj.tribunalconstitucional.es/es/Resolucion/Show/23903" },
};

export const fechaGuias = "28 de diciembre de 2026";

export const guias = [
  {
    slug: "plazo-recurrir-multa-dgt",
    titulo: "¿Cuánto tiempo tengo para recurrir una multa de la DGT?",
    corto: "Plazo para recurrir una multa de la DGT",
    description: "20 días naturales para alegar o pagar con el 50 %, un mes para reponer y dos meses para el contencioso. Qué pasa si no hace nada y cuándo prescribe.",
    respuesta: "Tiene <strong>20 días naturales</strong>, contados desde el día siguiente a la notificación de la denuncia, para presentar alegaciones o para pagar con un <strong>50 % de descuento</strong>. Si después le llega una resolución sancionadora, dispone de <strong>un mes</strong> para el recurso de reposición o de <strong>dos meses</strong> para ir directamente al contencioso-administrativo.",
    servicio: "recurrir-multa",
    fuentes: ["ltsv", "lpac", "ljca", "stc52"],
    cuerpo: `
<h2>1. Al recibir la denuncia: 20 días naturales</h2>
<p>Desde el día siguiente a la notificación de la denuncia tiene <strong>20 días naturales</strong> para elegir entre dos caminos (arts. 94 y 95.1 de la Ley de Tráfico):</p>
<ul>
  <li><strong>Presentar alegaciones</strong> y aportar o proponer las pruebas que le interesen.</li>
  <li><strong>Pagar con una reducción del 50 %.</strong> Pagar tiene consecuencias: renuncia a las alegaciones (si las presenta, se tienen por no presentadas), el procedimiento termina ese día y la sanción queda firme. Solo podría recurrirla ante los tribunales.</li>
</ul>
<p>«Días naturales» significa que cuentan también sábados, domingos y festivos. Si el último día cae en inhábil, el plazo se prorroga al primer día hábil siguiente (art. 30.5 de la Ley 39/2015).</p>

<h2>2. Si no hace nada en esos 20 días</h2>
<p>En muchos casos la propia denuncia pasa a valer como resolución sancionadora y la multa puede cobrarse a los <strong>30 días naturales</strong> desde su notificación (art. 95.4). Ocurre con:</p>
<ul>
  <li>las infracciones leves;</li>
  <li>las graves que no quitan puntos y no se notificaron en el acto;</li>
  <li>las graves y muy graves que se notificaron en el acto, quiten puntos o no.</li>
</ul>
<p>Por eso no conviene dejar pasar el plazo pensando que «ya llegará otra carta».</p>

<h2>3. Contra la resolución sancionadora: un mes o dos meses</h2>
<ul>
  <li><strong>Recurso de reposición:</strong> es voluntario y se presenta en el plazo de <strong>un mes</strong> desde el día siguiente a la notificación de la resolución, ante el mismo órgano que la dictó (art. 96.2). Si no le contestan en un mes, se entiende desestimado (art. 96.5). Presentarlo no paraliza el cobro de la multa (art. 96.3).</li>
  <li><strong>Recurso contencioso-administrativo:</strong> <strong>dos meses</strong> desde el día siguiente a la notificación de la resolución o de la desestimación expresa de la reposición (art. 46 de la Ley 29/1998). Si pagó con descuento, el plazo empieza al día siguiente del pago (art. 94.e).</li>
  <li><strong>Si la reposición se desestima por silencio:</strong> no se aplica el plazo de seis meses que menciona el art. 46.1 de la Ley 29/1998. El Tribunal Constitucional declaró que la impugnación de las desestimaciones por silencio no está sujeta a ese plazo de caducidad (STC 52/2014, de 10 de abril, FJ 5), porque la Administración sigue obligada a resolver. Si más adelante le notifican una resolución expresa, cuente los dos meses desde esa notificación.</li>
</ul>

<h2>4. Prescripción y caducidad</h2>
<ul>
  <li><strong>Prescripción de la infracción:</strong> tres meses para las leves y seis meses para las graves y muy graves, desde el día de los hechos. Se interrumpe, entre otras cosas, con la notificación de la denuncia (art. 112.1 y 2).</li>
  <li><strong>Caducidad del procedimiento:</strong> si pasa un año desde que se inició sin resolución sancionadora, el expediente caduca y debe archivarse (art. 112.3).</li>
  <li><strong>Prescripción de la multa ya impuesta:</strong> cuatro años desde que es firme en vía administrativa (art. 112.4).</li>
</ul>

<h2>Qué hacer ahora</h2>
<ol>
  <li>Busque la <strong>fecha de notificación</strong>: en papel, la del acuse de recibo; en la DEV, la del acceso o la del rechazo (vea la guía sobre la DEV).</li>
  <li>Cuente 20 días naturales desde el día siguiente.</li>
  <li>Antes de pagar, valore si hay motivos para alegar: una vez pagada con descuento, ya no se puede alegar.</li>
</ol>
<p class="muted small">Algunas comunidades autónomas con competencias en tráfico y los ayuntamientos pueden aplicar normas propias (art. 96.6). Compruebe siempre los plazos que figuran en su notificación.</p>`,
    faq: [
      { q: "¿Los 20 días son hábiles o naturales?", a: "Naturales: cuentan sábados, domingos y festivos. Si el último día es inhábil, el plazo se prorroga al primer día hábil siguiente." },
      { q: "Si no contestan a mi recurso de reposición, ¿tengo seis meses para ir al juzgado?", a: "No hay ese límite. Pasado un mes sin respuesta, el recurso se entiende desestimado (art. 96.5 de la Ley de Tráfico) y puede acudir al contencioso. Según la STC 52/2014 (FJ 5), las desestimaciones por silencio no están sujetas al plazo de caducidad de seis meses del art. 46.1 de la Ley 29/1998. Si después llega una resolución expresa, cuente dos meses desde su notificación." },
      { q: "Si pago con el 50 % de descuento, ¿puedo recurrir después?", a: "Ya no puede presentar alegaciones. Solo quedaría el recurso contencioso-administrativo, en el plazo de dos meses desde el día siguiente al pago." },
      { q: "¿Cuándo prescribe una multa de tráfico?", a: "La infracción prescribe a los tres meses si es leve y a los seis meses si es grave o muy grave, salvo que se interrumpa, por ejemplo, con la notificación de la denuncia. La multa ya firme prescribe a los cuatro años." },
    ],
  },

  {
    slug: "multa-dev-no-abierta",
    titulo: "Me ha llegado una multa a la DEV y no la abrí: ¿qué hago?",
    corto: "Multa en la DEV sin abrir",
    description: "Si no abre la notificación de la Dirección Electrónica Vial en 10 días naturales, se entiende rechazada y el procedimiento sigue. Qué puede hacer.",
    respuesta: "Si pasan <strong>10 días naturales</strong> sin abrir una notificación en la Dirección Electrónica Vial (DEV), se entiende <strong>rechazada</strong>, el trámite se da por hecho y el procedimiento continúa. Los plazos para alegar o pagar con descuento empiezan a correr igual, así que entre cuanto antes y compruebe las fechas.",
    servicio: "recurrir-multa",
    fuentes: ["ltsv"],
    cuerpo: `
<h2>Qué es la DEV y por qué importa</h2>
<p>La Dirección Electrónica Vial es el buzón electrónico de la DGT. Las administraciones notifican en ella las denuncias que no se entregan en el acto y el resto de notificaciones del procedimiento sancionador. Solo si usted no tiene DEV se notifica en papel, en el domicilio que haya indicado o en el que figure en la DGT (art. 90.1 de la Ley de Tráfico).</p>

<h2>Qué pasa si no la abre</h2>
<p>La notificación se entiende hecha cuando usted accede a su contenido. Pero si consta que llegó a su DEV y pasan <strong>10 días naturales sin abrirla</strong>, se considera <strong>rechazada</strong>: se deja constancia en el expediente, el trámite se tiene por efectuado y el procedimiento sigue adelante (art. 90.2).</p>
<p>A efectos prácticos, no abrir la notificación no detiene nada: la multa sigue su curso como si la hubiera recibido.</p>
<p>La ley prevé una excepción: que se compruebe, de oficio o a petición suya, que le fue <strong>técnica o materialmente imposible</strong> acceder (art. 90.2). Si es su caso, conviene reunir pruebas cuanto antes.</p>

<h2>Qué puede hacer todavía</h2>
<ol>
  <li><strong>Entre en la DEV</strong> (sede electrónica de la DGT, con Cl@ve o certificado digital) y anote dos fechas: cuándo se puso la notificación a su disposición y cuándo se dio por rechazada o la abrió.</li>
  <li><strong>Calcule los 20 días naturales</strong> para alegar o pagar con el 50 % de descuento (arts. 94 y 95). Si todavía está en plazo, aún puede elegir.</li>
  <li><strong>Si ya pasaron los 20 días,</strong> en muchos casos la denuncia vale ya como resolución sancionadora (art. 95.4). Todavía pueden quedar recursos, pero el margen es corto: consulte cuanto antes.</li>
  <li><strong>Revise si hay más notificaciones</strong> pendientes en la DEV. Suele haber más de una.</li>
</ol>

<h2>Para que no vuelva a pasar</h2>
<ul>
  <li>Active los avisos por correo electrónico o SMS en la DEV, o en la app miDGT.</li>
  <li>Revise la DEV al menos una vez por semana.</li>
  <li>Si es una empresa, designe quién la revisa y con qué frecuencia.</li>
</ul>`,
    faq: [
      { q: "¿Cuántos días tengo para abrir una notificación de la DEV?", a: "Diez días naturales desde que llega a su DEV. Si no la abre en ese tiempo, se entiende rechazada y el procedimiento continúa." },
      { q: "Si se da por rechazada, ¿puedo pagar todavía con el 50 % de descuento?", a: "Depende de las fechas. Calcule el plazo de 20 días naturales desde la notificación. Si sigue dentro, puede pagar con descuento o alegar. Si no está seguro, consulte antes de pagar." },
      { q: "No pude acceder a la DEV por un problema técnico. ¿Qué hago?", a: "La ley permite acreditar que hubo una imposibilidad técnica o material de acceso. Guarde capturas, correos o cualquier prueba del fallo y consulte a un abogado cuanto antes." },
    ],
  },

  {
    slug: "margen-error-radar",
    titulo: "Multa de radar: qué margen de error se aplica",
    corto: "Margen de error del radar",
    description: "Márgenes de error del radar (Orden ICT/155/2020): 5 km/h o 5 % en fijos, 7 km/h o 7 % en móviles. Ejemplo práctico y qué revisar en su multa.",
    respuesta: "La Orden ICT/155/2020 fija el <strong>error máximo permitido</strong> de los radares en la verificación periódica (en tráfico real): <strong>±5 km/h hasta 100 km/h y ±5 % por encima</strong> en radares fijos y estáticos, y <strong>±7 km/h hasta 100 km/h y ±7 % por encima</strong> en radares móviles instalados en vehículos. Los radares deben verificarse <strong>cada año</strong>.",
    servicio: "multas-velocidad-radar",
    fuentes: ["ict", "ltsv", "cp"],
    cuerpo: `
<h2>Qué dice la norma</h2>
<p>Los radares (en la norma, «cinemómetros») están sometidos al control metrológico del Estado. Según el anexo de cinemómetros de la Orden ICT/155/2020, deben pasar una <strong>verificación periódica cada año</strong>, y en ella no pueden superar estos errores:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Tipo de radar</th><th>Hasta 100 km/h</th><th>Más de 100 km/h</th></tr></thead>
  <tbody>
    <tr><td>Fijo (en cabina o pórtico) o estático (trípode o vehículo parado)</td><td>± 5 km/h</td><td>± 5 %</td></tr>
    <tr><td>Móvil (en un vehículo en marcha)</td><td>± 7 km/h</td><td>± 7 %</td></tr>
  </tbody>
</table></div>
<p class="small muted">Valores de la tabla 2 del apéndice I del anexo (ensayos en carretera, con tráfico real). Los radares de tramo y los instalados en aeronaves tienen márgenes propios, los de la evaluación de la conformidad.</p>

<h2>Un ejemplo</h2>
<p>Vía limitada a 120 km/h y un radar fijo que mide 130 km/h. Como la velocidad es superior a 100 km/h, el margen es del 5 %: 130 × 0,05 = 6,5 km/h. La velocidad que debería considerarse es <strong>123,5 km/h</strong>.</p>
<p>Ese dato importa porque <strong>la multa y los puntos dependen del exceso</strong> sobre el límite, según la tabla del anexo IV de la Ley de Tráfico (art. 80.1). Unos pocos km/h pueden cambiar de tramo la sanción.</p>
<p>La norma fija el error máximo del aparato. En la práctica, la denuncia suele indicar la velocidad medida y la corregida tras aplicar el margen. Si la suya no lo refleja, es un punto que conviene revisar.</p>

<h2>Qué revisar en su multa de radar</h2>
<ul>
  <li><strong>La verificación periódica:</strong> el radar debe tener vigente la verificación anual en la fecha de la multa. Puede pedirse el certificado.</li>
  <li><strong>El tipo de radar:</strong> fijo, estático o móvil, porque cambia el margen aplicable.</li>
  <li><strong>La velocidad corregida:</strong> que se haya descontado el margen correcto.</li>
  <li><strong>La fotografía:</strong> debe identificar sin dudas el vehículo cuya velocidad se mide. Si el radar funciona sin operador y no puede seguir el vehículo durante toda la medición, se exigen al menos dos fotografías: una general y otra de la matrícula (apartado 1.10 del apéndice I).</li>
  <li><strong>Varios vehículos en la imagen:</strong> si entraron a la vez en el campo de medida, el radar no debe dar lectura salvo que pueda identificar sin error a cada uno (apartado 1.12).</li>
</ul>

<h2>Cuando el exceso es delito</h2>
<p>Superar el límite en más de <strong>60 km/h en vía urbana</strong> o en más de <strong>80 km/h en vía interurbana</strong> ya no es una multa administrativa, sino un delito (art. 379.1 del Código Penal). Se castiga con prisión de tres a seis meses o multa o trabajos en beneficio de la comunidad, y siempre con la retirada del permiso de más de uno y hasta cuatro años. En ese caso, consulte a un abogado antes de declarar.</p>`,
    faq: [
      { q: "¿Qué margen de error tiene un radar fijo?", a: "En la verificación periódica, más o menos 5 km/h hasta 100 km/h y más o menos el 5 % por encima de 100 km/h (Orden ICT/155/2020)." },
      { q: "¿Y un radar móvil instalado en un coche?", a: "Más o menos 7 km/h hasta 100 km/h y más o menos el 7 % por encima de 100 km/h." },
      { q: "¿Cada cuánto se verifica un radar?", a: "La Orden ICT/155/2020 fija un plazo de verificación periódica de un año." },
    ],
  },

  {
    slug: "alcoholemia-juicio-rapido-illescas-toledo",
    titulo: "Alcoholemia en Illescas o Toledo: qué pasa en el juicio rápido",
    corto: "Alcoholemia y juicio rápido",
    description: "Qué alcoholemia es multa y cuál es delito, cómo es el juicio rápido, la conformidad con rebaja de un tercio de la pena y qué hacer si le citan.",
    respuesta: "Si da <strong>más de 0,60 mg/l en aire espirado</strong> (o más de 1,2 g/l en sangre), es <strong>delito</strong> (art. 379.2 del Código Penal). Lo normal es que le citen ante el <strong>juzgado de guardia</strong> del partido judicial donde ocurrió (Illescas, Toledo…) para un juicio rápido. Allí puede llegar a una <strong>conformidad</strong>, con la pena reducida en un tercio, o ir a juicio ante la Sección de lo Penal.",
    servicio: "alcoholemia-delitos-trafico",
    fuentes: ["cp", "lecrim", "rgc", "ltsv"],
    cuerpo: `
<h2>Multa o delito: las tasas</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Tasa</th><th>Consecuencia</th></tr></thead>
  <tbody>
    <tr><td>Más de 0,25 mg/l en aire (0,5 g/l en sangre).<br><span class="small muted">Noveles (dos primeros años) y profesionales: más de 0,15 mg/l (0,3 g/l).</span></td><td>Infracción administrativa muy grave, con multa de 500 € (art. 20 del Reglamento General de Circulación y arts. 77.c y 80.1 de la Ley de Tráfico).</td></tr>
    <tr><td>Más del doble de la tasa permitida, o reincidencia en el último año</td><td>Multa administrativa de 1.000 € (art. 80.2.a de la Ley de Tráfico).</td></tr>
    <tr><td>Más de 0,60 mg/l en aire o 1,2 g/l en sangre</td><td><strong>Delito</strong> en todo caso (art. 379.2 del Código Penal).</td></tr>
    <tr><td>Tasa menor, pero conducción bajo la influencia del alcohol (síntomas, forma de conducir)</td><td>También puede ser delito (art. 379.2).</td></tr>
  </tbody>
</table></div>
<p><strong>Pena del delito:</strong> prisión de tres a seis meses, o multa de seis a doce meses, o trabajos en beneficio de la comunidad de 31 a 90 días; y, en cualquier caso, <strong>retirada del permiso de más de uno y hasta cuatro años</strong>.</p>
<p><strong>Negarse a la prueba</strong> es un delito distinto y más grave: prisión de seis meses a un año y retirada del permiso de más de uno y hasta cuatro años (art. 383 del Código Penal).</p>

<h2>Sus derechos durante la prueba</h2>
<ul>
  <li>Si da positivo, deben hacerle una <strong>segunda prueba</strong> de contraste, y usted puede controlar que pasen al menos <strong>10 minutos</strong> entre ambas (art. 23.1 y 2 del Reglamento General de Circulación).</li>
  <li>Puede hacer constar sus <strong>alegaciones</strong> y pedir un <strong>análisis de sangre u orina</strong> de contraste en un centro sanitario. El importe se deposita y se le devuelve si el resultado es negativo (art. 23.3 y 4).</li>
</ul>

<h2>El juicio rápido, paso a paso</h2>
<p>Los delitos contra la seguridad del tráfico se tramitan como <strong>juicio rápido</strong> cuando hay atestado policial y la persona queda detenida o citada ante el juzgado de guardia (art. 795.1.2ª.e de la Ley de Enjuiciamiento Criminal).</p>
<ol>
  <li><strong>Citación.</strong> La policía o la Guardia Civil le entrega una citación para el juzgado de guardia del partido judicial donde ocurrieron los hechos: Illescas, Toledo u otro. Desde la reforma de la Ley Orgánica 1/2025, los juzgados se integran en los Tribunales de Instancia; en la citación figura el nombre exacto.</li>
  <li><strong>En el juzgado de guardia.</strong> Declara asistido por abogado y el fiscal formula acusación.</li>
  <li><strong>Conformidad.</strong> Si acepta los hechos y la pena, el juez dicta sentencia en el acto con la <strong>pena reducida en un tercio</strong>, aunque quede por debajo del mínimo legal (art. 801 de la Ley de Enjuiciamiento Criminal). Se exige, entre otros requisitos, que la pena de prisión pedida, reducida en un tercio, no supere los dos años.</li>
  <li><strong>Sin conformidad.</strong> Se señala juicio ante la Sección de lo Penal, en principio dentro de los <strong>15 días siguientes</strong> (art. 800.3). Allí se practican las pruebas y se dicta sentencia.</li>
</ol>

<h2>Antes de ir al juzgado</h2>
<ul>
  <li>Lleve la citación, su DNI y el permiso de conducir.</li>
  <li>Hable con su abogado <strong>antes</strong> de decidir sobre la conformidad: hay que revisar el atestado, los tiques del etilómetro, las horas de las pruebas y si se respetaron sus derechos.</li>
  <li>Si conduce por trabajo, dígaselo a su abogado: influye en la estrategia sobre la retirada del permiso.</li>
</ul>`,
    faq: [
      { q: "¿A partir de qué tasa es delito la alcoholemia?", a: "En todo caso, a partir de 0,60 mg/l en aire espirado o 1,2 g/l en sangre. Con una tasa menor también puede ser delito si se conduce bajo la influencia del alcohol." },
      { q: "¿Qué ventaja tiene la conformidad en el juzgado de guardia?", a: "La pena pedida por el fiscal se reduce en un tercio y el asunto termina ese mismo día, siempre que se cumplan los requisitos del artículo 801 de la Ley de Enjuiciamiento Criminal." },
      { q: "¿Es delito negarse a soplar?", a: "Sí. Negarse a las pruebas cuando lo requiere un agente se castiga con prisión de seis meses a un año y retirada del permiso de más de uno y hasta cuatro años (art. 383 del Código Penal)." },
    ],
  },

  {
    slug: "identificar-conductor-que-pasa-si-no-contesto",
    titulo: "Me piden identificar al conductor: qué pasa si no contesto",
    corto: "Identificar al conductor",
    description: "El titular debe identificar al conductor con veracidad; no hacerlo es infracción muy grave (doble o triple de multa). Cómo responder al requerimiento.",
    respuesta: "Si es el titular del vehículo, está obligado a identificar <strong>verazmente</strong> al conductor, con su número de permiso, en el plazo del requerimiento (art. 11.1.a de la Ley de Tráfico). No hacerlo es una <strong>infracción muy grave</strong>, con una multa del <strong>doble</strong> de la original si esta era leve o del <strong>triple</strong> si era grave o muy grave (arts. 77.j y 80.2.b).",
    servicio: "identificacion-conductor",
    fuentes: ["ltsv"],
    cuerpo: `
<h2>La obligación del titular</h2>
<p>El titular del vehículo debe facilitar a la Administración la identidad del conductor en el momento de la infracción. Los datos deben incluir el <strong>número del permiso o licencia de conducción</strong>. Si el conductor no figura en el Registro de Conductores de la DGT, por ejemplo con un permiso extranjero, el titular debe tener una copia de su autorización para conducir y entregarla si se la piden (art. 11.1.a de la Ley de Tráfico).</p>

<h2>Qué pasa si no contesta, o contesta mal</h2>
<p>Incumplir la obligación de identificar <strong>verazmente</strong> al conductor cuando se le ha requerido «en el plazo establecido» es una <strong>infracción muy grave</strong> (art. 77.j). La multa no es fija (art. 80.2.b):</p>
<ul>
  <li>el <strong>doble</strong> de la multa original, si la infracción original era leve;</li>
  <li>el <strong>triple</strong>, si era grave o muy grave.</li>
</ul>
<p><strong>Ejemplo:</strong> si la infracción original era grave, con multa de 200 € (art. 80.1), no identificar al conductor puede costar <strong>600 €</strong>.</p>
<p>Identificar a alguien que no conducía no es una salida: la ley exige que la identificación sea veraz, y dar datos falsos puede traer consecuencias más graves que la propia multa.</p>

<h2>Casos especiales</h2>
<ul>
  <li><strong>Conductor habitual:</strong> si el titular comunicó a la DGT quién es el conductor habitual, las obligaciones pasan a ese conductor (art. 11.2).</li>
  <li><strong>Renting o arrendamiento a largo plazo:</strong> si consta en la DGT, la obligación corresponde al arrendatario (art. 11.3).</li>
  <li><strong>Empresas de alquiler sin conductor:</strong> pueden sustituir la copia del permiso por la copia del contrato de alquiler (art. 11.1.a).</li>
  <li><strong>Empresas con varios conductores:</strong> conviene llevar un registro de quién usa cada vehículo y cuándo, para poder contestar a tiempo.</li>
</ul>

<h2>Cómo responder bien al requerimiento</h2>
<ol>
  <li>Compruebe el <strong>plazo</strong> que indica el requerimiento y no lo deje pasar.</li>
  <li>Indique el nombre completo, el DNI o NIE, el domicilio y el <strong>número de permiso</strong> del conductor.</li>
  <li>Guarde el justificante de la presentación.</li>
  <li>La multa original se tramitará después contra el conductor identificado, que tendrá sus propios plazos para alegar o pagar con descuento.</li>
</ol>
<p>Si no sabe con certeza quién conducía, consulte antes de contestar: hay que analizar el caso concreto.</p>`,
    faq: [
      { q: "¿Es obligatorio identificar al conductor?", a: "Sí. El titular del vehículo debe identificar verazmente al conductor, con su número de permiso, cuando la Administración se lo requiere (art. 11.1.a de la Ley de Tráfico)." },
      { q: "¿Cuánto es la multa por no identificar al conductor?", a: "El doble de la multa original si la infracción era leve, y el triple si era grave o muy grave (art. 80.2.b). Por ejemplo, 600 € si la original era una infracción grave de 200 €." },
      { q: "¿Puedo identificar a un familiar aunque no condujera?", a: "No. La identificación debe ser veraz. Dar datos falsos supone incumplir la obligación y puede tener consecuencias más graves." },
    ],
  },
  {
    slug: "recuperar-puntos-carnet-cursos-plazos",
    titulo: "Cómo recuperar los puntos del carné: dos años sin multas o un curso",
    corto: "Recuperar puntos del carné",
    description: "Se recuperan los 12 puntos tras dos años sin sanciones, o hasta 6 con un curso de reeducación vial cada dos años. Requisitos y plazos.",
    respuesta: "Tiene dos vías (art. 65 de la Ley de Tráfico): esperar <strong>dos años</strong> sin sanciones firmes que resten puntos, y recupera los 12 del crédito inicial; o hacer un <strong>curso de sensibilización y reeducación vial</strong>, que recupera como máximo <strong>6 puntos</strong>, una sola vez cada dos años (los conductores profesionales, una vez al año).",
    servicio: "retirada-puntos",
    fuentes: ["ltsv"],
    cuerpo: `
<h2>Cuántos puntos tiene y cuándo se pierden</h2>
<p>Se asigna un crédito inicial de <strong>doce puntos</strong>. Es de <strong>ocho</strong> si el permiso tiene una antigüedad no superior a tres años (salvo que ya tuviera otro con esa antigüedad) o si volvió a obtenerlo tras perder todos los puntos (art. 63).</p>
<p>Los puntos se restan por cada <strong>sanción firme en vía administrativa</strong> por infracciones graves o muy graves que lleven aparejada pérdida de puntos. El descuento es automático cuando se anota la infracción en el Registro de Conductores e Infractores (art. 64). La resolución que sanciona debe indicar cuántos puntos resta y cómo conocer su saldo.</p>
<ul>
  <li>No se pierden más de <strong>ocho puntos</strong> por infracciones cometidas en un solo día, salvo en determinadas infracciones muy graves del art. 77, que restan el total que corresponda (art. 64.4).</li>
  <li>Si pasa un año desde la firmeza de la sanción sin que se anote la infracción, ya no procede quitar los puntos (art. 64.5).</li>
</ul>

<h2>Primera vía: dos años sin sanciones</h2>
<p>Si transcurren <strong>dos años</strong> sin sanción firme por infracciones que resten puntos, recupera <strong>los doce puntos</strong> del crédito inicial (art. 65.1). Quienes partían de ocho pasan a tener doce al cumplirse esos dos años (art. 65.2).</p>
<p>Quien mantiene todos sus puntos, sin sanciones firmes, recibe además una bonificación: dos puntos durante los tres primeros años y uno durante los tres siguientes, hasta un máximo de quince (art. 63.4).</p>

<h2>Segunda vía: curso de sensibilización y reeducación vial</h2>
<p>Si ha perdido parte del crédito, puede recuperar <strong>hasta seis puntos</strong> superando con aprovechamiento un curso de sensibilización y reeducación vial. Solo se puede hacer <strong>una vez cada dos años</strong>, salvo los conductores profesionales, que pueden hacerlo una vez al año. El curso dura como máximo <strong>quince horas</strong> (art. 65.4).</p>
<p>Los cursos los imparten centros con autorización administrativa previa (art. 62.5). Antes de pagar, compruebe que el centro está autorizado.</p>
<p><strong>Ejemplo:</strong> si le quedan 6 puntos y supera el curso, puede recuperar hasta 6 y volver a 12.</p>

<h2>Otro curso: conducción segura y eficiente</h2>
<p>Superar los cursos de conducción segura y eficiente del anexo VIII compensa con <strong>dos puntos adicionales</strong>, hasta un máximo de quince, siempre que tenga saldo positivo y con una frecuencia máxima de un curso de cada tipo cada dos años (art. 63.5).</p>

<h2>Qué ocurre si se quedan a cero</h2>
<p>La vigencia del permiso está condicionada a que su titular no haya perdido el crédito de puntos (art. 61.3). Por eso conviene actuar antes: si le quedan pocos puntos y tiene una multa pendiente, revise si puede recurrirla antes de que la sanción sea firme.</p>

<h2>Qué hacer ahora</h2>
<ol>
  <li>Consulte su <strong>saldo de puntos</strong> y el historial de sanciones anotadas.</li>
  <li>Revise si alguna sanción aún no es firme: puede recurrirse.</li>
  <li>Si necesita puntos antes de dos años, busque un centro de cursos autorizado.</li>
  <li>Guarde el certificado del curso.</li>
</ol>`,
    faq: [
      { q: "¿Cuánto tarda en recuperarse el saldo de puntos?", a: "Dos años desde la última sanción firme que restó puntos, sin nuevas sanciones con pérdida de puntos. Entonces recupera los doce puntos del crédito inicial (art. 65.1 de la Ley de Tráfico)." },
      { q: "¿Cuántos puntos se recuperan con el curso?", a: "Como máximo seis, por una sola vez cada dos años. Los conductores profesionales pueden hacerlo una vez al año. El curso dura como máximo quince horas (art. 65.4)." },
      { q: "¿Me quitan puntos por una multa que he recurrido?", a: "Los puntos se restan cuando la sanción es firme en vía administrativa (art. 64.1). Mientras pueda recurrirse, la anotación de la pérdida depende de que la sanción adquiera firmeza." },
    ],
  },

  {
    slug: "conducir-sin-puntos-o-sin-carnet-delito",
    titulo: "Conducir sin puntos o sin haber tenido carné: cuándo es delito",
    corto: "Conducir sin puntos o sin carné",
    description: "Conducir sin puntos, privado del permiso por un juez o sin haberlo obtenido nunca es delito (art. 384 CP). Penas, juicio rápido y cómo recuperarlo.",
    respuesta: "Es <strong>delito</strong> conducir un vehículo de motor o ciclomotor tras la <strong>pérdida de vigencia por perder todos los puntos</strong>, estando <strong>privado del permiso por decisión judicial</strong> o <strong>sin haberlo obtenido nunca</strong> (art. 384 del Código Penal). La pena es de prisión de tres a seis meses, o multa de doce a veinticuatro meses, o trabajos en beneficio de la comunidad de treinta y uno a noventa días.",
    servicio: "alcoholemia-delitos-trafico",
    fuentes: ["cp", "ltsv", "lecrim"],
    cuerpo: `
<h2>Los tres casos que son delito</h2>
<p>El art. 384 del Código Penal castiga a quien conduce un vehículo de motor o ciclomotor:</p>
<ul>
  <li>cuando su permiso ha perdido vigencia por la <strong>pérdida total de los puntos</strong>;</li>
  <li>tras haber sido <strong>privado cautelar o definitivamente</strong> del permiso por decisión judicial;</li>
  <li>sin haber obtenido <strong>nunca</strong> permiso o licencia de conducción.</li>
</ul>
<p>El artículo no exige haber causado un accidente ni haber creado un peligro concreto.</p>

<h2>Qué penas prevé</h2>
<p>Se aplica una de estas tres: <strong>prisión de tres a seis meses</strong>, <strong>multa de doce a veinticuatro meses</strong> o <strong>trabajos en beneficio de la comunidad de treinta y uno a noventa días</strong> (art. 384). La multa por meses se calcula con una cuota diaria, así que su importe total depende de lo que fije el juez.</p>

<h2>Perder los puntos: cuándo ya no puede conducir</h2>
<p>La vigencia del permiso está condicionada a no haber perdido el crédito de puntos (art. 61.3 de la Ley de Tráfico). Cuando se agota, la Administración notifica al interesado el acuerdo de pérdida de vigencia (art. 71.1). Si le llega esa notificación, no conduzca y consulte. Compruebe la fecha y la forma en que se notificó: conviene revisarlas antes de declarar.</p>

<h2>Cómo suele tramitarse</h2>
<p>Los delitos contra la seguridad del tráfico pueden seguir el <strong>juicio rápido</strong> cuando hay atestado y detención o citación ante el juzgado de guardia (art. 795 de la Ley de Enjuiciamiento Criminal). Si concurren los requisitos legales y usted presta conformidad ante ese juzgado, la pena solicitada se reduce en un tercio (art. 801). La conformidad tiene consecuencias, entre ellas los antecedentes penales: no la acepte sin que un abogado revise el atestado.</p>

<h2>Cómo volver a conducir</h2>
<p>Tras perder todos los puntos, no puede obtener un nuevo permiso hasta pasados <strong>seis meses</strong> desde la notificación (tres para conductores profesionales). Si vuelve a perderlos todos en los tres años siguientes a obtener el nuevo, el plazo sube a doce meses (seis para profesionales). Además debe superar un curso de sensibilización y reeducación vial y las pruebas que se determinen (art. 71.1 y 2 de la Ley de Tráfico).</p>
<p>Si la privación la impuso un juez y fue <strong>superior a dos años</strong>, el permiso pierde su vigencia (art. 47 del Código Penal) y hay que obtener uno nuevo. Si fue igual o inferior a dos años, basta acreditar el curso (art. 73 de la Ley de Tráfico).</p>

<h2>Qué hacer ahora</h2>
<ol>
  <li>Si le han citado, reúna la citación y el atestado o la denuncia.</li>
  <li>Localice la notificación de la pérdida de vigencia o la sentencia que le privó del permiso.</li>
  <li>No firme una conformidad sin asesoramiento.</li>
  <li>No conduzca hasta tener el permiso en vigor.</li>
</ol>`,
    faq: [
      { q: "¿Es delito conducir sin haber sacado nunca el carné?", a: "Sí. El art. 384 del Código Penal castiga conducir un vehículo de motor o ciclomotor sin haber obtenido nunca permiso o licencia de conducción." },
      { q: "¿Qué pena tiene conducir sin puntos?", a: "Prisión de tres a seis meses, multa de doce a veinticuatro meses o trabajos en beneficio de la comunidad de treinta y uno a noventa días (art. 384 del Código Penal)." },
      { q: "¿Cuándo puedo volver a sacar el carné si he perdido todos los puntos?", a: "Pasados seis meses desde la notificación del acuerdo (tres si es conductor profesional), tras superar un curso de reeducación vial y las pruebas correspondientes (art. 71 de la Ley de Tráfico). Los plazos se duplican si es la segunda pérdida en tres años desde el nuevo permiso." },
    ],
  },

];

export const fuenteHtml = (k) => BOE[k].url
  ? `${BOE[k].t} (<a href="${BOE[k].url}" target="_blank" rel="noopener">Tribunal Constitucional</a> · <a href="https://www.boe.es/buscar/doc.php?id=${BOE[k].id}" target="_blank" rel="noopener">${BOE[k].id}</a>)`
  : `${BOE[k].t} (<a href="https://www.boe.es/buscar/act.php?id=${BOE[k].id}" target="_blank" rel="noopener">${BOE[k].id}</a>)`;
