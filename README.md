# Noticiero

Página de noticias en español: el mundo, IA, animales, espacio y robots. Una noticia por pantalla, se pasa con el dedo y tiene final: nada de desplazamiento infinito.

- `noticias.json`: las ediciones, la más reciente primero. Es lo único que cambia cada día.
- `index.html`, `style.css` y `app.js`: la app, sin dependencias ni rastreadores.
- `sw.js`: guarda la última edición para leerla sin conexión.

`robot/actualizar.py` crea la edición de cada día con los titulares y resúmenes RSS de cada medio, y siempre enlaza al artículo. Lo ejecuta GitHub Actions (`.github/workflows/edicion-diaria.yml`), sin IA ni claves. Si hay pocas noticias o fallan las fuentes, queda la última edición buena. La edición del 23-dic-2026 la escribió Claude, una IA.

Para probarla: `python3 -m http.server` y abrir `http://localhost:8000`.
