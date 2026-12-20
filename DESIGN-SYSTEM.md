# Sistema de diseño · Óptica Andalus (web)

Reglas cerradas con Gabriel (DonDigital). Se aplican a todas las páginas y en los cuatro idiomas. Lo que no esté aquí se consulta antes de inventarlo.

## 1. Fuente de verdad

- **Manual de identidad v7** y **aplicaciones de marca** (cartel A4 del mostrador y directorio). La web traslada ese lenguaje; no crea uno nuevo.
- Logotipo: isotipo «ó-a», horizontal y apilado, en SVG extraído del manual. No se redibuja ni se recolorea fuera de la paleta.
- Aplicaciones (estuche, gamuza…): isotipo con www.opticaandalus.com debajo, como en el manual (estuche en cristalino, gamuza en océano).
- Los ojos del hero: isotipo con ojos blancos e iris realista (degradado y rayas), que siguen el cursor. Gabriel los prefiere así; es la única excepción a los colores planos.

## 2. Color

| Token | Hex | Uso |
|---|---|---|
| Océano | `#124057` | Texto principal, botones, filetes de título |
| Océano hondo | `#0d3346` | Pie, menú, barra superior |
| Cristalino | `#C7D6E5` | Hero, secciones de cita y cierre (como el A4) |
| Niebla | `#eef3f8` | Secciones alternas |
| Aguamarina | `#BFCFBD` | Acento de producto (lentillas) |
| Esmeralda | `#334D3D` | Acento puntual |
| Arena | `#BAAB96` | Acento de producto (gafas de sol) |
| Avellana | `#4F4036` | Acento puntual |

Fondo blanco por defecto. Colores planos: sin degradados (el hero es cristalino liso; solo el iris de los ojos lleva degradado) y nada fuera de esta paleta.

## 3. Tipografía

- **Urbanist, solo peso Regular (400)**, como en las piezas impresas. Sin negritas ni pesos finos.
- **Titulares grandes (h1, h2): MAYÚSCULAS**, interlineado justo (0,98–1), tracking −0,028 em. La segunda parte puede ir en un tono más suave del mismo peso.
- **Subtítulos (h3), nombres de servicio y datos: caja baja.**
- **Rótulos pequeños** (13–15 px): texto normal, sin mayúsculas espaciadas.
- **Numeración con punto:** «01.», «02.»…
- **Enlaces de texto:** subrayados, con flecha (→ o ↓).
- Tamaños fluidos con `clamp()`; el lema «VERÁS / QUÉ BIEN.» va siempre en dos líneas.

## 4. Formas

- **Todo cuadrado:** fotos, tarjetas de producto, iconos y avisos.
- **Botones en píldora** (`border-radius: 999px`) y **botones de icono redondos** (flechas de servicios y productos), como el del menú.
- **Redondeado solo en el pie** (la página «descubre» el pie con esquinas redondeadas) **y en el menú.** Al bajar, la cabecera fija se recoge en una píldora flotante, más corta y centrada (máx. 980 px). Entra deslizándose justo cuando la cabecera normal sale de pantalla y se queda visible; al volver arriba sale en ese mismo punto.
- Prohibidas las cajas o tarjetas redondeadas con fondo para ordenar contenido.

## 5. Composición

- **Filete océano bajo cada título de sección**, como el directorio.
- **Filas con filete** para datos: rótulo pequeño a la izquierda y valor grande a la derecha. Es el organigrama del directorio, usado en la ficha de servicio, el contacto y los datos sanitarios.
- **Dos columnas 0,8 fr / 1 fr**: título a la izquierda y contenido a la derecha. La columna derecha alinea con los nombres de la lista de servicios.
- **Lista de servicios** como la «Cartera de servicios»: número a la izquierda, nombre en la segunda columna y frase corta debajo.
- **Marcas de esquina «óptica · andalus»** en el hero, las cabeceras interiores, la sección de cita y el cierre.
- **Cabeceras de páginas interiores centradas**, como el A4. El hero de la portada va a la izquierda con los ojos a la derecha.
- **Cierre de cada página:** el cartel A4 (titular en mayúsculas, isotipo, «01. / 02.» y «¡Nos vemos pronto!»).
- Siempre hay forma de contactar al final de cada sección importante: botón «Pide tu cita» y el teléfono.
- En móvil y tableta, barra fija abajo (cuadrada, con filete) con WhatsApp, «Pide tu cita» y Llamar. Aparece tras la primera pantalla y se aparta al llegar al pie.
- Un solo título por sección: nunca dos titulares grandes seguidos.
- La cabecera de cada sección usa las mismas columnas que su contenido: el texto lateral arranca donde arrancan los nombres de la lista.

## 6. Fotografía

- **Fotos reales, con aspecto de modelo**, luz natural y **que muestren el servicio**. La referencia es la chica con gafas en el coche.
- **Ultranítidas:** WebP con respaldo JPEG, `srcset` (servicios 1280/2000/3200; resto 800–2400) y `width`/`height` siempre.
- A todo el ancho, con apertura al hacer scroll. Sin ilustraciones para personas.
- Las de stock son provisionales. La meta es sustituirlas por las de la sesión en la óptica, con los aparatos de Almudena. Para comprar se usa Adobe Stock con licencia estándar.
- Foto de referencia que le encanta a Gabriel: la de «Examen visual» (img/servicios/examen-visual-b, Unsplash photo-1513673054901-2b5f51551112). Luz natural suave, fondo claro y desenfocado, mirada a cámara, gafas de pasta bien visibles, ropa clara y neutra. Toda foto nueva se elige con este patrón, y la sesión de fotos real puede tomarla como guía. Lo que más le gusta es la modelo (fotógrafa Tamara Bellis); en Unsplash solo hay dos fotos suyas: esa y la de gafas redondas metálicas, guardada en reserva/ para otro uso que decidirá Gabriel. «Te esperamos en Barbate» lleva la optometrista con gafas delante del optotipo.

## 7. Contenido y tono

- Español de España, **de tú**, frases cortas.
- Información de valor que resuelva dudas: qué es, cómo es, si duele, qué traer, para quién es y preguntas frecuentes.
- Confianza: Almudena, óptica-optometrista colegiada n.º 13.004, y establecimiento sanitario autorizado desde 2007.
- Sin diagnósticos ni promesas. Si algo debe verlo un oftalmólogo, se deriva con informe. El carnet de conducir no sustituye al centro de reconocimiento.
- Correo: contacto@opticaandalus.com. Teléfonos: 956 43 29 01 y 665 63 76 88. Citas: citas.opticaandalus.com.

## 8. Movimiento

- GSAP y Lenis: apariciones suaves, recortes de foto y el pie que sale de debajo.
- Logo del pie: entrada al verlo (el símbolo se descubre, la tilde cae y las letras suben) y después una pequeña historia en bucle, cada ~4 s de pausa: abre los ojos (los del hero) y mira; se le caen las gafas y las sigue con la mirada; fuerza la vista; las gafas vuelven y ve bien; los aros se hacen personas (cabeza y brazos por los hombros), se abrazan y la tilde se hace corazón; todo vuelve al logo. Las piezas son el trazado del manual partido con recortes, sin redibujar. Solo corre con el pie a la vista.
- **`prefers-reduced-motion`:** sin desplazamientos, escalados ni giros; todo visible y estático.
- **Nada se mueve solo indefinidamente** (excepción: el logo del pie, que es de firma y para fuera de pantalla): la demostración de la app de citas tiene botón de pausa; el latido, el indicador «Descubre» y los parpadeos se repiten unas veces y paran.

## 9. Calidad técnica (Modern Web Guidance)

- Una sola `h1` por página, `lang` por idioma, títulos de menos de 70 caracteres y descripciones de 70 a 160.
- Fuente latina precargada. Imágenes por debajo de la primera pantalla en `loading="lazy"`.
- Preguntas frecuentes con `<details>` nativo: chevron de estilo Google al final de la fila, a la derecha, que gira al abrir; apertura animada como mejora progresiva y datos estructurados `FAQPage`.
- Párrafos sin guiones de partición (salvo en alemán).
- Migas: camino de texto «Inicio / Página», nunca botones; la actual en océano. En móvil se oculta la página actual (ya la nombra el titular).
- Cabecera de página interior: migas, un titular con una sola idea (el nombre de la página o del servicio; máx. 96 px), una entradilla y los botones. Sin etiqueta encima del titular.
- Cartera de servicios de la portada: cada fila con la foto cuadrada del servicio (retrato con gafas) pegada al nombre; en móvil la foto sustituye al número.
- «Te esperamos en Barbate»: foto 4:5 a la izquierda; titular, entradilla, datos en filas y botones a la derecha.
- Mega menú (escritorio, desde 1000 px): Servicios y Productos son botones con chevron que abren un panel (popover nativo) bajo la cabecera. Panel blanco redondeado (es menú) con: servicios con miniatura cuadrada y frase corta / productos con foto 4:5; bloque océano de cita o consulta con botones en píldora; barra inferior niebla con «Ver todos», horario, teléfono y «Cómo llegar». Se abre al pasar el ratón y con Enter/Espacio; Esc, clic fuera o tabular fuera lo cierran. En móvil, el menú a pantalla completa.
- Ritmo de imagen: ninguna sección larga solo de texto. Franja ancha 21:8 (4:3 en móvil) en Contacto; foto 4:5 en «Te esperamos en Barbate»; foto 4:3 bajo el titular en «¿Cuándo hacértelo?» de cada servicio, coherente con el servicio (en lentillas, modelo atractiva sin gafas, sonriente y mirando a cámara —Pexels 3781553—; las personas que salgan deben ser atractivas y de aspecto de modelo, nunca anodinas; Gabriel prefirió las fotos de prueba/aparato en tonometría, biomicroscopía, retinografía y carnet a retratos de personas). Nosotros: franja grande bajo la cabecera y galería asimétrica «Lo que vas a encontrar» con tres fotos a distinto ritmo de parallax (el momento de movimiento de la página). Las fotos de banco nunca se presentan como el local de la óptica. Nada de paisajes ni fotos que no muestren el servicio o las gafas. En la cartera de la portada, la foto del servicio aparece junto al cursor (solo ratón).
- Productos: cada familia con foto 4:5, número, título, entradilla, ficha en filas (directorio) y «Pide tu cita» + «o llámanos al…».
- Formulario de contacto (página Contacto, ancla #formulario): etiquetas visibles encima, campos cuadrados con borde, motivo en botones de opción en píldora, errores solo tras interactuar (en rojo con icono y texto), casilla de privacidad con primera capa de protección de datos desplegable. Se puede precargar el motivo con ?motivo=cita|productos|lentillas|otro.
- Foco visible, enlace «saltar al contenido» y objetivos táctiles de 24 px o más.
- Antes de publicar se revisan las 40 páginas, en escritorio y móvil: sin errores, enlaces rotos ni desbordes.
