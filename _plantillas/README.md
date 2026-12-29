# Menú y footer compartidos

Una sola plantilla para todo el sitio. Cambias una vez y se refleja en las
21 páginas principales (inicio, servicios, paquetes, contacto, legales y
crear-*). No crear un menú por página: cada página solo lleva el bloque
entre marcadores PLANTILLA:MENU que genera build.py.

- `menu.html` — menú superior ÚNICO: HTML + CSS (incluida la animación
  shine del botón WhatsApp, igual que el inicio) + JS (burger, dropdown,
  scrolled), todo dentro de la plantilla. Tokens `{{ACTIVO_...}}` para el
  enlace de la página actual; no los borres.
- `footer.html` — pie de página.
- `build.py` — aplica las plantillas a cada página.

## Cómo hacer un cambio

1. Edita `menu.html` o `footer.html`.
2. Ejecuta desde la raíz del sitio: `python3 _plantillas/build.py`
3. Publica por GitHub sync las páginas que el script reporte cambiadas
   (y la plantilla editada).

Verificar sin escribir: `python3 _plantillas/build.py --check`

El resultado es HTML estático en cada página (sin includes por JavaScript),
así que el SEO no se afecta. El CSS y el JS del menú viven dentro de
`menu.html` (bloques <style> y <script>), igual que el footer: no los quites
ni copies estilos del menú en el CSS de cada página, o se rompe la
constancia. La posición (fixed/sticky) la puede ajustar cada página con
`header#siteHeader` según su hero; el aspecto del menú y del botón WhatsApp
es siempre el de la plantilla.
