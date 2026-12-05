# Portfolio — Iván García Miranda

Sitio web estático multipágina (HTML, CSS y JavaScript puro) sin dependencias de build.

## Estructura

- `index.html` — Inicio (resumen rápido, métricas clave y proyectos destacados)
- `about.html` — Sobre mí, preparación para MUIARFID, enfoque transparente de uso de IA y stack
- `projects.html` — Selección curada de 8 proyectos con filtros por categoría
- `project.html?id=<slug>` — Vista detallada (*case study*) de cada proyecto
- `education.html` — Formación en UPV, objetivo MUIARFID y certificaciones
- `contact.html` — Disponibilidad para prácticas, email con copia rápida, enlaces y CV en PDF
- `js/data.js` — Todo el contenido bilingüe (ES / EN) en un único archivo editable
- `css/style.css` — Sistema visual inspirado en EchoScribe con modo oscuro y modo claro

## Cómo verlo en local

Puedes abrir directamente `index.html` con doble clic en cualquier navegador, o levantarlo con un servidor local:

```powershell
python -m http.server 8000
```

y entrar en `http://localhost:8000`.

## Publicación gratuita en GitHub Pages

1. Crea el repositorio público `ivangarmir18.github.io` en GitHub.
2. Sube el contenido de esta carpeta a la rama `main`.
3. En **Settings -> Pages**, selecciona **Deploy from a branch (`main` / `/root`)**.
4. Cuando compres un dominio barato (por ejemplo `ivangarmir.es`), añádelo en **Custom domain** y configura los registros DNS A/CNAME en tu registrador.
