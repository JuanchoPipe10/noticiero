# Noticiero

Página de noticias en español: el mundo, IA, animales, espacio y robots. Una noticia por pantalla, se pasa con el dedo y tiene final: nada de desplazamiento infinito.

- `noticias.json`: las ediciones, la más reciente primero. Es lo único que cambia cada día.
- `index.html`, `style.css` y `app.js`: la app, sin dependencias ni rastreadores.
- `sw.js`: guarda la última edición para leerla sin conexión.

Los resúmenes los escribe Claude, una IA, a partir de los artículos enlazados. Puede equivocarse: la fuente original manda.

Para probarla: `python3 -m http.server` y abrir `http://localhost:8000`.
