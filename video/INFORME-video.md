# Informe — Reel vertical de BOGA (`BogaReel`)

## 1. Resumen y entregables

Se creó la composición vertical **`BogaReel`** en Remotion dentro de `src/boga/`, registrada en `src/Root.tsx` y con el script `"boga"` en `package.json`, sin modificar ningún archivo de `src/promo/`, `src/pitch/`, `savage-reel*.mp4` ni `promo-*.mp4`.

### Especificaciones verificadas (`ffprobe`)
- **Video final**: `salida/boga/boga-reel.mp4`
- **Resolución y cadencia**: `1080 × 1920` (9:16 vertical), `30 fps`
- **Duración**: `20,65 s` (`619` cuadros, sincronizada al audio original de `20,63 s`; dentro del rango `18–22 s`)
- **Códecs**: H.264 (`2,61 Mbps`, CRF 19, `+faststart`) + AAC (`125 kbps`, audio original de `comienzo-original.mp4`)
- **Peso**: **`7,09 MB`** (`7 088 028 bytes`, muy por debajo del límite de `20 MB`)
- **Tipografías instaladas**: `@fontsource/cormorant-garamond` (pesos `400`, `500`, `600` e itálicas reales) y `@fontsource/jost` (pesos `400`, `500`, `600`)
- **Paleta aplicada**: negro `#0F0D0B`, bordó `#2A0A0B`, crema `#EFE8DC`, papel `#CEC3AF`, khaki `#A59178`
- **Zona segura de Instagram**: todo texto y elemento clave vive dentro de `top: 240 px` (`12,5%`), `bottom: 394 px` (`20,5%`) y márgenes laterales de `68 px` (`6,3%`)
- **Tamaño mínimo de texto**: **`56 px`** en cada etiqueta/leyenda (`56 px` en Jost mayúsculas, `60–112 px` en Cormorant Garamond)

### Archivos creados / actualizados
- `detectar-beats-boga.cjs` — análisis de energía/onsets multibanda con `ffmpeg.exe` → genera `public/boga/beats.json` y extrae `public/boga/audio.wav`.
- `extraer-boga.cjs` — extrae 105 cuadros JPG deterministas de 3 tramos limpios (sin logo original superpuesto ni cortes internos) de `public/boga/comienzo-original.mp4` hacia `public/boga/cuadros/clip-{1,2,3}/`.
- `public/boga/beats.json` — 39 beats/onsets detectados (15 golpes fuertes).
- `src/boga/tema.ts` — paleta BOGA, fuentes, `ZONA_SEGURA` y curvas cubic-bezier custom (`EASE_OUT`, `EASE_IN_OUT`, `EASE_DRAWER`).
- `src/boga/agenda.ts` — agenda de 9 bloques y tabla de cortes sincronizados con `public/boga/beats.json`.
- `src/boga/escenas.tsx` — escenas editoriales `(a)` a `(g)`.
- `src/boga/BogaReel.tsx` — composición raíz con carga exacta de pesos/itálicas, viñeta cálida y pista original con fade-out de `0,6 s`.
- `src/Root.tsx` y `package.json` — registro de `"BogaReel"` y script `"boga"` (`--concurrency=1`).
- `salida/boga/cuadros/01.jpg` … `08.jpg` y `salida/boga/hoja-boga.jpg` — 8 cuadros representativos y hoja de contactos `4×2`.

---

## 2. Detección de beats (`public/boga/beats.json`) y lista de cortes

### Método con `ffmpeg.exe`
Se procesó el audio original de `public/boga/comienzo-original.mp4` en tres bandas mediante filtros de `ffmpeg.exe`:
- Banda completa (`0–11 kHz`)
- Sub-graves (`lowpass=f=140`) para impactos de bombo/sub
- Agudos (`highpass=f=2000`) para transientes

Con ventanas RMS de `20 ms` (paso `10 ms`), flujo positivo de energía log-comprimida (`0.45·full + 0.35·sub + 0.20·hi`), umbral adaptativo local (`1,8×`) y supresión de no-máximos (`0,32 s`), se obtuvieron **39 beats** (`15` marcados como `fuerte: true`, `score >= 0.45`), coincidiendo con los cortes rítmicos del reel original de la marca.

### Tabla de escenas, cortes y entradas en beat (30 fps)

| Acto | Escena (`kind`) | Rango (cuadros) | Inicio en beat (`beats.json`) | Tiempo render | Error cuantización | Entradas internas en beat |
| --- | --- | --- | --- | --- | --- | --- |
| **(a)** | `intro` | `0 → 78` | `0,000 s` (inicio) | `0,000 s` | `0,0 ms` | `b[0]=0,150 s` (`f=5`, línea editorial) · `b[1]=0,808 s` (`f=24`, logo crema desenfoque→foco) · `b[2]=1,407 s` (`f=42`, *"EL COMIENZO"*) |
| **(b)** | `manifiesto` | `78 → 183` | `b[4] = 2,614 s` | `2,600 s` | `-14,0 ms` | `b[4]=2,614 s` (*"No"* + `clip-1`) · `b[5]=3,103 s` (*"necesitas"*) · `b[6]=3,502 s` (*"complicarte"* + corte a `clip-2`) · `b[8]=4,350 s`★ (*"para"* + corte a `clip-3` + línea) · `b[9]=4,989 s` (*"vestir"*) · `b[10]=5,577 s` (*"bien."*) |
| **(c1)** | `material-pima` | `183 → 235` | `b[11] = 6,086 s` ★ | `6,100 s` | `+14,0 ms` | `b[11]=6,086 s` (`polo.webp` + ficha `01` + guía al tejido) · `b[12]=6,465 s` (*"Algodón pima"*) |
| **(c2)** | `material-lino` | `235 → 279` | `b[15] = 7,842 s` ★ | `7,833 s` | `-8,7 ms` | `b[15]=7,842 s` (`caminando.webp` + ficha `02` alternada) · `b[16]=8,221 s` (*"Lino 100%"*) |
| **(d)** | `detalle` | `279 → 339` | `b[18] = 9,289 s` | `9,300 s` | `+11,0 ms` | `b[18]=9,289 s` (`detalle.webp` + *"La calidad se ve"*) · `b[19]=9,967 s` (*"en los pequeños"*) · `b[20]=10,356 s` (*"detalles."* + regla) |
| **(e)** | `web` | `339 → 444` | `b[22] = 11,304 s` ★ | `11,300 s` | `-4,0 ms` | `b[22]=11,304 s` (celular 3D flotante + cabecera logo) · scroll vertical continuo de `boga-movil.png` (`0 → 3650 px`) acompañado por `b[23]..b[26]` |
| **(f1)** | `tienda` | `444 → 489` | `b[27] = 14,786 s` ★ | `14,800 s` | `+14,0 ms` | `b[27]=14,786 s` (clímax: *"SANTA CRUZ · COCHABAMBA"* + placa `local.webp`) · `b[29]=15,644 s`★ (placa `inauguracion.webp` en díptico) |
| **(f2)** | `la-cita` | `489 → 535` | `b[31] = 16,303 s` ★ | `16,300 s` | `-3,0 ms` | `b[31]=16,303 s` (`la-cita.webp` sobre bordó + *"LA CITA"*) · `b[32]=17,171 s`★ (golpe máximo: *"Elegancia impecable y un legado que quedará en el tiempo."*) |
| **(g)** | `cierre` | `535 → 619` | `b[33] = 17,820 s` ★ | `17,833 s` | `+13,3 ms` | `b[33]=17,820 s` (logo crema) · `b[34]=18,259 s` (*"SANTA CRUZ · COCHABAMBA"*) · `b[35]=18,817 s`★ (*"@boga.men"*) · `b[36]=19,146 s`★ (CTA *"AGENDA TU CITA"*) |

*(Todos los cortes caen dentro de ±0,5 cuadro = ±16,7 ms respecto al onset real en `beats.json`.)*

---

## 3. Revisión visual propia y correcciones aplicadas (v1 → v2)

Tras el primer render se extrajeron los 8 cuadros (`01.jpg`–`08.jpg`), la hoja de contactos y 3 cuadros intermedios adicionales (`intro` en desenfoque, primera mitad de `manifiesto` y `la-cita`). La inspección directa detectó 4 mejoras concretas que se corrigieron y volvieron a renderizar:

1. **Cifras minúsculas en `"Lino 100%"` (`04.jpg`)**: Cormorant Garamond usa cifras de texto (*old-style*) por defecto, haciendo que `100%` se viera pequeño (`1oo%`). Se aplicó `fontVariantNumeric: 'lining-nums tabular-nums'` para renderizar `100%` en altura de caja alta alineada.
2. **Posición del texto cinético sobre el rostro (`02.jpg`)**: En v1, `"No necesitas complicarte"` cruzaba la altura de los ojos del modelo. Se reubicó el bloque al tercio inferior de la zona segura (`justify="flex-end"`, `marginBottom: 46 px`) con degradado más profundo abajo: el rostro queda libre arriba y el texto gana contraste > 12:1 sobre el polo oscuro y la mesa.
3. **Isla dinámica sobre el texto en scroll (`06.jpg`)**: La píldora negra superior del celular tapaba las líneas de `boga-movil.png` mientras subían. Se retiró la píldora manteniendo únicamente el marco metálico limpio (como en `src/promo/Caso.tsx`), dejando todo el scroll legible sin cortes.
4. **Anclaje de la ficha `"01 Algodón pima"` (`03.jpg`) y aire del díptico (`07.jpg`)**: El punto guía de `01` caía cerca de la mano/taza (`x=330`); se movió a `x=555, y=1060` directamente sobre la tela del polo. En `tienda` se añadieron `16 px` de respiro entre la línea bajo `"SANTA CRUZ · COCHABAMBA"` y la primera placa (`top: 384 px`).

---

## 4. Skills aplicadas y cómo se implementaron

- **`emil-design-eng`**:
  - Nunca se anima desde `scale(0)`: todas las entradas de logos, palabras, fichas, placas y celular arrancan en `scale(0.94–0.97)` + `opacity: 0`.
  - Se usaron curvas `cubic-bezier` personalizadas fuertes (`EASE_OUT = (0.23, 1, 0.32, 1)`, `EASE_IN_OUT = (0.77, 0, 0.175, 1)`, `EASE_DRAWER = (0.32, 0.72, 0, 1)`) en lugar de easings débiles o `ease-in`.
  - Desenfoque controlado (`blur <= 16 px`, siempre `< 20 px`) para el enfoque del logo inicial y para suavizar llegadas tipográficas/escénicas sin bordes duros.
  - Cohesión de personalidad: sin rebotes caricaturescos ni destellos blancos estridentes; ritmo pausado y arquitectónico acorde a moda masculina de lujo.
- **`review-animations` (`STANDARDS.md`)**:
  - Entradas de texto/etiquetas en `8–9` cuadros (`267–300 ms`, dentro del límite sub-300 ms); revelados editoriales de marca (logo inicial y celular) en `12–18` cuadros (`400–600 ms`, excepción documentada para piezas de marketing).
  - Propiedades estrictamente amigables con GPU (`transform`, `opacity`, `clip-path`, `filter: blur`); cero animaciones de `width`, `height`, `top`, `left` o `margin`.
  - Cortes asimétricos y limpios al beat, evitando superposiciones confusas.
- **`animation-vocabulary`**:
  - Coreografía estructurada en términos precisos: *Blur* (enfoque inicial del logo), *Scale in* + *Fade in* (`0.94–0.97 → 1`), *Reveal* con *Clip-path* (`inset(...)` en líneas editoriales y guías), *Stagger* / *Orchestration* palabra por palabra en beat, *3D tilt* + *Perspective* + *Float* en el celular flotante y *Scroll-driven animation* vertical continua sobre `boga-movil.png`.
- **`better-typography`**:
  - Carga explícita de cada peso e itálica real usada en `@fontsource/cormorant-garamond` y `@fontsource/jost` (sin falsas negritas ni itálicas sintetizadas).
  - Contraste tipográfico deliberado (serif editorial con itálica real para acentos + sans geométrica espaciada en `em` para etiquetas).
  - `line-height` siempre sin unidad (`1.05–1.24`), `letter-spacing` en `em`, texto almacenado en caja natural con `textTransform: 'uppercase'`, `textWrap: 'balance'` en cita larga, `whiteSpace: 'nowrap'` en etiquetas/CTA, `fontVariantNumeric: 'lining-nums tabular-nums'` en cifras (`01`, `02`, `100%`), y `-webkit-font-smoothing: antialiased` aplicado una sola vez en el contenedor raíz (`BogaReel.tsx`).
- **`improve-animations`**:
  - Se aplicó su criterio de auditoría por impacto tras renderizar v1 (verificación cuadro por cuadro y corrección de legibilidad, tipografía numérica, encuadre sobre rostro y obstrucciones en UI móvil) antes de producir el render final.


---

## 5. v2 — Mejoras implementadas, nueva tabla de cortes y revisión visual

### Especificaciones finales verificadas (`ffprobe`)
- **Video final**: `salida/boga/boga-reel.mp4` (respaldo v1 preservado intacto en `salida/boga/boga-reel-v1.mp4`)
- **Resolución y cadencia**: `1080 × 1920` (9:16 vertical), `30 fps`, `619` cuadros
- **Duración**: `20,65 s` (dentro del rango `20–24 s`, sincronizada 100 % con `public/boga/audio.wav` y `public/boga/beats.json`, fade final de audio de `0,6 s` = `18` cuadros)
- **Códecs**: H.264 (`6,26 Mbps`, CRF 21, `+faststart`) + AAC (`125 kbps`)
- **Peso**: **`15,72 MiB`** (`16,48 MB` / `16 482 563 bytes`, por debajo del límite de `20 MB`)
- **Entregables visuales**: `salida/boga/cuadros-v2/01.jpg` … `10.jpg` y hoja `5×2` en `salida/boga/hoja-boga-v2.jpg`

### Cambios realizados respecto a v1
1. **Gancho con movimiento desde `0,0 s` (`IntroBoga`)**: Se eliminó la apertura sobre negro quieto. Desde el cuadro `0` abre el clip del modelo caminando en cámara lenta (`0,47×`, `clip-1`) con empuje de cámara continuo (`scale 1.04 → 1.135`, paneo horizontal `8 → -14 px`). En el primer beat (`b[0] = 0,150 s` ★) aparece encima el logo BOGA crema (`blur 14 px → 0`, `scale 0.94 → 1.00`, dejando el rostro completamente libre arriba) y en `b[1] = 0,808 s` ★ entran la regla editorial y `"EL COMIENZO"`.
2. **Escena de la web = flujo de compra real (`WebMovilBoga`, `5,50 s`)**: Se reemplazó `boga-movil.png` por la grabación real `web-boga.mp4` (`780×1688`, remasterizada sin B-frames y all-intra en `public/boga/grabacion/web-boga-cfr.mp4` para búsqueda exacta en `<OffthreadVideo>` sin alterar el archivo original). Recortada en 6 tramos continuos con `startFrom`/`endAt`/`playbackRate` (acelerando a `2×` el scroll de llegada a Colección en solo `0,80 s` y saltando pausas muertas sobre cuadros idénticos), mostrando: tocar *"Camisas 100% lino"* → elegir talla **M** → *"Añadir a mi selección"* → toast y contador de bolsa **2** → panel *"Tu selección"* → tocar *"Enviar por Instagram"*.
   - **Celular grande**: `684 px` de ancho (`63,3 %` del cuadro `1080 px`, superando `≥ 62 %` y `≥ 670 px`), bisel metálico con radios concéntricos (`54 px` / `39 px`), sombra suave en capas e inclinación 3D (`rotateY -7.5°`, `rotateX 3.0°`) que se endereza progresivamente hacia el frente.
   - **Cursor táctil crema (`CursorToque`)**: círculo crema semitransparente con anillo exterior y onda expansiva (*Ripple*) montado dentro del plano 3D de la pantalla, sincronizado al cuadro y coordenada exacta de los 5 toques reales.
   - **Rótulos cortos en beat (`≥ 56 px`)**: `"01 — Elige tu línea"` (`b[18]`), `"02 — Tu talla"` (`b[21]`), `"03 — Arma tu selección"` (`b[22]`★) y `"04 — Te respondemos"` (`b[24]`) en `56 px` Jost tabular + `66 px` Cormorant Garamond.
3. **Escena de la tienda más llena (`TiendaFotoBoga`, `tienda-local` + `tienda-inaug`)**: Se reemplazó el díptico pequeño por dos placas editoriales sucesivas de **`944 px` de ancho (`87,4 %` del cuadro, `≥ 80 %`)** y `1012 px` de alto, con paneo/empuje lento Ken Burns en direcciones opuestas y corte limpio en beat `b[30] = 15,964 s` manteniendo fijo el encabezado `"SANTA CRUZ · COCHABAMBA"` para consistencia espacial.
4. **Nada quieto + grano de película sutil (`GranoPelicula`)**: Toda foto fija (`polo.webp`, `caminando.webp`, `detalle.webp`, `local.webp`, `inauguracion.webp`) tiene empuje/paneo Ken Burns continuo (`scale 1.00 → 1.065+`), el manifiesto usa dos planos lentos distintos (`clip-intro-mesa` y `clip-2`), y toda la pieza lleva una textura de grano de película 35mm (`public/boga/grano.png`, `256×256` repetible desplazada por cuadro vía GPU `translate3d`) con opacidad **`0,042`** (`≤ 0,06`).
5. **Cierre más vendedor (`CierreBoga`)**: Entra en el golpe máximo de la pista (`b[32] = 17,171 s` ★) con logo BOGA crema (aliento continuo), `"SANTA CRUZ · COCHABAMBA"`, `"@boga.men"`, botón `"AGENDA TU CITA"` con pulso suave + halo fino expansivo al final (`f = 64..98` local) y `"Link en la bio"` pequeño debajo (`40 px` Jost en khaki `#A59178`).
6. **Skills aplicadas en v2**: `emil-design-eng` y `review-animations` (`STANDARDS.md`) en curvas custom (`EASE_OUT`, `EASE_IN_OUT`, `EASE_DRAWER`), salidas asimétricas más ágiles que las entradas en rótulos web (`233 ms` entrada / `167 ms` salida), `scale(>= 0.90)` (nunca `scale(0)`), propiedades GPU-only y respuesta táctil `scale(0.84)` en el cursor; `make-interfaces-feel-better` en radios concéntricos exactos del celular (`54 = 39 + 15`), contornos `1px` blanco translúcido (`rgba(255,255,255,0.12–0.14)`) en placas sobre fondo oscuro y stagger de `100 ms`; `better-typography` en cifras alineadas tabulares (`lining-nums tabular-nums`), `line-height` sin unidad y `letter-spacing` en `em`; `animation-vocabulary` en la coreografía precisa (*Ripple*, *3D tilt*, *Float*, *Pulse*, *Reveal*, *Stagger*).

### Nueva tabla de cortes y beats (v2, 30 fps)

| Acto | Escena (`kind`) | Rango (cuadros) | Inicio en beat (`beats.json`) | Tiempo render | Duración | Error cuantización | Eventos internos en beat |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **(a)** | `intro` | `0 → 57` | `0,000 s` (inicio) | `0,000 s` | `1,90 s` | `0,0 ms` | Modelo caminando desde `f=0` + empuje · `b[0]=0,150 s`★ (logo crema) · `b[1]=0,808 s`★ (línea + *"EL COMIENZO"*) |
| **(b)** | `manifiesto` | `57 → 150` | `b[3] = 1,896 s` | `1,900 s` | `3,10 s` | `+4,0 ms` | `b[3]` (*"No"*, `clip-intro-mesa`) · `b[4]` (*"necesitas"*) · `b[5]` (*"complicarte"*) · `b[6]` (*"para"* + corte `clip-2` + línea) · `b[7]` (*"vestir"*) · `b[8]=4,350 s`★ (*"bien."*) |
| **(c1)** | `material-pima` | `150 → 183` | `b[9] = 4,989 s` | `5,000 s` | `1,10 s` | `+11,0 ms` | `polo.webp` Ken Burns `1.00→1.065` + ficha `01` en `b[9]` + *"Algodón pima"* (`+3 f`) |
| **(c2)** | `material-lino` | `183 → 218` | `b[11] = 6,086 s` ★ | `6,100 s` | `1,17 s` | `+14,0 ms` | `caminando.webp` Ken Burns `1.00→1.065` + ficha `02` en `b[11]`★ + *"Lino 100%"* (`+3 f`) |
| **(d)** | `detalle` | `218 → 279` | `b[14] = 7,283 s` ★ | `7,267 s` | `2,03 s` | `-16,3 ms` | `detalle.webp` Ken Burns `1.00→1.068` · `b[14]`★ (*"La calidad se ve"*) · `b[15]`★ (*"en los pequeños"*) · `b[16]` (*"detalles."* + regla) |
| **(e)** | `web` | `279 → 444` | `b[18] = 9,289 s` | `9,300 s` | `5,50 s` | `+11,0 ms` | `b[18]` (*"01 — Elige tu línea"* + scroll `2×`) · `b[20]` (toque *"Camisas 100% lino"*) · `b[21]` (*"02 — Tu talla"* + toque **M**) · `b[22]`★ (*"03 — Arma tu selección"* + toque *"Añadir"* + bolsa **2**) · `b[23]` (toque bolsa **2**) · `b[24]` (*"04 — Te respondemos"* + panel *"Tu selección"*) · `b[26]` (toque *"Enviar por Instagram"*) |
| **(f1)** | `tienda-local` | `444 → 479` | `b[27] = 14,786 s` ★ | `14,800 s` | `1,17 s` | `+14,0 ms` | Clímax: *"SANTA CRUZ · COCHABAMBA"* + `local.webp` al `87,4 %` de ancho con Ken Burns (`1.00→1.068`, paneo izq.) |
| **(f2)** | `tienda-inaug` | `479 → 515` | `b[30] = 15,964 s` | `15,967 s` | `1,20 s` | `+2,7 ms` | Corte en beat `b[30]` → `inauguracion.webp` al `87,4 %` de ancho con Ken Burns (`1.04→1.11`, paneo der. enfocado en copas BOGA) |
| **(g)** | `cierre` | `515 → 619` | `b[32] = 17,171 s` ★ | `17,167 s` | `3,47 s` | `-4,3 ms` | `b[32]`★ (logo crema) · `b[33]`★ (*"SANTA CRUZ · COCHABAMBA"*) · `b[34]` (*"@boga.men"*) · `b[35]`★ (*"AGENDA TU CITA"*) · `b[36]`★ (*"Link en la bio"*) · pulso suave en CTA sobre `b[37]` + fade audio `0,6 s` |

*(Todos los cortes caen dentro de `±0,5 cuadro` = `±16,3 ms` respecto a `beats.json`, cumpliendo `±1 cuadro`.)*

### Revisión visual de los 10 cuadros (`cuadros-v2/` y `hoja-boga-v2.jpg`) y correcciones aplicadas
Tras el primer render completo de v2 se inspeccionaron los 10 cuadros (`01.jpg`–`10.jpg`), la hoja `5×2` (`hoja-boga-v2.jpg`) y 4 cuadros intermedios de diagnóstico (gancho en `0,30 s`, toque en *"Camisas 100% lino"*, toque en *"Añadir a mi selección"* y toque en contador de bolsa **2**). La revisión detectó 3 puntos de pulido que se corrigieron y volvieron a renderizar:
1. **Respiro entre el rótulo `"04 — Te respondemos"` y el borde superior del celular (`07.jpg`)**: En el primer pase, el ascenso vertical de `-24 px` del celular al abrir *"Tu selección"* dejaba el descendente de la letra `p` a solo ~2 px del chasis. Se subió el rótulo a `top: 236 px` y se redujo el desplazamiento vertical del celular a `-8 px`, logrando un respiro limpio de ~28 px sin comprometer la visibilidad del botón *"ENVIAR POR INSTAGRAM"*.
2. **Encuadre Ken Burns de `inauguracion.webp` (`09.jpg`)**: Para dar mayor protagonismo a las copas con etiquetas **BOGA** y reducir el peso visual de las espaldas en la franja superior, se ajustó el punto focal a `objectPosition: '48% 82%'` y `transformOrigin: '48% 82%'` con empuje `1.04 → 1.11`.
3. **Peso de archivo bajo 20 MB con grano sutil**: En el primer render a CRF 19 el grano móvil elevó el peso a `38,4 MB`. Se refinó la opacidad del grano a `0,042` (`≤ 0,06`) y se renderizó a CRF 21 con `+faststart`, obteniendo **`15,72 MiB` (`16,48 MB` ≤ 20 MB)** sin pérdidas por recodificación.
4. **Verificación final**: Todos los textos respetan la zona segura de Instagram, ningún texto pisa rostros, el celular ocupa `63,3 %` del ancho, las placas de tienda ocupan `87,4 %`, los 5 toques del cursor coinciden exactamente con cada botón real, y no aparece la palabra "Minerva" ni datos inventados.
