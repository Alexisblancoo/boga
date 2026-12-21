# BOGA · Rediseño editorial · Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Llevar la web estática de BOGA a la dirección editorial aprobada: base crema con líneas finas, índice tipográfico, paneles partidos y bordó de acento, sin tocar el flujo de selección, el video de portada ni la mano de "En tienda".

**Architecture:** Se sigue con los mismos tres archivos (`index.html`, `estilos.css`, `app.js`), sin dependencias. El CSS se reescribe celular primero (`min-width: 768px` y `min-width: 1024px`) con los tokens de `04 Sistema de diseño`. Cada sección se reemplaza en su propia tarea. Las pruebas viven en `pruebas/`: una página que carga `index.html` en iframes de 360, 390, 800 y 1440 px, verifica el DOM, los estilos calculados y el flujo, y se corre con Chrome sin ventana. No forman parte del sitio.

**Tech Stack:** HTML, CSS y JS sin dependencias; `python -m http.server`; Chrome sin ventana (`--headless=new --dump-dom`).

**Spec (bóveda Obsidian, fuera del repo; leer antes de cada tarea):**
- `C:\Users\HP\Desktop\Obsidian\Boga\04 Sistema de diseño.md`: tokens, componentes, movimiento, accesibilidad y "Qué NO hacer".
- `C:\Users\HP\Desktop\Obsidian\Boga\05 Secciones\NN *.md`: una nota por sección, con boceto 390/1440, **textos finales exactos** y notas de implementación.
- `C:\Users\HP\Desktop\Obsidian\Boga\06 Decisiones.md`: D1–D19, E1–E7, C1–C2.

## Global Constraints

- Sitio sin dependencias. `pruebas/` y `docs/` no se enlazan desde `index.html`.
- El bloque `:root` es el de `04 Sistema de diseño §1`, copiado tal cual, incluida la media query de `--barra-alto`.
- Google Fonts: `family=Cormorant+Garamond:ital,wght@0,400;1,400&family=Jost:wght@300;400;500&display=swap`. Se deja de cargar Cormorant 500.
- CSS celular primero: base en 390, `@media (min-width: 768px)` y `@media (min-width: 1024px)`. Se elimina `@media (max-width: 760px)` de la barra.
- **Intocables (D3, D17):** en `app.js` no se tocan `abrir()`, `cerrar()`, `[data-linea]`, `fLinea`, `[data-enviar]`, `[data-cita]`, `mPase`, `[data-copiar]`, `fijar()`, `quieto`, la línea `if (quieto.matches) fijar(true);` ni el bloque de la mano (`marco`, `mano`, `mover`). En CSS no se tocan las reglas de la mano (`.cita__marco`, `.cita__foto`, `entrada`, `visto`, `deriva-mano`, `html.calma`). Las únicas excepciones son las que nombra cada tarea.
- Textos: copiar **exactos** los de la sección "Textos finales" de cada nota de `05 Secciones`. No inventar datos (D8): nada de precios, composición, tipos de prenda ni lanzamientos.
- Flechas: `⟶` (SVG de 40×9, trazo de 1px) = queda dentro del sitio; `↗` (SVG de 9×9) = sale del sitio. Toda flecha lleva `aria-hidden="true"`.
- Sobre crema no hay botones con relleno, solo enlaces con flecha. Botón con relleno solo sobre negro o bordó, uno por pantalla.
- Sin `border-radius` (salvo `.portada__pausa`), sin `box-shadow` y sin degradés sobre fotos en la base crema. Líneas de 1px: `--linea` sobre crema y `--linea-oscura` sobre negro. **Ninguna línea en `#en-tienda`.**
- Zonas táctiles de 44px o más. Foco: `outline: 2px solid` con `outline-offset: 3px`, en `--bordo-acento` sobre crema y en `--khaki` sobre negro y bordó.
- `local.webp` nunca a más de 360px CSS de ancho. `inauguracion.webp` no aparece en el sitio.
- Commits en español, con el estilo del repo (frase descriptiva) y con la línea `Co-Authored-By` que indique la sesión.
- Rama: `diseno-editorial`. Nunca commitear en `main`.

## Review Focus

1. **Selección guardada de la versión anterior** (`localStorage['boga-seleccion']`): al recargar, el contador y el panel la muestran igual. Prueba en la Tarea 1 (`flujo: selección guardada se restaura`), que debe seguir pasando al final.
2. **Llegar con un ancla** (`index.html#lino`, enlaces del índice o del cajón): el destino queda debajo de la barra fija, sin taparse. Prueba en la Tarea 7 (`anclas: destino visible bajo la barra`).
3. **Cajón abierto y la pantalla se ensancha** (rotar la tablet o agrandar la ventana a 1024px o más): el cajón se cierra y no queda una capa crema encima. Prueba en la Tarea 3 (`barra: cajón se cierra al pasar a escritorio`).
4. **Teléfono de 360px**: la barra entra sin desbordar y ninguna fila del índice se parte en dos renglones. Pruebas en la Tarea 3 (`barra: entra en 360`) y en la Tarea 5 (`índice: filas de una línea en 360`).
5. **Tablet de 800px**: barra con `≡`, paneles apilados y Síguenos en 4 columnas. Prueba en la Tarea 10 (`síguenos: 4 columnas en 800`).

---

## Estructura de archivos

| Archivo | Responsabilidad | Tareas |
|---|---|---|
| `index.html` | Estructura y textos de las secciones | 2–11 |
| `estilos.css` | Tokens, base, componentes y secciones (en ese orden, con un comentario de cabecera por bloque) | 2–14 |
| `app.js` | Flujo (intocable), barra y cajón, índice al pasar el cursor, apariciones | 3, 5, 6, 7, 9, 10, 13, 14 |
| `pruebas/index.html` | Página que corre las pruebas | 1 (cada tarea agrega su `<script>`) |
| `pruebas/arnes.js` | Registro y ejecución de pruebas en iframes, aserciones y resumen | 1 |
| `pruebas/casos/*.js` | Un archivo por área: `flujo`, `base`, `barra`, `portada`, `indice`, `coleccion`, `materiales`, `en-tienda`, `tienda`, `siguenos`, `contacto`, `modales`, `movimiento`, `limpieza` | 1–14 |
| `pruebas/correr.sh` | Levanta el servidor si hace falta, corre Chrome sin ventana e imprime el resultado | 1 |
| `README.md` | Cómo correr las pruebas y qué cambió | 14 |

---

### Task 1: Arnés de pruebas y red de seguridad del flujo

**Files:**
- Create: `pruebas/index.html`, `pruebas/arnes.js`, `pruebas/casos/flujo.js`, `pruebas/correr.sh`

**Interfaces:**
- Produces (lo usan todas las tareas):
  - `prueba(grupo: string, nombre: string, opciones: { ancho: number, alto?: number, hash?: string, almacen?: object }, fn: (ctx) => void | Promise<void>)`. Registra una prueba. `alto` por defecto: 844 si `ancho < 1024`, si no 900. `almacen`: claves de `localStorage` que se escriben antes de cargar; si falta, se borran `boga-seleccion` y `boga-calce`.
  - `ctx`: `{ doc, win, $(sel), $$(sel), css(selOEl, prop, pseudo?), caja(selOEl), esperar(ms), reglas(texto) → string[], capturarOpen() → array, anchoIframe(px) }`.
    - `reglas(texto)` devuelve el `cssText` de todas las reglas (incluidas las que están dentro de `@media`) que contienen `texto`.
    - `capturarOpen()` reemplaza `win.open` por un registro de llamadas y devuelve el array de argumentos.
    - `anchoIframe(px)` cambia el ancho del iframe.
  - Aserciones globales: `afirmar(cond, msg)`, `igual(real, esperado, msg)`, `cerca(real, esperado, tol, msg)`.
  - Cada prueba carga un iframe nuevo con `../index.html` (más `hash`), espera `load` y 400ms, ejecuta `fn` y lo quita. Las pruebas corren en serie. Con `?solo=<grupo>` solo corren las de ese grupo.
  - Resultado: `<ol id="resultados">` con un `<li class="ok|falla">` por prueba (en una falla, grupo, nombre y mensaje). Además `document.body.dataset.resumen = "OK n/n"` o `"FALLA k/n"`.
  - `pruebas/correr.sh [grupo]`:
    1. Si `curl -s localhost:8765` falla, levanta `python -m http.server 8765` desde la raíz del repo en segundo plano.
    2. Corre `"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --virtual-time-budget=120000 --dump-dom "http://localhost:8765/pruebas/?solo=$1"`.
    3. Imprime el valor de `data-resumen` y el texto de cada `li.falla`.
    4. Sale con 0 solo si el resumen empieza con `OK`.

- [ ] **Step 1: Escribir `pruebas/casos/flujo.js`** con estas pruebas, todas a 390px:
  - `flujo: elegir línea abre su modal`: clic en el primer `[data-linea]` → `#modal-linea.open === true` y el texto de `#ml-titulo` es igual al `data-linea` del botón.
  - `flujo: agregar suma al contador`: abrir el modal de la línea "Básicas de algodón pima", marcar el radio de talla `M` (`value="M"`) de `#form-linea` y hacer clic en `#form-linea button[value="ok"]` → `JSON.parse(localStorage['boga-seleccion']).length === 1` y el primer `[data-contador]` muestra `"1"`.
  - `flujo: selección guardada se restaura`: `almacen: {'boga-seleccion': '[{"linea":"Camisas 100% lino","talla":"M","cant":2}]'}` → el primer `[data-contador]` muestra `"2"`; clic en `[data-abrir-bolsa]` → `#panel-bolsa.open` y `[data-items]` contiene "Camisas 100% lino".
  - `flujo: enviar intenta abrir Instagram`: con el mismo `almacen`, `capturarOpen()`, abrir el panel, clic en `[data-enviar]` → la primera llamada empieza con `https://ig.me/m/boga.men`.
  - `flujo: avisar visita abre el modal de cita`: clic en el primer `[data-cita]` → `#modal-cita.open`.
- [ ] **Step 2: Escribir `pruebas/arnes.js`, `pruebas/index.html` (carga `arnes.js` y luego `casos/flujo.js`) y `pruebas/correr.sh`** con la interfaz de arriba.
- [ ] **Step 3: Correr** `bash pruebas/correr.sh flujo`. Esperado: `OK 5/5`, porque el código actual ya cumple el flujo. Si una prueba falla, el error está en la prueba, no en el sitio.
- [ ] **Step 4: Comprobar que el arnés detecta fallas**: cambiar temporalmente una expectativa (por ejemplo, `"3"` en lugar de `"2"`) y correr: debe salir `FALLA 1/5` con el mensaje. Revertir el cambio.
- [ ] **Step 5: Commit** `Arnés de pruebas en iframes y red de seguridad del flujo de selección`.

---

### Task 2: Tokens, base tipográfica y componentes compartidos

**Files:**
- Modify: `estilos.css` (reemplazar `:root` y la base; agregar el bloque "Componentes")
- Modify: `index.html` (URL de fuentes)
- Create: `pruebas/casos/base.js`

**Interfaces:**
- Produces (clases que usan las tareas 3–11):
  - `.cabecera`: cabecera de sección. Su línea es un `::after` de 1px con `background: var(--linea)`; la Tarea 13 la anima.
  - `.cabecera__accion`.
  - `.titulo-seccion`: Jost 300 en mayúscula, `--t-titulo`.
  - `.etiqueta`: reemplaza el uso visual de `.sobre`, pero `.sobre` se conserva como alias.
  - `.frase` (`--t-frase`), `.nombre` (`--t-nombre`), `.nombre-material` (`--t-material`).
  - `.enlace-flecha` y `.enlace-flecha--sale` (con `.flecha` en SVG, ⟶ o ↗).
  - `.panel`, `.panel__img`, `.panel__texto`.
  - `.ficha` (`<dl>`).
  - `.muestrario` y `.muestrario__etiqueta`.
  - `.boton` (el actual, ajustado a §6.6).
  - `.sr` (texto solo para lectores de pantalla).
- Fuente de valores: `04 Sistema de diseño §1, §3, §6.1–6.6, §8`.

- [ ] **Step 1: Escribir `pruebas/casos/base.js`**:
  - `base: tokens` (390): `getComputedStyle(doc.documentElement).getPropertyValue(x).trim()` da `--bordo-acento=#7A2226`, `--bordo-fondo=#1D0000`, `--linea=#B5AA98`, `--atenuado=#7A6A58`, `--crema=#EFE8DC` y `--negro=#0F0D0B`.
  - `base: cuerpo 16 en celular` (390): el `font-size` de `body` es `16px`. `base: cuerpo 17 en escritorio` (1440): `17px`.
  - `base: fuentes sin Cormorant 500`: el `href` de `link[href*="fonts.googleapis"]` contiene `Cormorant+Garamond:ital,wght@0,400;1,400` y no contiene `0,500`.
  - `base: foco bordó sobre crema`: `reglas(':focus-visible')` tiene alguna regla que contiene `--bordo-acento`.
  - `base: enlace con flecha táctil` (390): inyectar en `main` `<a class="enlace-flecha" href="#">Prueba<svg class="flecha" aria-hidden="true"></svg></a>` → `caja().height >= 44` y `css(a,'text-transform') === 'uppercase'`.
  - `base: cabecera con línea` (390): inyectar `<header class="cabecera"><h2 class="titulo-seccion">X</h2></header>` → `css(h,'background-color','::after') === 'rgb(181, 170, 152)'` y la altura del `::after` es `1px`. El `font-weight` del `h2` es `300`.
  - `base: botón sin radio`: el `border-radius` de `.boton` (cualquiera existente) es `0px`.
- [ ] **Step 2: Correr** `bash pruebas/correr.sh base`. Esperado: FALLA en tokens, cuerpo, fuentes, foco, enlace y cabecera.
- [ ] **Step 3: Implementar.**
  - Reemplazar `:root` por el de §1.
  - `body`: `font: 300 var(--t-cuerpo)/1.6 var(--sans)`.
  - Foco según §8.2: el `:focus-visible` global en `--bordo-acento`; dentro de `.portada, .cita, .contacto, .pie, dialog`, en `--khaki`.
  - Componentes según §6.1–6.6.
  - Cambiar la URL de fuentes en `index.html`.
  - Las reglas de las secciones viejas siguen en su lugar hasta que su tarea las reemplace.
- [ ] **Step 4: Correr** `bash pruebas/correr.sh base` y `bash pruebas/correr.sh flujo`. Esperado: `OK` en los dos.
- [ ] **Step 5: Commit** `Sistema editorial: tokens, tipografía y componentes compartidos`.

---

### Task 3: Barra, cajón ≡ y retiro del botón flotante

**Files:**
- Modify: `index.html` (`header.barra`, quitar `button.flotante`)
- Modify: `estilos.css` (bloque Barra; quitar `.flotante` y la media query de 760)
- Modify: `app.js` (quitar `flot`, `flotante()`, su listener, sus llamadas en `pintar()` y en `scroll`, y el listener de `resize`; agregar el cajón)
- Create: `pruebas/casos/barra.js`

**Interfaces:**
- Spec: `05 Secciones/00 Barra y menú.md` y `04 §6.7`.
- Produces:
  - `#menu-movil` (`nav.cajon[hidden]`).
  - `.barra__menu` (`aria-expanded`, `aria-controls="menu-movil"`).
  - Un solo `button.bolsa-btn[data-abrir-bolsa]` que contiene el SVG y `.bolsa-btn__texto` ("Selección (<span data-contador>0</span>)").
  - Dos `<img>` de logo dentro de `.barra__logo`.
- Decisión de este plan sobre "SELECCIÓN (0)" (pendiente en la nota): en 1024px o más, mostrar el contador aunque tenga `hidden` con `.bolsa-btn__texto [data-contador][hidden] { display: inline; }`. No se toca `pintar()`.

- [ ] **Step 1: Escribir `pruebas/casos/barra.js`**:
  - `barra: sin flotante` (390): `$('.flotante') === null` y `reglas('.flotante').length === 0`.
  - `barra: celular con ≡` (390):
    - `.barra__nav` tiene `display: none`.
    - `.barra__menu` mide 44×44 (`cerca`, ±1).
    - La bolsa mide 44×44.
    - `.barra__menu` tiene `aria-expanded="false"`.
  - `barra: abrir y cerrar cajón` (390):
    - Clic en `.barra__menu` → `#menu-movil.hidden === false`, `aria-expanded="true"` y `#barra` tiene la clase `solida`.
    - Los textos de `#menu-movil a` son `['Colección','Materiales','La tienda','Síguenos','@boga.men']`, sin espacios ni flechas, comparando sin mayúsculas.
    - Despachar `keydown` de `Escape` en `doc` → `#menu-movil.hidden === true` y `doc.activeElement` es `.barra__menu`.
  - `barra: tocar enlace cierra cajón` (390): abrir el cajón y hacer clic en `#menu-movil a[href="#materiales"]` → el cajón queda `hidden`.
  - `barra: cajón se cierra al pasar a escritorio` (390): abrir el cajón, `anchoIframe(1440)` y esperar 300ms → `#menu-movil` queda `hidden` o con `display: none`.
  - `barra: entra en 360` (360): `#barra.scrollWidth <= #barra.clientWidth` y el borde derecho de `.barra__menu` es ≤ 360 − 20 + 1.
  - `barra: escritorio` (1440):
    - `.barra__menu` tiene `display: none`.
    - Los `href` de `.barra__nav a` son `['#coleccion','#materiales','#tienda','#instagram']`.
    - `.bolsa-btn__texto` está visible y su `textContent` normalizado es `"Selección (0)"`.
  - `barra: estado sólido crema` (1440): `win.scrollTo(0, 600)`, esperar 400ms → el `background-color` de `#barra` es `rgba(239, 232, 220, 0.96)` y el logo negro está visible mientras el crema tiene `display: none`.
- [ ] **Step 2: Correr** `bash pruebas/correr.sh barra`. Esperado: FALLA.
- [ ] **Step 3: Implementar** según la nota 00.
  - Cajón: `abrirCajon()` y `cerrarCajon(devolverFoco = true)` en `app.js`.
    - Escuchan el clic en `≡`, el `keydown` de `Escape`, el clic fuera de la barra y el cajón, y el clic en cualquier `#menu-movil a`.
    - Un listener `matchMedia('(min-width: 1024px)')` `change` llama a `cerrarCajon(false)`.
    - Mientras el cajón está abierto, `#barra` lleva `solida` aunque `scrollY <= 48`. Al cerrar, recalcular.
    - Al abrir, el foco va al primer enlace del cajón.
  - Animación del cajón: §7 (280ms, `clip-path`).
- [ ] **Step 4: Correr** `bash pruebas/correr.sh barra` y `bash pruebas/correr.sh flujo`. Esperado: `OK`.
- [ ] **Step 5: Commit** `Barra editorial con cajón en celular; se retira el botón flotante`.

---

### Task 4: Portada

**Files:**
- Modify: `index.html` (`section.portada`: enlace con flecha y pie de bloque)
- Modify: `estilos.css` (bloque Portada)
- Create: `pruebas/casos/portada.js`

**Interfaces:**
- Spec: `05 Secciones/01 Portada.md`. Video, pausa y `app.js` sin cambios.

- [ ] **Step 1: Escribir `pruebas/casos/portada.js`**:
  - `portada: video intacto` (390): `.portada__video` tiene `autoplay`, `muted`, `loop` y `playsinline`, su `src` termina en `img/comienzo.mp4` y su `poster` termina en `img/caminando.webp`.
  - `portada: celular` (390):
    - El `font-size` de `#portada-titulo` es `42px`.
    - El `top` de `.portada__pausa` (relativo a la portada) es ≥ 56.
    - `.portada__acciones [data-cita]` tiene la clase `enlace-flecha` y contiene `svg.flecha`.
    - El fondo de la portada es `rgb(15, 13, 11)`.
  - `portada: escritorio` (1440):
    - El `font-size` del H1 es `84px`.
    - El ancho del video es `cerca(1440*0.44, 2)`.
    - `border-left-width` del video es `1px`.
    - `.portada__velo` tiene `display: none`.
    - Existe un elemento visible con el texto `Algodón pima · Lino 100%`.
- [ ] **Step 2: Correr** `bash pruebas/correr.sh portada`. Esperado: FALLA.
- [ ] **Step 3: Implementar** según la nota 01.
- [ ] **Step 4: Correr** `bash pruebas/correr.sh portada` y `bash pruebas/correr.sh flujo`. Esperado: `OK`.
- [ ] **Step 5: Commit** `Portada: corte limpio con línea en escritorio y enlace con flecha`.

---

### Task 5: Índice tipográfico

**Files:**
- Modify: `index.html` (nuevo `nav#indice` entre `section.portada` y `section#coleccion`)
- Modify: `estilos.css` (bloque Índice)
- Modify: `app.js` (foto al pasar el cursor, unas 15 líneas, solo con `matchMedia('(hover: hover) and (min-width: 1024px)')`)
- Create: `pruebas/casos/indice.js`

**Interfaces:**
- Spec: `05 Secciones/02 Índice.md` y `04 §6.4`.
- Produces: `nav.indice#indice > ol > li > a[href] > .indice__n + .indice__palabra + svg.flecha`, y `figure.indice__foto[aria-hidden="true"]`.
- Consumes: `.muestrario` y `.muestrario__etiqueta` (Tarea 2) para las dos tarjetas de lino.

- [ ] **Step 1: Escribir `pruebas/casos/indice.js`**:
  - `índice: lugar y destinos` (390):
    - `$('section.portada').nextElementSibling.id === 'indice'`.
    - Los `href` son `['#basicas','#camisas','#algodon-pima','#lino']`.
    - Las `.indice__palabra` son `['Básicas','Camisas','Algodón pima','Lino 100%']`.
    - Los `.indice__n` son `['01','02','01·','02·']`.
  - `índice: filas de celular` (390): cada `a` mide 64px de alto (`cerca`, ±1) y el `font-size` de `.indice__palabra` es `24px`. La `.indice__foto` está oculta (`display: none` o `hidden`).
  - `índice: filas de una línea en 360` (360): cada `a` mide 64px de alto (±1).
  - `índice: escritorio` (1440): el `font-size` de `.indice__palabra` es `56px` y `.indice__n` tiene `display: none`.
  - `índice: foto con foco` (1440): `focus()` en el primer `a` → `.indice__foto` visible, con un `img` cuyo `src` contiene `caminando`. Luego `blur()` → se oculta.
- [ ] **Step 2: Correr** `bash pruebas/correr.sh indice`. Esperado: FALLA.
- [ ] **Step 3: Implementar** según la nota 02.
  - La prueba de foco corre en un iframe sin cursor: el JS también debe escuchar `focusin` y `focusout` aunque `(hover: hover)` no se cumpla, siempre que el ancho sea de 1024px o más.
  - Composición en dos renglones a 1440: usar `<br>` controlado por CSS después de la entrada 2.
- [ ] **Step 4: Correr** `bash pruebas/correr.sh indice` y `bash pruebas/correr.sh flujo`. Esperado: `OK`.
- [ ] **Step 5: Commit** `Índice tipográfico: puerta de la colección con foto al pasar en escritorio`.

---

### Task 6: Colección con paneles partidos y muestrario de lino

**Files:**
- Modify: `index.html` (`section#coleccion`)
- Modify: `estilos.css` (bloque Colección; quitar `.lineas`, `.linea*` y `.tela--linea`, con sus reglas de celular)
- Modify: `app.js` (clic delegado de `.panel__img`; en el selector de apariciones, cambiar `.lineas li` por `.panel__img, .panel__texto > *`)
- Create: `pruebas/casos/coleccion.js`

**Interfaces:**
- Spec: `05 Secciones/03 Colección.md`, `04 §6.2` y `§6.5`.
- Produces: `article.panel#basicas` y `article.panel#camisas`, cada uno con `button.enlace-flecha[data-linea]` (valores exactos `Básicas de algodón pima` y `Camisas 100% lino`).

- [ ] **Step 1: Escribir `pruebas/casos/coleccion.js`**:
  - `colección: paneles` (390):
    - `#coleccion #basicas` y `#coleccion #camisas` existen.
    - Sus `[data-linea]` son `['Básicas de algodón pima','Camisas 100% lino']`.
    - `$('.lineas') === null`.
    - El `img` de `#basicas` tiene un `src` que termina en `caminando.webp`.
    - El texto de `#camisas .muestrario__etiqueta` contiene `Lino 100%` y `Muestra N.º 02`.
  - `colección: fichas`: los `dt` de `#basicas` son `['Tallas','Color','Calce']` y los de `#camisas` son `['Tallas','Color','Para']`. La primera `dd` es `S · M · L · XL o asesoría`.
  - `colección: bajada`: el texto de `.seccion__bajada` en `#coleccion` es `Elige y arma tu selección. Te confirmamos talla, color y precio por mensaje.`
  - `colección: foto abre su modal` (390): clic en `#camisas .panel__img` → `#modal-linea.open` y el texto de `#ml-titulo` es `Camisas 100% lino`.
  - `colección: celular apilado` (390):
    - En `#basicas`, la imagen queda arriba del texto: el `top` de `.panel__img` es menor que el de `.panel__texto`.
    - El alto dividido por el ancho del muestrario es `cerca(0.75, 0.02)`.
    - El fondo de `#coleccion` es `rgb(239, 232, 220)`.
  - `colección: escritorio 38/62` (1440):
    - El ancho de `.panel__img` dividido por el ancho del `.panel` es `cerca(0.38, 0.01)`.
    - El alto dividido por el ancho del muestrario es `cerca(1.25, 0.02)`.
    - `border-right-width` de `.panel__img` es `1px`.
  - `colección: sin botones rellenos`: ningún `.boton` dentro de `#coleccion`.
- [ ] **Step 2: Correr** `bash pruebas/correr.sh coleccion`. Esperado: FALLA.
- [ ] **Step 3: Implementar** según la nota 03.
- [ ] **Step 4: Correr** `bash pruebas/correr.sh coleccion` y `bash pruebas/correr.sh flujo`. Esperado: `OK`.
- [ ] **Step 5: Commit** `Colección: paneles partidos con ficha y muestrario de lino`.

---

### Task 7: Materiales como franja tipográfica, y anclas

**Files:**
- Modify: `index.html` (`section#materiales`, que se **mueve** después de `#coleccion`)
- Modify: `estilos.css` (bloque Materiales; quitar `.materiales__grilla` y `.material img`; `scroll-margin-top` de destinos)
- Modify: `app.js` (en el selector de apariciones, `.material` pasa de `cortina` a `aparece`)
- Create: `pruebas/casos/materiales.js`

**Interfaces:**
- Spec: `05 Secciones/04 Materiales.md` y `04 §4` (`scroll-margin-top: calc(var(--barra-alto) + 16px)`).

- [ ] **Step 1: Escribir `pruebas/casos/materiales.js`**:
  - `materiales: orden y sin fotos` (390):
    - `$('#coleccion').nextElementSibling.id === 'materiales'`.
    - `#materiales` no tiene `img` ni `.tela`.
    - `#algodon-pima` y `#lino` existen.
    - Sus `[data-linea]` son `['Básicas de algodón pima','Camisas 100% lino']`.
  - `materiales: textos`: `#algodon-pima` contiene `Fibra larga y suave al tacto, pensada para el uso diario.` y `#lino` contiene `Fresco para el calor de Santa Cruz y con caída natural.`. La frase `La calidad se ve en los pequeños detalles.` está presente.
  - `materiales: columnas` (1440): el `top` de `#algodon-pima` y el de `#lino` coinciden (±2). (390): el `top` de `#lino` es mayor que el de `#algodon-pima`.
  - `índice: los cuatro destinos existen`: por cada `#indice a`, existe `doc.querySelector(href)`.
  - `anclas: destino visible bajo la barra` (390, `hash: '#lino'`): esperar 600ms → el `top` de `#lino` es ≥ la altura de `#barra` − 1. Lo mismo con `hash: '#basicas'`.
- [ ] **Step 2: Correr** `bash pruebas/correr.sh materiales`. Esperado: FALLA.
- [ ] **Step 3: Implementar** según la nota 04, con `scroll-margin-top` en `section[id]`, `#basicas`, `#camisas`, `#algodon-pima` y `#lino`.
- [ ] **Step 4: Correr** `bash pruebas/correr.sh materiales`, `bash pruebas/correr.sh indice` y `bash pruebas/correr.sh flujo`. Esperado: `OK`.
- [ ] **Step 5: Commit** `Materiales: franja tipográfica sin fotos y anclas bajo la barra`.

---

### Task 8: En tienda (bordó limpio, mano intacta)

**Files:**
- Modify: `index.html` (`section.cita`: `id="en-tienda"`, cuerpo nuevo, quitar `ul.cita__incluye`, agregar `p.cita__nota`)
- Modify: `estilos.css` (fondo `var(--bordo-fondo)`, quitar `.cita__incluye`, agregar `.cita__nota`; **no** tocar las reglas de la mano)
- Create: `pruebas/casos/en-tienda.js`

**Interfaces:**
- Spec: `05 Secciones/05 En tienda.md`.

- [ ] **Step 1: Escribir `pruebas/casos/en-tienda.js`**:
  - `en tienda: lugar y fondo` (390): `$('#materiales').nextElementSibling.id === 'en-tienda'` y su fondo es `rgb(29, 0, 0)`.
  - `en tienda: mano intacta`: `.cita__marco` y `.cita__foto` existen, el `src` de la foto termina en `la-cita.webp` y su `alt` es `Mano con guante sosteniendo una tarjeta con el logo de BOGA`.
  - `en tienda: textos`:
    - No existe `.cita__incluye`.
    - El texto del `p` de cuerpo es `Pásate por la tienda y vemos juntos la talla y qué combina mejor. Sin compromiso de compra.`
    - `#en-tienda [data-cita]` dice `Avisar que voy`.
    - `.cita__nota` dice `Si ya armaste tu selección, la tenemos lista en el probador.`
  - `en tienda: sin líneas` (1440): en `#en-tienda` y en todos sus descendientes, la suma de `border-*-width` es 0.
- [ ] **Step 2: Correr** `bash pruebas/correr.sh en-tienda`. Esperado: FALLA.
- [ ] **Step 3: Implementar** según la nota 05.
- [ ] **Step 4: Correr** `bash pruebas/correr.sh en-tienda` y `bash pruebas/correr.sh flujo`. Esperado: `OK`.
- [ ] **Step 5: Commit** `En tienda: bloque bordó único, texto más corto y nota del probador`.

---

### Task 9: La tienda (panel con foto recortada y sedes)

**Files:**
- Modify: `index.html` (`section#tienda`)
- Modify: `estilos.css` (bloque La tienda; quitar `.tienda__fotos` y el grid viejo)
- Modify: `app.js` (selector de apariciones: `.tienda__fotos img, .tienda__texto > *` → clases nuevas)
- Create: `pruebas/casos/tienda.js`

**Interfaces:**
- Spec: `05 Secciones/06 La tienda.md` (D19, C2).
- Consumes: `.panel`, `.enlace-flecha--sale` y `.sr` (Tarea 2).

- [ ] **Step 1: Escribir `pruebas/casos/tienda.js`**:
  - `tienda: lugar` (390): `$('#en-tienda').nextElementSibling.id === 'tienda'`.
  - `tienda: foto recortada` (390 y 1440):
    - El `src` del `img` en `#tienda` termina en `local.webp`.
    - Su ancho es ≤ 360.
    - El ancho dividido por el alto es `cerca(1.5, 0.02)`.
    - Su `object-position` es `50% 100%`.
    - Su `alt` es `Bolsa de BOGA dentro de la tienda`.
  - `tienda: sedes`:
    - Los `data-wa` de `#tienda a[data-wa]` son `['Hola BOGA, ¿me pasan la ubicación de la tienda en Santa Cruz?','Hola BOGA, ¿me pasan la ubicación en Cochabamba?']`.
    - Cada enlace tiene la clase `enlace-flecha--sale` y un `.sr` que contiene `(abre Instagram)`.
    - No hay `.boton` en `#tienda`.
  - `tienda: ubicación abre Instagram` (390): `capturarOpen()` y clic en el primer `a[data-wa]` → hay una llamada que empieza con `https://ig.me/m/boga.men`.
  - `tienda: escritorio 38/62` (1440): el ancho de `.panel__img` dividido por el del `.panel` en `#tienda` es `cerca(0.38, 0.01)`.
- [ ] **Step 2: Correr** `bash pruebas/correr.sh tienda`. Esperado: FALLA.
- [ ] **Step 3: Implementar** según la nota 06.
- [ ] **Step 4: Correr** `bash pruebas/correr.sh tienda` y `bash pruebas/correr.sh flujo`. Esperado: `OK`.
- [ ] **Step 5: Commit** `La tienda: panel con foto recortada y ubicación por ciudad`.

---

### Task 10: Síguenos

**Files:**
- Modify: `index.html` (nueva `section.siguenos#instagram` entre `#tienda` y `#contacto`)
- Modify: `estilos.css` (bloque Síguenos)
- Modify: `app.js` (sumar `.siguenos__grilla li` al selector de apariciones)
- Create: `pruebas/casos/siguenos.js`

**Interfaces:**
- Spec: `05 Secciones/07 Síguenos.md` (C1).

- [ ] **Step 1: Escribir `pruebas/casos/siguenos.js`**:
  - `síguenos: lugar y celdas` (390):
    - `$('#tienda').nextElementSibling.id === 'instagram'` y `$('#instagram').nextElementSibling.id === 'contacto'`.
    - Hay 4 `li`.
    - Los `src` de los `img`, en orden, terminan en `detalle.webp`, `mesa.webp` y `polo.webp`. La tercera celda no tiene `img` y su texto contiene `Lo nuevo llega primero a Instagram.`
  - `síguenos: enlaces externos`: todo `#instagram a` tiene `href="https://www.instagram.com/boga.men/"`, `target="_blank"` y `rel` que contiene `noopener`. La acción de la cabecera dice `@boga.men` (sin flecha ni espacios).
  - `síguenos: sin inauguración`: `doc.documentElement.outerHTML` no contiene `inauguracion`.
  - `síguenos: 2×2 en celular` (390): el `top` de `li[0]` y el de `li[1]` coinciden, y el `top` de `li[2]` es mayor que el de `li[0]`.
  - `síguenos: 4 columnas en 800` (800) y `síguenos: 4 columnas en escritorio` (1440): los cuatro `li` tienen el mismo `top` (±1).
- [ ] **Step 2: Correr** `bash pruebas/correr.sh siguenos`. Esperado: FALLA.
- [ ] **Step 3: Implementar** según la nota 07.
- [ ] **Step 4: Correr** `bash pruebas/correr.sh siguenos` y `bash pruebas/correr.sh flujo`. Esperado: `OK`.
- [ ] **Step 5: Commit** `Síguenos: grilla de Instagram con fotos del sitio`.

---

### Task 11: Contacto y pie

**Files:**
- Modify: `index.html` (`p.contacto__bajada`)
- Modify: `estilos.css` (bloques Contacto y Pie)
- Create: `pruebas/casos/contacto.js`

**Interfaces:**
- Spec: `05 Secciones/08 Contacto y pie.md` (D13).

- [ ] **Step 1: Escribir `pruebas/casos/contacto.js`**:
  - `contacto: textos` (390):
    - El texto de `.contacto__bajada` es `Tallas, disponibilidad y ubicación por mensaje.`
    - El texto de `#contacto [data-canal]` es `Escribir por Instagram`.
    - El fondo de `#contacto` es `rgb(15, 13, 11)`.
  - `contacto: pie igual en contenido`:
    - El texto de `footer.pie` contiene `Santa Cruz · Cochabamba`.
    - `#anio` muestra el año actual (`String(new Date().getFullYear())`).
    - El `img` del pie tiene `alt` `BOGA`.
    - `border-top-width` de `.pie` es `1px`.
- [ ] **Step 2: Correr** `bash pruebas/correr.sh contacto`. Esperado: FALLA.
- [ ] **Step 3: Implementar** según la nota 08.
- [ ] **Step 4: Correr** `bash pruebas/correr.sh contacto` y `bash pruebas/correr.sh flujo`. Esperado: `OK`.
- [ ] **Step 5: Commit** `Contacto y pie con el nuevo sistema`.

---

### Task 12: Modal de talla con pie fijo

**Files:**
- Modify: `estilos.css` (regla de `09 Modales y panel.md`, pegada tal cual)
- Create: `pruebas/casos/modales.js`

**Interfaces:**
- Spec: `05 Secciones/09 Modales y panel.md` (D16). No se toca `app.js`.

- [ ] **Step 1: Escribir `pruebas/casos/modales.js`**:
  - `modales: agregar siempre visible` (390, alto 844):
    1. Abrir el modal de la primera línea.
    2. Abrir el `details[data-calce]` ("Tu calce"), poniendo su `open` en `true`.
    3. Esperar 300ms.
    4. Verificar que `.modal__acciones` tiene `position: sticky` y que el `bottom` de `#form-linea button[value="ok"]` es ≤ `win.innerHeight`.
  - `modales: otros diálogos sin pie fijo`: `#modal-cita .modal__acciones` (si existe) **no** tiene `position: sticky`.
- [ ] **Step 2: Correr** `bash pruebas/correr.sh modales`. Esperado: FALLA en la primera prueba.
- [ ] **Step 3: Implementar**: pegar el bloque CSS de la nota 09.
- [ ] **Step 4: Correr** `bash pruebas/correr.sh modales` y `bash pruebas/correr.sh flujo`. Esperado: `OK`.
- [ ] **Step 5: Commit** `Modal de talla: botón principal siempre visible en celular`.

---

### Task 13: Movimiento sobrio y "reducir movimiento"

**Files:**
- Modify: `estilos.css` (apariciones de 520ms; `.cabecera::after` y las verticales se dibujan; bloque `prefers-reduced-motion`)
- Modify: `app.js` (selector de apariciones final: `.cabecera`, `.panel__img`, `.panel__texto > *`, `.material`, `.cita__texto > *`, `.siguenos__grilla li`, `.contacto > *`; escalonado de 60ms con tope de 4 hermanos; umbral 0,12. Las cabeceras reciben `visto`, que dispara la línea.)
- Create: `pruebas/casos/movimiento.js`

**Interfaces:**
- Spec: `04 §7`. La mano y el video quedan sin cambios (D3, D17).

- [ ] **Step 1: Escribir `pruebas/casos/movimiento.js`**:
  - `movimiento: duraciones` (1440): inyectar un `div.aparece` → su `transition-duration` contiene `0.52s`.
  - `movimiento: todo se ve al recorrer` (1440): por cada `section` de `main` y por `#indice`:
    1. `scrollIntoView()`.
    2. Esperar 900ms.
    3. Verificar que ningún descendiente visible (`caja().height > 0`, excluida `.indice__foto`) tiene `opacity: 0`.
  - `movimiento: reducir movimiento`: existe un texto en `reglas('prefers-reduced-motion')` que contiene `.aparece` y `opacity: 1`, y otro que contiene `.cabecera::after` y `transform: none`.
  - `movimiento: mano intacta`: `reglas('deriva-mano').length > 0` y `app.js` sigue teniendo la línea `if (quieto.matches) fijar(true);`. Esto último se comprueba con `fetch('../app.js')` desde el arnés.
- [ ] **Step 2: Correr** `bash pruebas/correr.sh movimiento`. Esperado: FALLA en duraciones y en reducir movimiento.
- [ ] **Step 3: Implementar** según `04 §7`.
- [ ] **Step 4: Correr la suite completa** `bash pruebas/correr.sh`. Esperado: `OK n/n`.
- [ ] **Step 5: Commit** `Movimiento sobrio: apariciones cortas, líneas que se dibujan y reducir movimiento`.

---

### Task 14: Limpieza, documentación y capturas para validar

**Files:**
- Modify: `estilos.css` (borrar reglas sin uso), `README.md`
- Create: `pruebas/casos/limpieza.js`
- Replace: `capturas/boga-escritorio.png`, `capturas/boga-movil.png`
- Create (fuera del repo): `C:\Users\HP\Desktop\Obsidian\Boga\adjuntos\nuevo-*.png`

- [ ] **Step 1: Escribir `pruebas/casos/limpieza.js`**:
  - `limpieza: sin reglas viejas`: `reglas(x).length === 0` para `.flotante`, `.linea__`, `.lineas`, `.tela--linea`, `.cita__incluye`, `.tienda__fotos` y `.materiales__grilla`.
  - `limpieza: sin #2A0A0B en fondos`: ninguna regla con `background` contiene `#2A0A0B` ni `var(--bordo)`, salvo las de `.aviso`.
  - `limpieza: sin radios ni sombras` (390): ningún elemento visible de `main`, salvo `.portada__pausa`, tiene `border-radius` distinto de `0px` ni `box-shadow` distinto de `none`.
- [ ] **Step 2: Correr** `bash pruebas/correr.sh limpieza`. Esperado: FALLA mientras queden reglas viejas.
- [ ] **Step 3: Borrar las reglas sin uso** hasta que pase. Correr la suite completa: `OK n/n`.
- [ ] **Step 4: Actualizar `README.md`**:
  - Sección "Pruebas": `python -m http.server 8765` y `bash pruebas/correr.sh [grupo]`.
  - La paleta nueva (`--bordo-fondo #1D0000`, `--bordo-acento #7A2226` y `--linea #B5AA98`).
  - Quitar la mención al botón flotante, si la hay.
- [ ] **Step 5: Capturas**, con Chrome sin ventana: `--screenshot=<ruta> --window-size=390,844` y `--window-size=1440,900`. Para capturas por sección, abrir `index.html#<ancla>`.
  - Reemplazar `capturas/boga-movil.png` y `capturas/boga-escritorio.png`.
  - Guardar en `adjuntos/` de la bóveda: `nuevo-movil-<seccion>.png` y `nuevo-escritorio-<seccion>.png` para portada, índice, colección, materiales, en-tienda, tienda, siguenos y contacto.
  - Guardar además, para los cuatro puntos "a validar en maqueta": `local.webp` recortada (390 y 1440), el modal de talla con "Tu calce" abierto (390), el índice de escritorio con la foto visible (1440, con foco en "Básicas") y una fila del índice con la línea `#B5AA98` (390).
- [ ] **Step 6: Commit** `Limpieza del CSS anterior, README y capturas nuevas`.
- [ ] **Step 7: Actualizar la bóveda**: en `00 Índice.md`, marcar `- [x] Rama diseno-editorial y prototipo` y agregar una sección "Validar en maqueta" que enlace las capturas `nuevo-*`. Este archivo está fuera del repo, así que no se commitea.

---

## Fuera de este plan
- Merge a `main` y publicación en GitHub Pages: los decide Alan después de revisar las capturas.
- WhatsApp, direcciones, precios y fotos de prenda (D8): cuando lleguen esos datos.
