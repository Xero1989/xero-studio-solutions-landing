#!/usr/bin/env python3
"""Aplica el menú único compartido a las páginas principales y el footer a las que ya lo usan.

Uso:
    python3 _plantillas/build.py           # aplica las plantillas
    python3 _plantillas/build.py --check   # solo verifica, no escribe

Cómo cambiar el menú o el footer en TODO el sitio:
    1. Edita _plantillas/menu.html o _plantillas/footer.html (una sola vez).
    2. Ejecuta: python3 _plantillas/build.py
    3. Publica por GitHub sync las páginas que el script reporte cambiadas.

El HTML final sigue siendo estático (menú y footer quedan escritos en cada
página), así que el SEO no cambia: títulos, meta, canonical y contenido
no se tocan. Solo se reemplaza el bloque entre los marcadores
<!-- PLANTILLA:MENU inicio/fin --> y <!-- PLANTILLA:FOOTER inicio/fin -->.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLANTILLAS = Path(__file__).resolve().parent

# página -> token de enlace activo en el menú (None = ninguno)
PAGINAS = {
    "index.html": "ACTIVO_INICIO",
    "agente-de-voz/index.html": "ACTIVO_AGENTE_DE_VOZ",
    "agente-de-chat/index.html": "ACTIVO_AGENTE_DE_CHAT",
    "tienda-online/index.html": "ACTIVO_TIENDA_ONLINE",
    "google-reviews/index.html": "ACTIVO_GOOGLE_REVIEWS",
    "redes-sociales/index.html": "ACTIVO_REDES_SOCIALES",
    "paginas-web/index.html": "ACTIVO_PAGINAS_WEB",
    "paquetes/index.html": "ACTIVO_PAQUETES",
    "contacto/index.html": "ACTIVO_CONTACTO",
    "privacidad/index.html": None,
    "terminos/index.html": None,
    "crear-agente/index.html": None,
    "crear-recepcionista/index.html": None,
    "crear-tienda/index.html": None,
    "crear-posters/index.html": None,
    "crear-posters-auto/index.html": None,
    "crear-agente-voz-gratis/index.html": None,
    "probar-camila/index.html": None,
    "herramienta-posters/index.html": None,
    "posters-desde-tu-web/index.html": None,
    "voz-gratis/index.html": None,
    "probar-voz-ia/index.html": None,
    "ai-voice-agent/index.html": "ACTIVO_INICIO",
    "food-truck/index.html": None,
}
# Footer compartido solo donde ya estaba marcado (no imponerlo en crear-*)
SIN_FOOTER_COMPARTIDO = {
    "crear-tienda/index.html", "crear-posters/index.html",
    "crear-agente-voz-gratis/index.html", "herramienta-posters/index.html",
    "ai-voice-agent/index.html", "food-truck/index.html",
}
SERVICIOS = {
    "ACTIVO_AGENTE_DE_VOZ", "ACTIVO_AGENTE_DE_CHAT", "ACTIVO_TIENDA_ONLINE",
    "ACTIVO_GOOGLE_REVIEWS", "ACTIVO_REDES_SOCIALES", "ACTIVO_PAGINAS_WEB",
}


def menu_para(activo):
    tpl = (PLANTILLAS / "menu.html").read_text(encoding="utf-8").strip()
    for token in re.findall(r"\{\{(\w+)\}\}", tpl):
        if token == "ACTIVO_SERVICIOS":
            valor = " active" if activo in SERVICIOS else ""
        elif token == activo:
            # enlaces de servicio llevan también aria-current; los demás solo clase
            valor = ' class="active" aria-current="page"' if activo in SERVICIOS else ' class="active"'
        else:
            valor = ""
        tpl = tpl.replace("{{" + token + "}}", valor)
    return tpl


def reemplazar_bloque(html, nombre, nuevo):
    """Reemplaza el bloque entre marcadores; la primera vez lo crea desde la etiqueta."""
    ini = f"<!-- PLANTILLA:{nombre} inicio -->"
    fin = f"<!-- PLANTILLA:{nombre} fin -->"
    bloque = f"{ini}\n{nuevo}\n{fin}"
    patron_marcado = re.compile(re.escape(ini) + r".*?" + re.escape(fin), re.S)
    if patron_marcado.search(html):
        return patron_marcado.sub(lambda _: bloque, html, count=1)
    etiqueta = "header" if nombre == "MENU" else "footer"
    patron_etiqueta = re.compile(rf"<{etiqueta}\b.*?</{etiqueta}>", re.S)
    if not patron_etiqueta.search(html):
        raise SystemExit(f"No se encontró <{etiqueta}> para crear el bloque {nombre}")
    return patron_etiqueta.sub(lambda _: bloque, html, count=1)


def main():
    check = "--check" in sys.argv
    footer = (PLANTILLAS / "footer.html").read_text(encoding="utf-8").strip()
    cambiadas = []
    for rel, activo in PAGINAS.items():
        ruta = ROOT / rel
        html = ruta.read_text(encoding="utf-8")
        nuevo = reemplazar_bloque(html, "MENU", menu_para(activo))
        if rel not in SIN_FOOTER_COMPARTIDO:
            nuevo = reemplazar_bloque(nuevo, "FOOTER", footer)
        if nuevo != html:
            cambiadas.append(rel)
            if not check:
                ruta.write_text(nuevo, encoding="utf-8")
    if cambiadas:
        print(("Desactualizadas: " if check else "Actualizadas: ") + ", ".join(cambiadas))
        if check:
            sys.exit(1)
    else:
        print(f"Sin cambios: las {len(PAGINAS)} páginas principales ya usan el menú único.")


if __name__ == "__main__":
    main()
