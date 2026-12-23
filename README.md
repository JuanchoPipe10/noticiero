# Noticiero

Página de noticias en español: el mundo, IA, animales, espacio y robots. Dice cuánto tiempo toma leerla y termina con un paso fuera de la pantalla.

- `noticias.json`: las ediciones, la más reciente primero. Es lo único que cambia cada día.
- `index.html`: la página, sin dependencias ni rastreadores.
- `sw.js`: guarda la última edición para leerla sin conexión.

Los resúmenes los escribe Claude, una IA, a partir de los artículos enlazados. Puede equivocarse: la fuente original manda.

Para probarla: `python3 -m http.server` y abrir `http://localhost:8000`.
