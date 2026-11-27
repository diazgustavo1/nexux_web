# NEXUS — Páginas que venden

Landing page de NEXUS reconstruida como proyecto React + TypeScript + Vite + Tailwind CSS, a partir del archivo `Pagina+Nexus+Paginas+Que.tar.gz`.

## Arrancar

```bash
npm install
npm run dev
```

Abrí la URL que muestra Vite (normalmente `http://localhost:5173`).

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con hot reload. |
| `npm run build` | Type-check + build de producción en `dist/`. |
| `npm run preview` | Previsualiza el build de producción. |
| `npm run typecheck` | Solo verificación de tipos. |

## Estructura

```text
index.html
src/
  App.tsx                 # Páginas, demos, editor animado y formulario.
  AbogadoDemo.tsx         # Demo completa de landing para estudio jurídico.
  index.css               # Tailwind + estilos globales (incluye el tema de la demo).
  main.tsx                # Entry point de React.
  assets/
    5525f5276f812632-img-u7531789518483401510-2.jpg  # Logo NEXUS.
    abogado-hero.webp                                # Imagen hero de la demo.
    abogado-justicia.webp                            # Estatua de la Justicia de la demo.
public/
  kchick/                 # Landing K-CHICK (HTML/CSS/JS original) sirvida en un iframe.
```

## Formulario de presupuestos

Cada envío hace dos cosas:

1. Abre WhatsApp con el mensaje ya redactado (`https://wa.me/...`).
2. Envía el presupuesto por email usando `VITE_FORM_ENDPOINT` (Formspree). Si el envío falla, tarda más de 6 s o no hay endpoint, abre un borrador de correo a `VITE_CONTACT_EMAIL`.

La configuración está en `.env.local` (no versionada). Ejemplo en `.env.example`.

> Después de crear el form en Formspree hay que confirmar el email de destino. El plan gratuito tiene un límite mensual de envíos.

El perfil de Instagram se configura con `VITE_INSTAGRAM_URL` y aparece en el header, el menú móvil, la sección de contacto y el footer.

Las demos se abren desde **Trabajos reales → VER LA PÁGINA**. La del estudio jurídico es interactiva pero no envía consultas reales: solo valida los datos y muestra la confirmación dentro del navegador. La de **K-CHICK** es la landing original (HTML/CSS/JS) servida en un iframe: menú con buscador, carrito y checkout por WhatsApp incluidos.

Después de cambiar variables de entorno hay que reiniciar `npm run dev` / `npm run preview`.
