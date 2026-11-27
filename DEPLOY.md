# Manual de publicación — NEXUS

## Qué se sube

El sitio ya compilado está en:

```text
D:\proyectos\nexux_web\dist
```

Adentro están `index.html`, la carpeta `assets\` y la demo `kchick\`. Eso es HTML + CSS + JS puro: **no hace falta subir React, `src\`, `node_modules\` ni `.env.local`**.

Si cambiaste algo en el código, primero regenerá el build:

```powershell
cd D:\proyectos\nexux_web
npm install
npm run build
```

Para probarlo antes de subir:

```powershell
npm run preview -- --host=127.0.0.1 --port=4173
```

Abrí `http://localhost:4173`.

---

## Opción 1 — Netlify arrastrando la carpeta (la más simple)

1. Entrá a <https://app.netlify.com/drop>.
2. Arrastrá la carpeta **`dist`** (no la carpeta del proyecto entera).
3. Esperá el deploy. Te van a dar una URL tipo `https://nombre-random.netlify.app`.
4. **No hace falta cargar variables de entorno**: los valores ya quedaron grabados dentro del JS al compilar.

Opcional: en *Site settings → Domain management* podés poner tu dominio propio y el HTTPS es automático.

---

## Opción 2 — Netlify conectado a GitHub

1. Subí el proyecto a GitHub (podés ignorar `node_modules\`, `dist\` y `.env.local`).
2. En Netlify: **Add new site → Import an existing project**.
3. Configuración del build:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. En **Site configuration → Environment variables** cargá:

| Variable | Valor |
|---|---|
| `VITE_FORM_ENDPOINT` | `https://formspree.io/f/mdegjyol` |
| `VITE_CONTACT_EMAIL` | `nexusweboficial0@gmail.com` |
| `VITE_WHATSAPP_NUMBER` | `5492364270958` |
| `VITE_INSTAGRAM_URL` | `https://www.instagram.com/nexusweboficial/` |

5. Hacé clic en **Deploy site**.

> Importante: como acá Netlify compila por su cuenta, **sin esas 4 variables** el formulario no envía por Formspree y cae al borrador de `mailto:`.

---

## Opción 3 — Vercel

1. Importá el repositorio en <https://vercel.com/new>.
2. Vercel detecta Vite automáticamente. Confirmá:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
3. En **Project Settings → Environment Variables** agregá las mismas 4 variables de la tabla anterior, con el entorno **Production** seleccionado.
4. Deploy.

Si preferís subir el build ya armado sin que Vercel compile, desde la carpeta del proyecto podés usar:

```powershell
npx vercel dist --prod
```

En ese caso tampoco hace falta cargar variables: ya están dentro del JS.

---

## Opción 4 — Hosting genérico / cPanel / GitHub Pages

1. Subí **el contenido** de `dist\` a la raíz pública (`public_html`, `www`, `docs`, etc.).
2. `index.html` debe quedar en la raíz. Al lado deben quedar `assets\` y `kchick\`.
3. No hace falta configurar rewrites: el sitio usa anclas (`#contacto`, `#trabajos`), no rutas reales.

Si publicás en una subruta, por ejemplo `https://usuario.github.io/nexus/`, reconstruí con el base correcto antes de subir:

```powershell
npm run build -- --base=/nexus/
```

Esto es necesario porque el iframe de K-CHICK usa `import.meta.env.BASE_URL` para encontrar `/kchick/index.html`.

---

## Checklist después de publicar

- [ ] Abrir la URL y ver las 6 tarjetas de *Trabajos reales*.
- [ ] Clic en **VER LA PÁGINA** de K-CHICK: cargan menú, imágenes y carrito.
- [ ] Probar el menú móvil.
- [ ] Enviar una prueba del formulario: abre WhatsApp y envía el email a `nexusweboficial0@gmail.com`.
- [ ] Revisar el correo (y la carpeta de spam) y el panel de Formspree.
- [ ] Abrir F12 → pestaña **Console** sin errores y **Network** sin 404.
- [ ] Probar desde el celular.

---

## Recordatorios

- Si subís `dist` ya compilado: **no cargues las variables de nuevo**, ya están incluidas.
- Si el host compila desde Git: **sí cargalas**, o el formulario queda como borrador de mail.
- Formspree tiene límite mensual en el plan gratuito y hay que confirmar el email de destino.
- Después de cambiar `.env.local` o cualquier código: `npm run build` y volver a subir `dist`.
- El checkout de K-CHICK abre WhatsApp con “elegir contacto”, como en la landing original. Si querés que vaya a tu número, se cambia en `public\kchick\script.js` y se recompila.
