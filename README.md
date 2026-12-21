# BOGA — web y reel

Web de **BOGA** (ropa de hombre · Santa Cruz y Cochabamba · [@boga.men](https://www.instagram.com/boga.men/)).

- `index.html`, `estilos.css`, `app.js`: web estática, sin dependencias. Ábrela con doble clic o sírvela con cualquier hosting estático (GitHub Pages, Cloudflare Pages).
- **Tu selección**: el cliente elige línea, talla, color y cantidad, y la selección se envía armada por WhatsApp. Sin número todavía, se copia y se abre el chat de Instagram.
- **La cita**: elige ciudad, día y franja, y se arma el mensaje.
- `video/boga-reel.mp4`: reel vertical de 20 s (1080×1920) para Instagram.
- `capturas/`: vistas en celular y escritorio.

## Para activar WhatsApp
En `app.js`, primera línea: `whatsapp: '7XXXXXXX'` (8 dígitos, sin 591).

## Pruebas

Las pruebas viven en `pruebas/` (no se enlazan desde `index.html`) y corren en Chrome sin ventana:

```bash
python -m http.server 8765
bash pruebas/correr.sh        # suite completa
bash pruebas/correr.sh flujo  # un solo grupo
```

## Pendiente (datos de la tienda)
Número de WhatsApp, direcciones y horarios con Google Maps, tallas y colores reales, fotos de prenda y de tela, y el visto bueno para usar las fotos.

Paleta: crema `#EFE8DC` · negro `#0F0D0B` · tinta `#3A332C` · papel `#CEC3AF` · línea `#B5AA98` (`--linea`) · khaki texto `#6B5843` · khaki `#A59178` · atenuado `#7A6A58` · bordó fondo `#1D0000` (`--bordo-fondo`) · bordó acento `#7A2226` (`--bordo-acento`) · bordó aviso/impresos `#2A0A0B` (`--bordo`).
