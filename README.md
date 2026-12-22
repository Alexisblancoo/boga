<div align="center">

[Español](README.md) | [English](README.en.md)

<img src="img/logo-negro.png" alt="BOGA" width="160">

# BOGA

**Web de catálogo para una tienda de ropa de hombre en Santa Cruz y Cochabamba: el cliente arma su selección y la manda a la tienda en un toque.**

Hecho por **Alexis** ([@Alexisblancoo](https://github.com/Alexisblancoo)) y **Alan** ([@alanxsc](https://github.com/alanxsc))

[![Web: en línea](https://img.shields.io/badge/Web-en_l%C3%ADnea-success.svg)](https://alexisblancoo.github.io/boga/)
[![HTML · CSS · JS](https://img.shields.io/badge/HTML_%C2%B7_CSS_%C2%B7_JS-sin_dependencias-E34F26.svg?logo=html5&logoColor=white)](index.html)
[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-222222.svg?logo=github&logoColor=white)](https://alexisblancoo.github.io/boga/)
[![Reel 9:16](https://img.shields.io/badge/Reel-9%3A16_%C2%B7_20_s-8A2BE2.svg?logo=instagram&logoColor=white)](video/boga-reel.mp4)
[![Hecho con agentes IA](https://img.shields.io/badge/Hecho_con-agentes_IA_en_equipo-2A0A0B.svg)](#agentes-ia-trabajando-en-equipo)
[![Estado: demo para el cliente](https://img.shields.io/badge/Estado-demo_para_el_cliente-orange.svg)](#estado-y-lo-que-falta)

**[Ver la web →](https://alexisblancoo.github.io/boga/)**

</div>

---

### Contenido

- [Aviso](#aviso)
- [¿Qué es esto?](#qué-es-esto)
- [Cómo funciona, explicado para cualquiera](#cómo-funciona-explicado-para-cualquiera)
- [El recorrido de un pedido](#el-recorrido-de-un-pedido)
- [Agentes IA trabajando en equipo](#agentes-ia-trabajando-en-equipo)
- [Qué construimos](#qué-construimos)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Verlo en tu computadora](#verlo-en-tu-computadora)
- [Activar WhatsApp](#activar-whatsapp)
- [Pruebas](#pruebas)
- [Estado y lo que falta](#estado-y-lo-que-falta)

---

## Aviso

> [!NOTE]
> **Esta web es una demo que le presentamos a BOGA ([@boga.men](https://www.instagram.com/boga.men/)).**
>
> - **Fotos y logo:** son de BOGA y se usan solo para esta propuesta.
> - **Sin precios ni stock:** la web no muestra precios inventados. El cliente pregunta precio y disponibilidad por mensaje.
> - **Sin pagos en línea:** nada se cobra en la web. La venta se cierra conversando con la tienda.

---

## ¿Qué es esto?

BOGA vende básicas de **algodón pima** y camisas **100% lino**. Hasta ahora, cada venta empezaba con un DM: "¿precio?", "¿hay en M?", "pasa más fotos". Esta web resuelve eso con **un solo link** para la bio de Instagram.

### Lo que ve el cliente
- **Portada en movimiento** con el video del local y el logo.
- **Colección:** 7 prendas reales de la sesión de fotos de BOGA (21/12/2026); la primera va grande y el resto en grilla.
- **Colección:** las líneas de la tienda. En el celular se desliza con el dedo, como en una app.
- **Tu selección (la bolsa):** elige línea, talla y cantidad. La bolsa se guarda en el celular aunque cierre la página.
- **Perfil de calce:** altura, peso y cómo le gusta que le quede la ropa. Lo pone una sola vez y viaja en cada mensaje, así la tienda no tiene que preguntar la talla seis veces.
- **"Avisar que voy":** elige ciudad, día y horario, y si quiere su selección lista en el probador. Antes de enviar ve un pase con el resumen.
- **Un toque para escribir:** el mensaje sale armado (prendas, tallas, calce) hacia Instagram, y hacia WhatsApp cuando la tienda pase su número.

### Lo que la hace distinta
No es un catálogo con un botón de WhatsApp pegado. **El mensaje que llega a la tienda ya trae todo** lo que normalmente se pregunta en cinco mensajes.

---

## Cómo funciona, explicado para cualquiera

Piensa en la web como una **vitrina con un mozo que toma nota**:

- **La vitrina** son tres archivos (`index.html`, `estilos.css`, `app.js`). No hay servidor, base de datos ni contraseñas: GitHub Pages los entrega tal cual, gratis.
- **La libreta del mozo** es el propio celular del cliente (`localStorage`). Ahí se guarda su selección y su calce. No sale de su teléfono hasta que él decide enviarlo.
- **El mozo** es `app.js`: junta lo que eligió el cliente y lo convierte en un mensaje claro para la tienda.
- **La tienda** recibe el mensaje en Instagram o WhatsApp y cierra la venta como siempre, conversando.

```mermaid
flowchart LR
    Cliente["Cliente<br/>(celular)"]
    subgraph Pages["GitHub Pages (gratis)"]
        Web["index.html · estilos.css · app.js<br/>fotos .webp · video del local"]
    end
    Libreta[("localStorage<br/>selección y calce<br/>(en su propio celular)")]
    Tienda["BOGA<br/>Instagram / WhatsApp"]

    Cliente -->|"abre el link de la bio"| Web
    Web <-->|"guarda y recuerda"| Libreta
    Web -->|"mensaje armado<br/>en un toque"| Tienda
```

### ¿Por qué así?

1. **Efectividad antes que escalabilidad.** Una tienda que recién abre necesita mensajes, no un sistema. Tres archivos se publican en minutos y no tienen nada que se pueda caer.
2. **Cero costo mensual.** Sin hosting pagado, sin base de datos, sin plugins.
3. **El dueño no tiene que aprender nada.** Sigue vendiendo por Instagram o WhatsApp, como ya lo hace.
4. **Liviana en el celular.** Fotos en WebP, animaciones que se pausan solas si el usuario pide menos movimiento, y un botón para pausar todo.

---

## El recorrido de un pedido

```mermaid
flowchart TD
    A(["Link en la bio de @boga.men"]) --> B["Portada<br/>Ver la colección"]
    B --> C["Elige línea, talla y cantidad"]
    C --> D["Tu selección<br/>(se guarda en el celular)"]
    D --> E{"¿Qué quiere hacer?"}
    E -->|"Preguntar"| F["Mensaje armado:<br/>prendas + tallas + calce<br/>+ precio y disponibilidad"]
    E -->|"Probársela"| G["Avisar que voy:<br/>ciudad, día y horario<br/>→ pase con el resumen"]
    G --> F
    F --> H{"¿Hay número de WhatsApp?"}
    H -->|"Sí"| I["Abre WhatsApp<br/>con el mensaje listo"]
    H -->|"Todavía no"| J["Copia el mensaje y abre<br/>el chat de Instagram"]
    J -.->|"si el celular no deja copiar"| K["Muestra el mensaje<br/>para copiarlo a mano"]
```

---

## Agentes IA trabajando en equipo

La web la construimos dirigiendo varios modelos de IA, cada uno en el papel que mejor hace. Los que más escriben son los más baratos.

| Rol | Modelo | Qué hace |
|---|---|---|
| **Orquestador** | Claude Opus | Diagnostica, escribe las órdenes y las pruebas, une el trabajo y publica |
| **Planificador** | Codex (high, solo lectura) | Lee el código y propone qué hacer y en qué orden |
| **Ejecutores** | DeepSeek · MiMo | Escriben el código, cada uno en su propia rama |
| **Validador visual** | Gemini Neon (solo mira) | Revisa capturas en celular y escritorio y rechaza lo que se ve mal |
| **Guiones** | Gemini Helium | Textos de la web y guiones de los videos |
| **Video** | Gemini en Antigravity + Remotion | El reel vertical sincronizado con la música |

```mermaid
flowchart LR
    O["Orquestador<br/>diagnóstico + pruebas"] --> P["Planificador<br/>plan por tareas"]
    P --> E1["Ejecutor 1<br/>rama propia"]
    P --> E2["Ejecutor 2<br/>rama propia"]
    E1 --> V{"Pruebas automáticas<br/>(celular y escritorio)"}
    E2 --> V
    V -->|"pasan"| G["Validador visual"]
    V -->|"fallan"| E1
    G -->|"rechaza"| O
    G -->|"aprueba"| Pub(["Publicado en GitHub Pages"])
```

### Las reglas del equipo
1. **Primero la prueba, después el código.** Cada tarea trae un verificador que abre la web en un celular simulado y falla hasta que el trabajo está bien hecho.
2. **Cada ejecutor en su rama.** Nadie pisa el trabajo de otro; el orquestador une al final.
3. **El validador solo mira.** No edita: si algo se ve mal, lo devuelve con el detalle.
4. **Nada inventado.** Ni precios, ni direcciones, ni horarios, ni tallas que la tienda no haya confirmado.

---

## Qué construimos

| Fecha | Qué |
|---|---|
| **18/12/2026** | Primera versión de la web y del reel. Publicada en GitHub Pages con vista previa al compartir el link. |
| **18/12/2026** | Debate Codex + Gemini: textos más directos, se quitaron frases infladas y fotos que no mostraban lo que decían. Nuevo **perfil de calce** y pase de visita. |
| **19/12/2026** | Fuera la palabra "cita": ahora la tienda habla como tienda ("Avisar que voy", "Pásate por la tienda"). Celular más liviano: colección deslizable, botones finos. |
| **19/12/2026** | Animación de la mano (entrada + paralaje), botón flotante "Ver mi selección (n)", pulido del celular y validación visual. |
| **21/12/2026** | **Rediseño editorial (Alan):** sistema de tokens y tipografía, portada en columna con el video, índice editorial, colección en paneles partidos con ficha y muestrario de lino, barra transparente que se vuelve crema al bajar, y 107 pruebas automáticas. |
| **21/12/2026** | Arreglo del paralaje de la mano al bajar la página; copiar a mano honesto y "Tu calce" cerrado por defecto. |
| **21/12/2026** | Botón "Escribir por Instagram" en la portada, **barra fija con la selección** en celular, **tres botones de intención** en el cierre, video de portada sin el logo pegado e imagen para compartir corregida. |

---

## Estructura del repositorio

```text
boga/
├── index.html        la página (secciones, bolsa, ventanas)
├── estilos.css       diseño y animaciones
├── app.js            selección, calce, mensaje y animaciones
├── img/              fotos .webp, logo, video del local, imagen para compartir
├── video/            reel vertical 1080×1920, hoja de cuadros e informe
├── capturas/         vistas en celular y escritorio
├── pruebas/          116 pruebas en el navegador (arnes.js + casos/)
└── docs/             plan del rediseño editorial
```

---

## Verlo en tu computadora

No necesita instalar nada. Abre `index.html` con doble clic, o sírvelo para probarlo igual que en internet:

```bash
npx serve .
# o
python -m http.server 8000
```

---

## Activar WhatsApp

En la primera línea de `app.js`:

```js
const TIENDA = { whatsapp: '7XXXXXXX', instagram: 'boga.men' };
```

8 dígitos, sin el 591. Con eso, todos los botones pasan de Instagram a WhatsApp.

---

## Pruebas

Las pruebas viven en `pruebas/` (no se enlazan desde `index.html`) y corren en Chrome sin ventana:

```bash
python -m http.server 8765
bash pruebas/correr.sh        # suite completa
bash pruebas/correr.sh flujo  # un solo grupo
```

También puedes abrir `http://localhost:8765/pruebas/` en el navegador y ver el resultado de cada grupo.

---

## Estado y lo que falta

**En línea:** https://alexisblancoo.github.io/boga/

Para pasar de demo a la web oficial, falta que BOGA nos confirme:

- [ ] Número de WhatsApp
- [ ] Dirección y horarios de cada local (con su ubicación en Google Maps)
- [ ] Tallas y colores reales de cada prenda
- [ ] Fotos de las camisas de lino y un primer plano de la tela
- [ ] Visto bueno para usar sus fotos

Paleta: crema `#EFE8DC` · negro `#0F0D0B` · tinta `#3A332C` · papel `#CEC3AF` · línea `#B5AA98` · khaki texto `#6B5843` · khaki `#A59178` · atenuado `#7A6A58` · bordó fondo `#1D0000` · bordó acento `#7A2226` · bordó aviso/impresos `#2A0A0B`.
