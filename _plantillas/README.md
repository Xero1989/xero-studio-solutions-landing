# Menú y footer compartidos

Una sola plantilla para todo el sitio. Cambias una vez y se refleja en las
11 páginas públicas.

- `menu.html` — menú superior (con tokens `{{ACTIVO_...}}` para el enlace
  de la página actual; no los borres).
- `footer.html` — pie de página.
- `build.py` — aplica las plantillas a cada página.

## Cómo hacer un cambio

1. Edita `menu.html` o `footer.html`.
2. Ejecuta desde la raíz del sitio: `python3 _plantillas/build.py`
3. Publica por GitHub sync las páginas que el script reporte cambiadas
   (y la plantilla editada).

Verificar sin escribir: `python3 _plantillas/build.py --check`

El resultado es HTML estático en cada página (sin includes por JavaScript),
así que el SEO no se afecta. El footer de referencia es el de la homepage y
su CSS completo vive dentro de `footer.html` (bloque <style> al inicio), para
que el CSS propio de cada página no lo deforme: no lo quites. Los estilos del
menú viven en el CSS de cada página.
