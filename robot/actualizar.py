"""Crea la edición del día de noticias.json a partir de fuentes RSS públicas.

Sin IA ni claves: usa el titular y el resumen que publica cada medio y enlaza al
artículo. Si no hay bastantes noticias, no cambia nada y sigue la edición anterior.
Uso: python3 robot/actualizar.py [--rehacer]   (--rehacer cambia la edición de hoy)
"""
import gzip, html, json, re, sys, unicodedata, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ARCHIVO = Path(__file__).resolve().parent.parent / 'noticias.json'

# (medio, dirección, tema). Tema None: se decide por las palabras del titular.
FUENTES = [
    ('DW', 'https://rss.dw.com/xml/rss-sp-top', 'mundo'),
    ('BBC Mundo', 'https://feeds.bbci.co.uk/mundo/rss.xml', 'mundo'),
    ('France 24', 'https://www.france24.com/es/rss', 'mundo'),
    ('Noticias ONU', 'https://news.un.org/feed/subscribe/es/news/all/rss.xml', 'mundo'),
    ('El Tiempo', 'https://www.eltiempo.com/rss/colombia.xml', 'mundo'),
    ('Europa Press', 'https://www.europapress.es/rss/rss.aspx?ch=00298', None),
    ('Mongabay', 'https://es.mongabay.com/feed/', None),
    ('NASA', 'https://www.nasa.gov/es/feed/', None),
    ('WIRED', 'https://es.wired.com/feed/rss', None),
    ('Xataka', 'https://www.xataka.com/index.xml', None),
    ('Hipertextual', 'https://hipertextual.com/feed', None),
]
# En orden: gana el primer tema que encaje.
TEMAS = [
    ('robots', r'robots?|robotic\w*|humanoides?|drones?|exoesqueletos?'),
    ('ia', r'ia|inteligencia artificial|chatgpt|openai|anthropic|claude|gemini|chatbots?|deepmind|redes? neuronal(es)?'),
    ('animales', r'animal(es)?|especies?|aves?|pajaros?|ballenas?|delfin(es)?|perros?|gatos?|monos?|primates?|peces|pez|tiburon(es)?|insectos?|abejas?|mariposas?|polillas?|hormigas?|ranas?|tortugas?|pinguinos?|elefantes?|lobos?|jaguar(es)?|pulpos?|murcielagos?|osos?|fauna|dinosaurios?|aranas?|serpientes?|orcas?'),
    ('espacio', r'nasa|esa|espacial(es)?|espacio exterior|planetas?|exoplanetas?|marte|luna|lunar|asteroides?|cometas?|galaxias?|telescopio|astronautas?|satelites?|cohetes?|spacex|agujeros? negros?|estrellas?|artemis|james webb|via lactea|jupiter|saturno'),
]
INSECTOS = r'insectos?|abejas?|mariposas?|polillas?|hormigas?'
FUERA = (r'futbol|liga|gol(es)?|fichajes?|horoscopo|loteria|chance|ofertas?|descuentos?|rebajas?|rebajad\w+|chollos?|amazon|black friday|precio|'
         r'series?|peliculas?|estrenos?|netflix|cine|videojuegos?|famos[oa]s?|en vivo|en directo|minuto a minuto|podcast|'
         r'comprar|baratos?|euros|mejores|trucos?|violacion|abuso|abusos|descuartiz\w*|suicid\w*|asesin\w*|cadaver(es)?|sorteo|receta|test')
TOPE = {'mundo': 3, 'animales': 2, 'espacio': 2, 'ia': 2, 'robots': 2}
TOTAL = 8

PASOS = [
    ('Camina 10 minutos sin el celular en la mano', 'Mira lejos: tus ojos descansan de la pantalla.'),
    ('Ordena una sola superficie: la mesa o la silla', 'Diez minutos bastan. Para cuando termine el tiempo.'),
    ('Estira el cuello, los hombros y la espalda', 'Despacio y sin que duela, unos 10 minutos.'),
    ('Lee cinco páginas de un libro de papel', 'Deja el celular en otra habitación.'),
    ('Escribe a mano tres cosas que quieres hacer hoy', 'Solo tres. Empieza por la más corta.'),
    ('Dibuja algo que tengas delante', 'No tiene que quedar bien. Se trata de mirar.'),
    ('Baila tres canciones seguidas', 'Son unos 10 minutos de movimiento.'),
    ('Asómate afuera y busca un ave', 'Fíjate en su forma, su color y cómo se mueve.'),
    ('Ventila tu cuarto y tiende la cama', 'Aire nuevo y una cosa terminada.'),
    ('Habla 10 minutos con alguien, sin pantalla', 'Cuéntale la noticia que más te sorprendió.'),
    ('Sube y baja escaleras a tu ritmo', 'Descansa cuando lo necesites.'),
    ('Prepara algo sencillo de comer', 'Con lo que ya haya en la cocina.'),
    ('Busca la luna o tres estrellas esta noche', 'Si está nublado, mira cómo se mueven las nubes.'),
]


def plano(s):
    """Minúsculas y sin tildes, para comparar palabras."""
    s = unicodedata.normalize('NFD', s.lower())
    return ''.join(c for c in s if unicodedata.category(c) != 'Mn')


def tiene(patron, texto):
    return re.search(rf'\b(?:{patron})\b', plano(texto)) is not None


def limpio(s):
    s = html.unescape(html.unescape(s or ''))
    s = re.sub(r'<(script|style|figure|figcaption)\b.*?</\1>', ' ', s, flags=re.S | re.I)
    s = re.sub(r'<[^>]*>', ' ', s)
    s = re.split(r'\bLa entrada\b|\bThe post\b|\bSeguir leyendo\b|\bLeer más\b|\[…\]|\[\.\.\.\]', s)[0]
    return re.sub(r'\s+([.,;:])', r'\1', ' '.join(s.split())).strip(' -–—')


def recorta(s, tope):
    """Frases enteras hasta el tope; si la primera ya es larga, corta en una palabra."""
    sale = ''
    for frase in re.split(r'(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«"“])', s):
        if len(sale) + len(frase) > tope:
            break
        sale = f'{sale} {frase}'.strip()
    if sale:
        return sale if sale[-1] in '.!?…»"”' else sale + '.'
    return s[:tope].rsplit(' ', 1)[0].rstrip(' ,;:.') + '…'


def fecha(s):
    s = (s or '').strip()
    try:
        d = parsedate_to_datetime(s)
    except (TypeError, ValueError):
        try:
            d = datetime.fromisoformat(s.replace('Z', '+00:00'))
        except ValueError:
            return None
    return d if d.tzinfo else d.replace(tzinfo=timezone.utc)


def leer(medio, url, tema):
    pet = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (compatible; noticiero-rss/1.0)'})
    with urllib.request.urlopen(pet, timeout=25) as r:
        datos = r.read(8_000_000)
    if datos[:2] == b'\x1f\x8b':
        datos = gzip.decompress(datos)
    raiz = ET.fromstring(datos.strip())
    ahora, sale = datetime.now(timezone.utc), []
    entradas = [e for e in raiz.iter() if e.tag.split('}')[-1] in ('item', 'entry')]
    print(f'{medio}: {len(entradas)} entradas', end=', ')
    for it in entradas:
        c = {}
        for e in it:
            k = e.tag.split('}')[-1]
            c.setdefault(k, e.get('href') if k == 'link' and e.get('href') else ''.join(e.itertext()))
        titulo = limpio(c.get('title'))
        texto = limpio(c.get('description') or c.get('summary') or c.get('encoded'))
        enlace = (c.get('link') or '').strip()
        enlace = re.sub(r'^http://', 'https://', enlace)
        cuando = fecha(c.get('pubDate') or c.get('date') or c.get('published') or c.get('updated'))
        horas = 48 if tema == 'mundo' else 24 * 7
        if not (cuando and timedelta(hours=-3) < ahora - cuando < timedelta(hours=horas)):
            continue
        if not enlace.startswith('https://') or not 25 <= len(titulo) <= 115 or len(texto) < 50:
            continue
        # Los avances pueden tener varios días: «esta noche» ya no sería cierto.
        if tema != 'mundo' and tiene(r'hoy|esta noche|manana|esta semana', titulo):
            continue
        if tiene(FUERA, titulo) or titulo.endswith('…'):
            continue
        t = tema or next((n for n, p in TEMAS if tiene(p, titulo)), None)
        if not t:
            continue
        n = {'id': re.sub(r'[^a-z0-9]+', '-', plano(titulo)).strip('-')[:60], 'tema': t, 'titulo': titulo.rstrip('.'),
             'corto': recorta(texto, 230 - len(titulo)), 'resumen': recorta(texto, 420), 'ojo': '', 'fuente': medio,
             'publicado': cuando.date().isoformat(), 'idioma': 'español', 'url': enlace}
        if t == 'animales' and tiene(INSECTOS, titulo):
            n['arte'] = 'polilla'
        if medio == 'El Tiempo':
            n['arte'] = 'montes'
        sale.append(n)
    return sale


def claves(titulo):
    return {p for p in re.findall(r'\w+', plano(titulo)) if len(p) > 4}


def parecida(a, b):
    a, b = claves(a), claves(b)
    return len(a & b) >= max(2, 0.4 * min(len(a), len(b)))


def elegir(grupos, vistas):
    """Por turnos: una noticia de cada medio por vuelta, en el orden del propio medio."""
    elegidas = []
    for vuelta in range(12):
        for lista in grupos:
            if vuelta >= len(lista):
                continue
            n = lista[vuelta]
            if sum(e['tema'] == n['tema'] for e in elegidas) >= TOPE[n['tema']]:
                continue
            if any(n['url'] == v['url'] or parecida(n['titulo'], v['titulo']) for v in vistas + elegidas):
                continue
            elegidas.append(n)
    mundo = [n for n in elegidas if n['tema'] == 'mundo']
    resto = [n for n in elegidas if n['tema'] != 'mundo']
    # Primero uno de cada tema, para que haya variedad.
    veces, turno = {}, []
    for n in resto:
        veces[n['tema']] = veces.get(n['tema'], 0) + 1
        turno.append((veces[n['tema']], n))
    resto = [n for _, n in sorted(turno, key=lambda x: x[0])]
    return mundo + resto[:TOTAL - len(mundo)]


def main():
    hoy = datetime.now(ZoneInfo('Europe/Berlin')).date()
    ediciones = json.loads(ARCHIVO.read_text('utf-8'))
    if any(e['fecha'] == hoy.isoformat() for e in ediciones):
        if '--rehacer' not in sys.argv:
            return print('La edición de hoy ya existe.')
        ediciones = [e for e in ediciones if e['fecha'] != hoy.isoformat()]
    grupos = []
    for medio, url, tema in FUENTES:
        try:
            lista = leer(medio, url, tema)
            print(f'{len(lista)} útiles')
            grupos.append(lista)
        except Exception as e:  # una fuente caída no debe parar a las demás
            print(f'{medio}: FALLA ({type(e).__name__}: {e})')
    noticias = elegir(grupos, [n for e in ediciones for n in e['noticias']])
    for n in noticias:
        print(f"- [{n['tema']}] {n['titulo']} ({n['fuente']})\n    {n['corto']}")
    if len(noticias) < 4 or noticias[0]['tema'] != 'mundo':
        return print('Muy pocas noticias: se queda la última edición buena.')
    titulo, texto = PASOS[hoy.toordinal() % len(PASOS)]
    nueva = {'fecha': hoy.isoformat(), 'paso': {'titulo': titulo, 'texto': texto}, 'noticias': noticias}
    ediciones = sorted([nueva, *ediciones], key=lambda e: e['fecha'], reverse=True)[:7]
    ARCHIVO.write_text(json.dumps(ediciones, ensure_ascii=False, indent=1) + '\n', 'utf-8')
    print('Edición nueva guardada.')


if __name__ == '__main__':
    main()
