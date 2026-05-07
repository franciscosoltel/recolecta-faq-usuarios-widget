# RECOLECTA FAQ Usuarios Widget

Widget reutilizable para incrustar el FAQ de usuarios de RECOLECTA en cualquier portal o CMS.

## Archivos

- `recolecta-faq-usuarios-widget.css`: estilos visuales.
- `recolecta-faq-usuarios-widget.js`: lógica del widget.
- `recolecta-faq-usuarios-data.json`: preguntas, respuestas, categorías y textos editables.
- `demo.html`: ejemplo funcional.

## Ventaja principal

Las preguntas y respuestas están separadas en `recolecta-faq-usuarios-data.json`.

Para añadir, modificar o quitar preguntas, normalmente solo hay que editar el JSON, sin tocar el JavaScript ni el CSS.

## Integración rápida

```html
<link rel="stylesheet" href="recolecta-faq-usuarios-widget.css">

<div data-recolecta-faq-usuarios-widget data-data-url="recolecta-faq-usuarios-data.json"></div>

<script src="recolecta-faq-usuarios-widget.js"></script>
```

## Integración desde CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/franciscosoltel/recolecta-faq-usuarios-widget@1.0/recolecta-faq-usuarios-widget.css">

<div
  data-recolecta-faq-usuarios-widget
  data-data-url="https://cdn.jsdelivr.net/gh/franciscosoltel/recolecta-faq-usuarios-widget@1.0/recolecta-faq-usuarios-data.json">
</div>

<script src="https://cdn.jsdelivr.net/gh/franciscosoltel/recolecta-faq-usuarios-widget@1.0/recolecta-faq-usuarios-widget.js"></script>
```

## Cómo editar preguntas y respuestas

Abre `recolecta-faq-usuarios-data.json`.

Cada sección tiene esta estructura:

```json
{
  "id": "general",
  "icon": "📌",
  "title": "1. General",
  "description": "Conceptos básicos sobre RECOLECTA y sus servicios.",
  "items": [
    {
      "question": "¿Qué es RECOLECTA?",
      "answerHtml": "<p>RECOLECTA, Recolector de Ciencia Abierta...</p>"
    }
  ]
}
```

## Personalización por atributos

```html
<div
  data-recolecta-faq-usuarios-widget
  data-data-url="recolecta-faq-usuarios-data.json"
  data-title="Preguntas frecuentes RECOLECTA"
  data-eyebrow="FAQ · RECOLECTA"
  data-intro="Guía de ayuda para usuarios."
  data-checklist-title="Antes de contactar con soporte"
  data-search-placeholder="Buscar en el FAQ..."
  data-open-text="Abrir todo"
  data-close-text="Cerrar todo">
</div>
```

## Nota sobre pruebas locales

Al usar `fetch()` para cargar el JSON, algunos navegadores pueden bloquear la carga si abres `demo.html` con doble clic usando `file://`.

Para probar en local:

```bash
python -m http.server
```

y abre:

```text
http://localhost:8000/demo.html
```
