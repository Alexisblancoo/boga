# Cómo actualizar la ropa

1. Llenar una planilla con las columnas de `plantilla.csv` y descargarla como CSV.
   - `precio`: número entero en Bs, sin puntos. Vacío = se confirma por mensaje.
   - `tallas` y `colores`: separados con `|`, por ejemplo `S|M|L`.
   - `foto`: ruta dentro del proyecto, por ejemplo `img/polo.webp`. Vacío = muestra de tela.
   - `descripcion` (opcional): una frase sobre la tela o el corte.
   - `disponible`: `sí` o `no`. Con `no`, la prenda no sale en la página.
2. `node herramientas/armar.cjs --planilla ropa.csv`
   Si hay un error no cambia nada y dice qué fila corregir. La planilla reemplaza todo el catálogo.
3. `node herramientas/probar.cjs` y `node --test herramientas/armar.prueba.cjs`

Para un cambio chico: editar `catalogo.json` y correr `node herramientas/armar.cjs`.
Las pruebas de `pruebas/casos/coleccion.js` describen las dos líneas actuales; al cargar prendas reales hay que actualizarlas.
