# Web de multas de tráfico — Javier de Ramos Abogados — Puesta en marcha

Web independiente para recurrir multas de tráfico, con diseño propio en la línea de abogadosillescas.com: páginas rápidas y bien posicionables, precios por trámite, infografías de plazos, formulario de contacto que llega a su correo, chat con IA y herramienta «Analizar mi multa» con subida de foto de la notificación.

## 0. Qué hay en la carpeta

| Archivo / carpeta | Para qué sirve |
|---|---|
| `site.config.mjs` | **Sus datos** (NIF, dirección, teléfono, email, dominio). Es lo único que tiene que rellenar. |
| `content.mjs` | Textos de las 11 áreas de práctica. Puede editarlos. |
| `build.mjs` | Genera las páginas. No hace falta tocarlo. |
| `public/` | La web generada (HTML, estilos, imágenes). |
| `functions/api/` | Servidor: `contacto` (correo), `chat` y `orientacion` (IA). |
| `lib/prompts.mjs` | Instrucciones del asistente de IA (reglas deontológicas incluidas). |

## 1. Coste mensual previsto

| Servicio | Para qué | Coste | Enlace oficial |
|---|---|---|---|
| Cloudflare Pages | Alojamiento + servidor | **0 €** (plan gratuito: 100.000 peticiones/día; admite uso comercial) | https://pages.cloudflare.com |
| Resend | Enviar los formularios a su email | **0 €** hasta 3.000 correos/mes y 100/día | https://resend.com/pricing |
| API de Anthropic (Claude) | Chat y orientación con IA | **De pago por uso**. Estimación: ~1 céntimo por mensaje de chat y ~4–5 céntimos por orientación con foto (modelo Claude Opus 5.5, 4 $/20 $ por millón de tokens). Con 300 conversaciones al mes, del orden de 10–20 €. | https://platform.claude.com |
| Dominio `.es` | Su dirección web | ~10 €/año (si no tiene ya uno) | Cloudflare Registrar o su proveedor |

> **Importante:** su suscripción a Claude Pro **no incluye** la API. La API se contrata y se factura aparte, con tarjeta, en platform.claude.com. Fije un **límite de gasto mensual** (por ejemplo, 30 $) en *Settings → Limits*.
>
> Para abaratar, en la variable `ANTHROPIC_MODEL` puede poner `claude-sonnet-5-5` (aprox. la mitad de coste) o `claude-haiku-5-5` (mucho más barato, respuestas menos finas). Si no la define, se usa `claude-opus-5-5`.

## 2. Rellenar sus datos (5 minutos)

1. Abra `site.config.mjs` con Visual Studio Code.
2. Ya están todos los datos: dominio `triplexabogados.es`, NIF, dirección, teléfono y WhatsApp 698 41 81 09, email, horario y titulación. Solo debe revisarlos si alguno cambia.
3. Opcional: `geo` (coordenadas del despacho) para el enlace «Cómo llegar»; `googleReviewsUrl` para enlazar a sus reseñas reales de Google.
4. Precios: están en `content.mjs`, campo `precio` de cada servicio (sin IVA). Si cambia uno, la web, los datos para Google y el asistente se actualizan solos.
5. Fotos: ya incluidas en `public/assets/` (`abogado-retrato`, `abogado-revisando`, `abogado-despacho`, `abogado-cliente`, `fachada`, en .webp y .jpg).

## 3. Publicar (opción recomendada: GitHub + Cloudflare, sin instalar nada)

> Los nombres de los menús de Cloudflare, Resend y Anthropic pueden variar ligeramente con el tiempo.

**A. Subir el proyecto a GitHub**
1. Cree una cuenta en https://github.com y pulse **New repository** → nombre `web-multas` → **Private** → *Create repository*.
2. En la página del repositorio, pulse **uploading an existing file** y arrastre **todo el contenido de la carpeta** del proyecto **excepto** `node_modules` (si existe). Pulse **Commit changes**.

**B. Conectar Cloudflare Pages**
1. Cree una cuenta en https://dash.cloudflare.com/sign-up.
2. Menú izquierdo: **Workers & Pages** → **Create** → pestaña **Pages** → **Connect to Git** → autorice GitHub → elija `web-multas`.
3. En *Build settings* escriba:
   - **Framework preset:** None
   - **Build command:** `npm run build`
   - **Build output directory:** `public`
4. Pulse **Save and Deploy**. En 1–2 minutos tendrá la web en `https://web-multas.pages.dev`.
   ✔ Comprobación: abra esa dirección y navegue por las páginas.

**C. Configurar el correo (Resend)**
1. Cree cuenta en https://resend.com → **Domains** → **Add domain** → triplexabogados.es → copie los registros DNS que indica en Cloudflare (*DNS → Records*). Espere a que aparezca **Verified**.
2. **API Keys** → **Create API key** (permiso *Sending access*) → copie la clave.

**D. Clave de la API de Claude**
1. Entre en https://platform.claude.com → **Billing**: añada tarjeta y saldo → **Settings → Limits**: límite mensual.
2. **API Keys** → **Create Key** → copie la clave.

**E. Variables secretas en Cloudflare**
En su proyecto de Pages: **Settings → Variables and Secrets → Add** (tipo *Secret*, entorno *Production*):

| Nombre | Valor |
|---|---|
| `ANTHROPIC_API_KEY` | la clave de Claude |
| `RESEND_API_KEY` | la clave de Resend |
| `MAIL_TO` | el correo donde quiere recibir las consultas |
| `MAIL_FROM` | `Web multas <web@triplexabogados.es>` (dominio verificado en Resend) |
| `ANTHROPIC_MODEL` | (opcional) `claude-sonnet-5-5` o `claude-haiku-5-5` |

Después: **Deployments → … → Retry deployment** para que tome las variables.
✔ Comprobación: envíe el formulario de contacto y pruebe el chat.

**F. Su dominio**
**Custom domains → Set up a custom domain** → escriba `triplexabogados.es` y siga las instrucciones. Cloudflare activa el HTTPS automáticamente.

**G. Protección contra abusos (recomendado)**
En Cloudflare, en su dominio: **Security → WAF → Rate limiting rules → Create rule**. Si la ruta contiene `/api/`, límite de 20 peticiones por minuto por IP, acción *Block*. El plan gratuito permite una regla.

## 4. Cambios posteriores

Edite el archivo en GitHub (icono del lápiz) → *Commit changes*. Cloudflare vuelve a publicar solo en 1–2 minutos.

## 5. Probar en su ordenador (opcional)

Requiere Node.js 20 o superior (https://nodejs.org, versión LTS). En la terminal de VS Code (*Terminal → New Terminal*), dentro de la carpeta del proyecto:

```
npm install
npm run dev
```

Abra http://127.0.0.1:8788. Para que funcionen la IA y el correo en local, cree un archivo `.dev.vars` con las mismas variables del apartado E (no lo suba nunca a GitHub; ya está excluido en `.gitignore`).

## 6. Cumplimiento: lo que debe revisar usted

- **LSSI art. 10:** el aviso legal ya incluye todos los apartados; solo faltan los datos `PENDIENTE`.
- **RGPD:** la política de privacidad enumera Cloudflare, Resend y Anthropic como encargados. Antes de publicar, **acepte en cada proveedor su acuerdo de encargo del tratamiento (DPA)** y compruebe la base de las transferencias internacionales que cita la política (adhesión al Marco de Privacidad de Datos UE‑EE. UU. o cláusulas contractuales tipo). **No he podido confirmar** la certificación concreta de cada proveedor.
- **Registro de actividades de tratamiento:** añada las actividades «consultas web» y «asistente IA».
- **Reglamento de IA (UE) 2024/1689, art. 50:** el chat y la orientación informan al usuario de que interactúa con una IA. No elimine esos avisos.
- **Deontología:** no hay testimonios inventados, ni promesas de resultado, ni porcentajes de éxito. El asistente tiene prohibido darlos (`lib/prompts.mjs`). Si añade opiniones, que sean reales y con consentimiento.
- **Conservación:** los correos de consultas sin encargo deben borrarse como máximo a los 12 meses, que es el plazo que indica la política.
