# Alfonso Bravo · Web y asistente de preguntas frecuentes

Este proyecto es una web con un asistente de preguntas frecuentes que aparece en forma de una mascota animada. La idea es que puedas resolver dudas desde el propio sitio sin tener que buscar la información por todas las páginas.

He separado los textos, las preguntas y la configuración del diseño para poder cambiar cosas sin tocar los componentes cada vez. Está hecho con Next.js y TypeScript y esta versión funciona en local sin necesitar una base de datos.


Web con Next.js, TypeScript y Tailwind CSS que reúne una portada provisional y un widget flotante de preguntas frecuentes con mascota animada.

El contenido, la configuración y los componentes están separados para editar textos y preguntas sin modificar la interfaz. Esta entrega funciona localmente y no requiere API ni base de datos.

[Puesta en marcha](#puesta-en-marcha) · [Estructura](#estructura) · [Mascota del widget](#mascota-del-widget)

---

## Por dónde empezaría

Lo primero que probaría es abrir la mascota desde el botón flotante, elegir una pregunta y volver a cerrar el widget. Si quieres reutilizar el proyecto para otra web, empezaría cambiando el contenido de las preguntas y los textos de la portada. Las animaciones y el diseño del widget se editan por separado.

## Puesta en marcha

Requiere Node.js 20.9 o superior (22.18 o superior para las pruebas).

```bash
npm install
npm run dev      # http://localhost:3000 (con vista previa de borradores)
npm run check    # lint + tipos + pruebas + compilación: antes de publicar
```

## Estructura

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

## Mascota del widget

El botón de ayuda es ahora una criatura animada. Consulta [`docs/mascota.md`](docs/mascota.md) para cambiar la imagen, los movimientos y el texto accesible.
