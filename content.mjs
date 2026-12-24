// =============================================================================
//  CONTENIDO DE LA WEB DE MULTAS
//  Texto informativo general. Sin promesas de resultado (Código Deontológico
//  de la Abogacía Española, art. 6). Los artículos citados se han comprobado
//  en el texto consolidado del BOE (RDLeg 6/2015 y Ley 29/1998) el 09/12/2026.
//  Precios base indicados por el despacho, sin IVA. La web muestra siempre el precio final con IVA.
// =============================================================================

export const IVA = 0.21;

// Plazos verificados: los usa la infografía y las páginas.
export const plazos = [
  { id: "notif", dias: "Día 0", titulo: "Le notifican la denuncia", texto: "En papel o en la Dirección Electrónica Vial (DEV). En la DEV, si no la abre en 10 días naturales, se entiende rechazada y el procedimiento sigue.", art: "Art. 90 LSV" },
  { id: "pago", dias: "20 días naturales", titulo: "Pagar con el 50 % o presentar alegaciones", texto: "Si paga en este plazo, la multa se reduce a la mitad, pero renuncia a alegar y la sanción queda firme. Si no está de acuerdo, es el momento de alegar y pedir pruebas.", art: "Arts. 94 y 95 LSV" },
  { id: "resol", dias: "Hasta 1 año", titulo: "Resolución sancionadora", texto: "Si en un año desde que se inició el procedimiento no hay resolución, caduca y se archiva. Si no alegó ni pagó, la denuncia puede valer como resolución en los casos que prevé la ley.", art: "Arts. 95.4 y 112.3 LSV" },
  { id: "repo", dias: "1 mes", titulo: "Recurso de reposición", texto: "Es potestativo y se presenta ante el mismo órgano que sancionó. Si no contestan en un mes, se entiende desestimado.", art: "Art. 96 LSV" },
  { id: "conten", dias: "2 meses", titulo: "Recurso contencioso-administrativo", texto: "Ante el juzgado, desde la notificación de la resolución que agota la vía administrativa. Si la reposición se desestima por silencio, no corre el plazo de seis meses: según el Tribunal Constitucional, esas desestimaciones no están sujetas a plazo de caducidad.", art: "Art. 46 LJCA · STC 52/2014, FJ 5" },
  { id: "apremio", dias: "15 días naturales", titulo: "Pago tras la firmeza o apremio", texto: "Firme la sanción, hay 15 días naturales para pagar. Después empieza la vía de apremio, con recargos y posibles embargos.", art: "Art. 110 LSV" },
];

export const datosClave = [
  { cifra: "3 / 6 meses", texto: "Prescripción de la infracción: 3 meses las leves y 6 las graves y muy graves, contados desde el día de los hechos.", art: "Art. 112.1 LSV" },
  { cifra: "1 año", texto: "Caducidad del procedimiento si no se dicta resolución en un año desde su inicio.", art: "Art. 112.3 LSV" },
  { cifra: "×2 / ×3", texto: "No identificar al conductor cuando se le requiere: multa del doble de la original si era leve y del triple si era grave o muy grave.", art: "Art. 80.2.b LSV" },
  { cifra: "4 años", texto: "Prescripción de la sanción de multa, desde que es firme en vía administrativa.", art: "Art. 112.4 LSV" },
];

// Anatomía de una multa: lo que conviene revisar (infografía del inicio)
export const anatomia = [
  { id: "a1", x: 14, y: 17, titulo: "Órgano sancionador", texto: "DGT, ayuntamiento o comunidad autónoma. Determina ante quién se recurre y qué normas se aplican." },
  { id: "a2", x: 80, y: 17, titulo: "Fecha de los hechos", texto: "La prescripción se cuenta desde ese día: 3 meses para las leves y 6 para las graves y muy graves." },
  { id: "a3", x: 18, y: 45, titulo: "Precepto infringido", texto: "El artículo citado tiene que corresponder exactamente con el hecho que se describe." },
  { id: "a4", x: 82, y: 45, titulo: "Medio de captación", texto: "Agente o cinemómetro. Si es un radar, se puede pedir su certificado de verificación y la fotografía." },
  { id: "a5", x: 22, y: 73, titulo: "Importe y puntos", texto: "Indica la cuantía, la reducción por pronto pago y si la infracción lleva retirada de puntos." },
  { id: "a6", x: 80, y: 73, titulo: "Fecha de notificación", texto: "Marca el inicio de los 20 días naturales para pagar con descuento o presentar alegaciones." },
];

export const servicios = [
  {
    slug: "recurrir-multa",
    icono: "documento",
    titulo: "Alegaciones a una multa",
    corto: "Alegaciones",
    precio: 150,
    title: "Recurrir una multa de tráfico: abogado, desde 181,50 €",
    h1: "Recurrir una multa de tráfico: alegaciones",
    meta: "Alegaciones contra multas de tráfico de la DGT y ayuntamientos: revisión de la denuncia, plazos y pruebas. Desde 181,50 €, IVA incluido. Abogado en Illescas.",
    resumen: "Revisión de la denuncia y escrito de alegaciones dentro de los 20 días naturales.",
    intro: [
      "Una multa no es firme mientras no termina el procedimiento. Las alegaciones son el primer momento para defenderse: se presentan en los 20 días naturales siguientes a la notificación de la denuncia y permiten pedir las pruebas en que se apoya.",
      "Antes de presentar nada reviso con usted la denuncia: órgano, fechas, precepto infringido, medio de captación y notificación. Si no veo argumentos, se lo digo y le recomiendo valorar el pago con reducción.",
    ],
    cuando: [
      "No está de acuerdo con el hecho que se le imputa.",
      "La denuncia tiene datos erróneos o incompletos.",
      "La multa lleva retirada de puntos y le preocupa su permiso.",
      "Le ha llegado una multa de un vehículo que no conducía.",
    ],
    hacemos: [
      "Estudio de la denuncia y de la notificación.",
      "Escrito de alegaciones con proposición de prueba.",
      "Presentación telemática ante el órgano competente.",
      "Seguimiento hasta la resolución.",
    ],
    faq: [
      { q: "¿Qué pierdo si pago con el 50 % de descuento?", a: "Si paga en los 20 días naturales, el procedimiento termina: renuncia a presentar alegaciones y la sanción queda firme en vía administrativa (art. 94 de la Ley de Tráfico). Solo cabría recurso contencioso-administrativo." },
      { q: "¿Y si no hago nada?", a: "En las infracciones leves, en las graves sin puntos no notificadas en el acto y en las graves y muy graves notificadas en el acto, si no alega ni paga en 20 días naturales la denuncia vale como resolución y la sanción se puede ejecutar a los 30 días naturales de la notificación (art. 95.4)." },
      { q: "¿Cuánto cuesta?", a: "Orientativamente, 181,50 € con el IVA incluido por el escrito de alegaciones. Antes de contratar reviso la multa para comprobar si tiene sentido recurrirla." },
    ],
  },
  {
    slug: "identificacion-conductor",
    icono: "coche",
    titulo: "Identificación del conductor",
    corto: "Identificación",
    precio: 150,
    title: "Identificar al conductor: requerimiento y multa",
    h1: "Requerimiento de identificación del conductor",
    meta: "Le piden identificar al conductor o le multaron por no hacerlo (doble o triple). Abogado de multas en Illescas. Desde 181,50 €, IVA incluido.",
    resumen: "Respuesta al requerimiento o defensa frente a la multa por no identificar.",
    intro: [
      "Cuando la multa se capta sin detener el vehículo, la Administración requiere al titular para que identifique a quien conducía. El titular está obligado a facilitar sus datos, incluido el número de permiso (art. 11 de la Ley de Tráfico).",
      "No identificar sin causa justificada es una infracción muy grave castigada con el doble de la multa original si era leve y el triple si era grave o muy grave (art. 80.2.b). Conviene responder bien y a tiempo.",
    ],
    cuando: [
      "Ha recibido un requerimiento de identificación del conductor.",
      "Le han multado por no identificar.",
      "Es una empresa o tiene un vehículo de alquiler o renting.",
      "No sabe quién conducía el vehículo ese día.",
    ],
    hacemos: [
      "Revisión del requerimiento y de su notificación.",
      "Contestación correcta, o alegaciones contra la multa por no identificar.",
      "Recomendaciones sobre el conductor habitual del vehículo.",
    ],
    faq: [
      { q: "¿Qué es el conductor habitual?", a: "El titular puede comunicar a la DGT quién es el conductor habitual del vehículo. En ese caso las obligaciones de identificación pasan a esa persona (art. 11.2 de la Ley de Tráfico)." },
      { q: "¿Cuánto cuesta?", a: "Orientativamente, 181,50 € con el IVA incluido. El precio definitivo se confirma por escrito antes de empezar." },
    ],
  },
  {
    slug: "multas-velocidad-radar",
    icono: "reloj",
    titulo: "Multas de velocidad y radar",
    corto: "Velocidad",
    precio: 200,
    title: "Recurrir una multa de radar: abogado, desde 242 €",
    h1: "Multas de velocidad y radar",
    meta: "Recurso de multas de radar o cinemómetro: fotografía, verificación del aparato y puntos. Abogado en Illescas. Desde 242 €, IVA incluido.",
    resumen: "Revisión de la fotografía, del cinemómetro y de la cuantía según el exceso.",
    intro: [
      "En las multas de radar la prueba es técnica: la fotografía, la identificación del vehículo y el aparato que midió la velocidad. Se puede pedir que se aporten al expediente.",
      "Las multas por velocidad tienen su propia tabla de importes según el exceso (anexo IV de la Ley de Tráfico) y, a partir de cierto exceso, retirada de puntos. Reviso si la cuantía y los puntos se corresponden con la velocidad medida.",
    ],
    cuando: [
      "La fotografía no permite identificar bien el vehículo.",
      "No consta el aparato utilizado ni su verificación.",
      "El importe o los puntos no cuadran con la velocidad medida.",
      "El exceso es muy alto y teme consecuencias penales.",
    ],
    hacemos: [
      "Petición del expediente, la fotografía y el certificado del cinemómetro.",
      "Alegaciones con proposición de prueba.",
      "Valoración del riesgo penal cuando el exceso es elevado.",
    ],
    faq: [
      { q: "¿Cuándo es delito un exceso de velocidad?", a: "Cuando se supera en más de 60 km/h el límite en vía urbana o en más de 80 km/h en vía interurbana (art. 379.1 del Código Penal). En ese caso ya no es una multa administrativa, sino un procedimiento penal." },
      { q: "¿Cuánto cuesta?", a: "Orientativamente, 242 € con el IVA incluido por las alegaciones. Si es un asunto penal, la defensa tiene otro presupuesto." },
    ],
  },
  {
    slug: "retirada-puntos",
    icono: "escudo",
    titulo: "Puntos y permiso de conducir",
    corto: "Puntos",
    precio: null,
    title: "Pérdida de puntos del carné: abogado para recurrir",
    h1: "Retirada de puntos y pérdida de vigencia del permiso",
    meta: "Defensa frente a la retirada de puntos y la pérdida de vigencia del permiso: revisión de expedientes de la DGT. Abogado de tráfico en Illescas.",
    resumen: "Defensa del permiso cuando las sanciones acumulan pérdida de puntos.",
    intro: [
      "Cada sanción firme que lleva aparejada retirada de puntos se anota en el Registro de Conductores e Infractores. Cuando el saldo llega a cero, la DGT inicia el procedimiento de pérdida de vigencia del permiso.",
      "Reviso cada una de las sanciones que han restado puntos y el propio procedimiento de pérdida de vigencia, porque un defecto en cualquiera de ellos puede ser relevante.",
    ],
    cuando: [
      "Le quedan pocos puntos y tiene una multa nueva con retirada.",
      "Ha recibido la comunicación de pérdida de vigencia del permiso.",
      "No reconoce alguna de las sanciones anotadas en su historial.",
    ],
    hacemos: [
      "Consulta y análisis de su historial de puntos.",
      "Recurso contra las sanciones que lo permitan.",
      "Alegaciones y recursos en el procedimiento de pérdida de vigencia.",
    ],
    faq: [
      { q: "Me han notificado la pérdida de vigencia. ¿Qué plazo tengo?", a: "Un máximo de diez días para presentar alegaciones (art. 37 del Reglamento General de Conductores). Es más corto que el de una multa, así que llame en cuanto reciba la carta." },
      { q: "¿Pagar con descuento evita perder los puntos?", a: "No necesariamente. El pago reduce el importe a la mitad y cierra el procedimiento, pero la ley solo excluye el antecedente en el Registro cuando la infracción grave no lleva pérdida de puntos (art. 94.g)." },
      { q: "¿Cuánto cuesta?", a: "Depende del número de sanciones y del estado del expediente. Le damos presupuesto cerrado por escrito antes de empezar." },
    ],
  },
  {
    slug: "recurso-reposicion",
    icono: "balanza",
    titulo: "Recurso de reposición",
    corto: "Reposición",
    precio: 250,
    h1: "Recurso de reposición contra una sanción de tráfico",
    meta: "Recurso de reposición contra sanciones de tráfico en el plazo de un mes, y contencioso-administrativo. Abogado en Illescas. Desde 302,50 €, IVA incluido.",
    resumen: "Recurso en el mes siguiente a la resolución sancionadora y, si procede, vía judicial.",
    intro: [
      "Contra la resolución que le sanciona cabe recurso de reposición, potestativo, en el plazo de un mes desde su notificación. Se presenta ante el mismo órgano que sancionó (art. 96 de la Ley de Tráfico).",
      "El recurso no suspende por sí solo la ejecución de la sanción. Si se desestima, o no contestan en un mes, queda abierta la vía contencioso-administrativa, con un plazo general de dos meses (art. 46 LJCA).",
    ],
    cuando: [
      "Le han notificado la resolución sancionadora.",
      "Presentó alegaciones y se las han desestimado.",
      "No pudo alegar a tiempo y la denuncia valió como resolución.",
    ],
    hacemos: [
      "Estudio del expediente completo.",
      "Recurso de reposición, con petición de suspensión cuando conviene.",
      "Valoración de la vía contencioso-administrativa y su coste.",
    ],
    faq: [
      { q: "¿En el recurso puedo aportar nuevas pruebas?", a: "La ley indica que no se tendrán en cuenta hechos, documentos y alegaciones que pudieron aportarse en el procedimiento original (art. 96.4). Por eso es importante alegar bien desde el principio." },
      { q: "¿Cuánto cuesta?", a: "Orientativamente, 302,50 € con el IVA incluido por el recurso de reposición. El recurso contencioso-administrativo se presupuesta aparte." },
    ],
  },
  {
    slug: "apremio-embargo",
    icono: "euro",
    titulo: "Apremio y embargos",
    corto: "Apremio",
    precio: 300,
    title: "Embargo por una multa de tráfico: abogado y recurso",
    h1: "Multa en vía de apremio o embargo",
    meta: "Multa de tráfico con recargo de apremio o cuenta embargada: revisión de notificaciones y prescripción. Abogado en Illescas. Desde 363 €, IVA incluido.",
    resumen: "Revisión de la providencia de apremio, de las notificaciones y de la prescripción.",
    intro: [
      "Si la multa no se paga en los 15 días naturales siguientes a su firmeza, empieza la vía de apremio, con recargos y posible embargo de cuentas o salario (art. 110 de la Ley de Tráfico).",
      "Muchas personas se enteran de la multa por primera vez con el embargo. Reviso si las notificaciones anteriores se hicieron correctamente y si la sanción o la deuda pueden haber prescrito.",
    ],
    cuando: [
      "Le han embargado la cuenta por una multa que no conocía.",
      "Ha recibido una providencia de apremio.",
      "Cree que la multa es muy antigua.",
    ],
    hacemos: [
      "Petición del expediente y de las notificaciones.",
      "Recurso contra la providencia de apremio o la diligencia de embargo.",
      "Solicitud de devolución cuando procede.",
    ],
    faq: [
      { q: "¿Cuánto tarda en prescribir una multa?", a: "La sanción de multa prescribe a los cuatro años desde que es firme en vía administrativa (art. 112.4). La prescripción del cobro en vía de apremio se rige por la normativa tributaria." },
      { q: "¿Cuánto cuesta?", a: "Orientativamente, 363 € con el IVA incluido. El precio definitivo se confirma por escrito antes de empezar." },
    ],
  },
  {
    slug: "alcoholemia-delitos-trafico",
    icono: "martillo",
    titulo: "Alcoholemia y delitos de tráfico",
    corto: "Penal",
    penal: true,
    precio: 1000,
    tramos: [
      { fase: "Si el asunto termina en la Sección de Instrucción (por ejemplo, con conformidad en el juicio rápido)", precio: 1000 },
      { fase: "Si hay que ir a juicio ante la Sección de lo Penal", precio: 1500 },
    ],
    title: "Abogado de alcoholemia y juicio rápido en Toledo y Madrid",
    h1: "Abogado para alcoholemias y delitos de tráfico",
    meta: "¿Citado a un juicio rápido por alcoholemia? Le asisto en Illescas, Toledo y Madrid. Desde 1.210 €, IVA incluido. Llame antes de declarar: 698 418 109.",
    resumen: "Defensa penal en juicios rápidos: alcohol, drogas, velocidad, permiso.",
    consulta: "Déjeme sus datos y le llamo. Si ya tiene fecha en el juzgado de guardia, marque la casilla de urgencia o llame directamente.",
    intro: [
      "Si le han citado en el juzgado de guardia por alcoholemia, llame antes de declarar. Tiene derecho a examinar el atestado, a no declarar y a ir con el abogado que usted elija (arts. 118 y 796 LECrim).",
      "Le asisto en el juzgado de guardia, estudio el atestado y le digo si conviene la conformidad o el juicio, y qué consecuencias tiene cada opción.",
    ],
    cuando: [
      "Le han citado ante el juzgado de guardia por un delito de tráfico.",
      "Ha dado más de 0,60 mg/l en aire o ha tenido un accidente tras beber.",
      "Se negó a realizar la prueba.",
      "Le han denunciado por conducir sin permiso, sin puntos o con el permiso retirado.",
    ],
    hacemos: [
      "Estudio del atestado, de las dos mediciones y de los tiempos entre ellas.",
      "Asistencia en la declaración y en el juzgado de guardia.",
      "Conformidad si le conviene, con la reducción de un tercio de la pena (art. 801 LECrim), o defensa en juicio.",
    ],
    secciones: [
      { h2: "Cuándo es delito y cuándo es multa", p: [
        "Es delito conducir con más de 0,60 mg/l en aire espirado (1,2 g/l en sangre), o con una tasa menor si el alcohol o las drogas influyeron en la conducción. También superar en más de 60 km/h el límite en vía urbana o en más de 80 km/h en interurbana (art. 379 CP).",
        "Por debajo de esa tasa y sin influencia en la conducción, lo habitual es una sanción administrativa: el límite general es de 0,25 mg/l, y de 0,15 mg/l para conductores profesionales y noveles (art. 20 del Reglamento General de Circulación)." ] },
      { h2: "Qué pena prevé la ley", p: [
        "En la alcoholemia: prisión de tres a seis meses, o multa de seis a doce meses, o trabajos en beneficio de la comunidad de treinta y uno a noventa días. En todos los casos, privación del permiso por más de un año y hasta cuatro (art. 379 CP).",
        "Negarse a la prueba se castiga con prisión de seis meses a un año y privación del permiso por más de un año y hasta cuatro (art. 383 CP). Por eso conviene someterse a ella y pedir después el análisis de contraste." ] },
      { h2: "Qué ocurre en el juzgado de guardia", p: [
        "Leo el atestado antes de que usted declare. Después el fiscal formula acusación y hay dos caminos: aceptar los hechos con la pena reducida en un tercio, lo que supone una condena, o no aceptarlos y preparar el juicio.",
        "Si no hay conformidad, el juicio se señala dentro de los quince días siguientes, en principio (art. 800 LECrim)." ] },
      { h2: "Qué debe tener a mano", p: [
        "La citación, con el juzgado, la fecha y la hora. La copia de lo que firmó en el control. Su permiso de conducir. Si conduce para trabajar, el contrato o un certificado de la empresa.",
        "Envíeme una foto de la citación por WhatsApp al 698 418 109 y le confirmo si puedo asistirle en esa fecha." ] },
    ],
    faq: [
      { q: "¿Me quitarán el carné?", a: "Si hay condena por alcoholemia, sí: la ley prevé más de un año y hasta cuatro (art. 379 CP). Si la privación supera los dos años, el permiso pierde su vigencia y hay que volver a obtenerlo (art. 47 CP)." },
      { q: "¿Cuánto cuesta?", a: "Orientativamente, 1.210 € con el IVA incluido si el asunto termina en la Sección de Instrucción y 1.815 € con el IVA incluido si hay que ir a juicio ante la Sección de lo Penal. El precio definitivo se fija por escrito tras estudiar el atestado." },
      { q: "¿Puedo entrar en prisión?", a: "La ley prevé la prisión como alternativa a la multa o a los trabajos en beneficio de la comunidad. Qué pena se pide depende de la tasa, de si hubo accidente y de los antecedentes. Se lo explico al ver el atestado." },
      { q: "¿Me conviene la conformidad?", a: "Depende de la prueba. La pena se reduce en un tercio, pero es una condena y deja antecedentes. Por eso hay que leer el atestado antes de decidir." },
      { q: "¿Tendré antecedentes penales?", a: "Sí, si hay condena. Se pueden cancelar cuando, cumplida la pena, pasa el plazo legal sin volver a delinquir: dos años para penas que no excedan de doce meses (art. 136 CP)." },
      { q: "¿Puedo ir con mi abogado o me ponen uno de oficio?", a: "Puede acudir con el abogado que elija. Si no designa ninguno, se le nombra uno de oficio (art. 796 LECrim)." },
    ],
  },
];

export const conPrecio = (p) => (p == null ? null : { base: p, total: Math.round(p * (1 + IVA) * 100) / 100 });
export const euros = (n) => n.toLocaleString("es-ES", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2, useGrouping: "always" }) + " €";
