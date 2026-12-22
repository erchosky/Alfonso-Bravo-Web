# Alfonso Bravo · Web y asistente de preguntas frecuentes

**Una portada con una mascota que resuelve las dudas sin sacarte de la página.**

![Portada de Alfonso Bravo con el asistente de dudas abierto](docs/capturas/asistente.png)

| Estado | Dónde funciona | Hecho con |
| --- | --- | --- |
| 👉🏼👈🏻 A medias | Navegador, escritorio y móvil | Next.js, TypeScript y Tailwind CSS |

Este proyecto es una web con un asistente de preguntas frecuentes que aparece en forma de una mascota animada. La idea es que puedas resolver dudas desde el propio sitio sin tener que buscar la información por todas las páginas.

He separado los textos, las preguntas y la configuración del diseño para poder cambiar cosas sin tocar los componentes cada vez. Esta versión funciona en local, sin API ni base de datos.

[Así se ve](#así-se-ve) · [Qué puedes hacer](#qué-puedes-hacer) · [Por dónde empezaría](#por-dónde-empezaría) · [Cómo arrancarlo](#cómo-arrancarlo) · [Mascota del widget](#mascota-del-widget) · [Cómo está organizado](#cómo-está-organizado)

## Así se ve

**Portada**

![Portada provisional con el nombre en grande y las cuatro secciones](docs/capturas/portada.png)

**En el móvil**

<img src="docs/capturas/movil.png" alt="Portada en un móvil con la mascota en la esquina" width="300">

*Capturas en modo vista previa. Las respuestas del asistente todavía son borradores y no se publican en producción.*

## Qué puedes hacer

- **Preguntar a la mascota.** Se abre desde la esquina, eliges un tema y lees la respuesta sin cambiar de página.
- **Moverte con el teclado.** Las flechas recorren las listas, Escape cierra el panel y el foco vuelve a su sitio.
- **Cambiar los textos sin tocar el diseño.** Preguntas, contacto y portada están en `src/content/`.
- **Trabajar con borradores.** Las respuestas sin aprobar solo se ven en la vista previa.

## Por dónde empezaría

Lo primero que probaría es abrir la mascota desde el botón flotante, elegir una pregunta y volver a cerrar el widget. Si quieres reutilizar el proyecto para otra web, empezaría cambiando el contenido de las preguntas y los textos de la portada. Las animaciones y el diseño del widget se editan por separado.

## Cómo arrancarlo

Requiere Node.js 20.9 o superior (22.18 o superior para las pruebas).

```bash
npm install
npm run dev      # http://localhost:3000 (con vista previa de borradores)
npm run check    # lint + tipos + pruebas + compilación: antes de publicar
```

## Mascota del widget

El botón de ayuda es ahora una criatura animada. Consulta [`docs/mascota.md`](docs/mascota.md) para cambiar la imagen, los movimientos y el texto accesible.

## Cómo está organizado

```
src/
  app/                  Páginas y layout de Next.js (sin textos dentro)
  content/              TODO el texto visible: se edita aquí
    site.ts             Nombre de la web y metadatos
    home.ts             Portada provisional
    faq/                Widget: categorías, preguntas, contacto y textos de interfaz
  config/
    faq-widget.config.ts  Comportamiento del widget (posición, contexto por ruta…)
  components/
    faq-widget/         Widget (ver su README técnico)
  lib/
    faq/                Lógica pura del widget: tipos, datos, validación, navegación
docs/
  guia-de-contenido.md  Guía para editar contenido y publicar
```

Regla general: **el contenido vive en `src/content/`, el diseño en los CSS y
la configuración en `src/config/`**. Los componentes solo leen de ahí.

Documentación técnica del widget (arquitectura, integración, proveedores de
datos y accesibilidad):
[`src/components/faq-widget/README.md`](src/components/faq-widget/README.md).
