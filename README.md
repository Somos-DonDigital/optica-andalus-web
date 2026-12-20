# Óptica Andalus · Web

Web de Óptica Andalus (C/ Pío XII, 13 · 11160 Barbate) hecha por DonDigital.
Versión de trabajo en GitHub Pages, con `noindex`.

## Stack
Astro 5 (estático) · GSAP + ScrollTrigger · Lenis · Urbanist (Fontsource, alojada en el propio sitio).
Misma base que la web del Puerto Deportivo de Benalmádena: barra superior con idioma, cabecera que se fija al hacer scroll,
menú a pantalla completa, hero y aviso de idioma.

## Identidad
- Urbanist y los seis colores del manual: cristalino `#C7D6E5`, océano `#124057`, aguamarina `#BFCFBD`, esmeralda `#334D3D`, arena `#BAAB96`, avellana `#4F4036`. Derivados: océano hondo `#0D3346` (barra, menú, pie) y niebla `#EEF3F8`.
- Logotipo en SVG (`src/lib/*.svg`), extraído del vector de las aplicaciones de marca.

## Idiomas
ES (sin prefijo), EN `/en/`, FR `/fr/`, DE `/de/`. Todas las páginas en los cuatro.
Rutas en `src/data/i18n.ts`; textos en `src/data/textos.ts` y `src/data/servicios.ts`.

## Páginas
Inicio · Nosotros · Contacto · 5 servicios con una sola plantilla (`VistaServicio.astro`).

## Comandos
```bash
npm install
npm run dev     # http://localhost:4321/optica-andalus-web/
npm run build
```
Producción: `SITE_URL=https://opticaandalus.com BASE_PATH=/ STAGING=false npm run build`.

## SEO local (Barbate)
- `<h1>` de portada «Óptica en Barbate» y títulos con la localidad en cada página y servicio.
- Datos estructurados `Optician` (dirección, teléfonos, zona servida, servicios, reserva) y `FAQPage` en la portada.
- `sitemap-index.xml` con hreflang de los cuatro idiomas; `robots.txt` bloquea la versión de trabajo y se abre con `STAGING=false`.
- Fuera de la web: ficha de Google Business Profile enlazada a opticaandalus.com y a citas.opticaandalus.com, y reseñas.

## Imágenes
- `familia-optica.jpg`: Gustavo Fring, Pexels (foto 5621833), licencia Pexels: uso comercial libre, sin atribución obligatoria.
- `servicios/*-{1280,2000,3200}.jpg`: retratos editoriales de Unsplash (licencia Unsplash: uso comercial libre, sin atribución obligatoria), servidos con srcset para que se vean nítidos en pantallas retina. Examen visual photo-1544825470-60e99eef8a70, lentes de contacto photo-1595887543484-e4a94a97abf1, tonometría photo-1486649567693-aaa9b2e59385, biomicroscopía photo-1775338845696-3d6b1f5e2124, retinografía photo-1552942362-50ecec295033, carnet de conducir photo-1576715257057-78abf64186e3. Provisionales hasta tener las fotos de la sesión en la óptica.
- `almudena.jpg`: retrato de Almudena del sistema de citas.
- Bodegones de producto e instrumental: generados con Figma AI (provisionales hasta la grabación en la óptica).
- La sección «Cita online» muestra una maqueta animada del sistema de citas real (`MovilCitas.astro`).

## Pendiente

- Validar con Almudena la información de cada servicio (`src/data/servicios-extra.ts`): duración, preparación, preguntas frecuentes y criterios de derivación al oftalmólogo. En especial: si la tonometría es de aire o de contacto y si la retinografía se hace sin dilatar.
- Fotos y vídeos reales de la óptica y del equipo (se graban cuando estén rótulo, mostrador y stands). Ahora se usan los montajes de las aplicaciones.
- Validar con Almudena los textos de los servicios y las traducciones.
- Horario de apertura de la tienda (solo figura el horario de citas).
- Textos legales (aviso legal, privacidad, cookies).
- Marcas y fotos de producto (gafas, sol, lentillas) para la página de productos.
- Confirmar con Almudena el alcance exacto de la revisión para el carnet de conducir.

## Pendiente (formulario y productos)
- Formulario de contacto: en GitHub Pages abre el correo del visitante con el mensaje redactado. Al pasar a LucusHost, poner en `site.formulario` la dirección del script de envío (PHP) para que llegue directo a contacto@opticaandalus.com.
- Faltan las páginas legales (aviso legal, política de privacidad y cookies); el formulario ya muestra la primera capa de información de protección de datos.
- Validar con Almudena la ficha de productos (`src/data/productos-extra.ts`): tipos de cristales y de lentillas que trabaja.

## Imágenes provisionales (Unsplash) — diciembre 2026
Sustituir por fotos y vídeos propios de la óptica cuando estén.
- Contacto: photo-1667964394328-78f6389e79ab (expositor de gafas)
- Nosotros: franja con la foto de familia bajo la cabecera; galería «Lo que vas a encontrar» con monturas (photo-1608539733377-5557e02926b5), gafas de sol y lentillas (fotos de producto)
- Servicios «¿Cuándo hacértelo?»: examen photo-1513673054901-2b5f51551112 (modelo favorita) · lentillas Pexels 3781553 (modelo sin gafas, luz cálida) · tonometría foróptero de Nosotros · biomicroscopía photo-1722419136179-991a684eee53 · retinografía photo-1578903279423-9fe363f1f7b1 · carnet photo-1778360508660-c82873a72cd0
- Mega menú: miniaturas recortadas de las fotos de servicios y productos (img/menu)
- Portada «Te esperamos en Barbate»: photo-1577410114274-ef015b5b6d29 (optometrista con gafas y optotipo)
- En reserva, sin usar (reserva/modelo-gafas-redondas.jpg): photo-1485875437342-9b39470b3d95, la modelo favorita con gafas redondas; Gabriel la quiere para otra cosa
