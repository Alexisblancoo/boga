// Tarea 4: portada.

prueba('portada', 'portada: video intacto', { ancho: 390 }, ({ $ }) => {
  const v = $('.portada__video');
  afirmar(v.hasAttribute('autoplay'), 'falta autoplay');
  afirmar(v.hasAttribute('muted'), 'falta muted');
  afirmar(v.hasAttribute('loop'), 'falta loop');
  afirmar(v.hasAttribute('playsinline'), 'falta playsinline');
  afirmar(v.getAttribute('src').endsWith('img/comienzo.mp4'), 'src: ' + v.getAttribute('src'));
  afirmar(v.getAttribute('poster').endsWith('img/caminando.webp'), 'poster: ' + v.getAttribute('poster'));
});

prueba('portada', 'portada: celular', { ancho: 390 }, ({ $, css, caja }) => {
  igual(css('#portada-titulo', 'font-size'), '42px', 'font-size del H1 en 390');
  afirmar(caja('.portada__pausa').top - caja('.portada').top >= 56, 'la pausa debe bajar de la barra');
  const c = $('.portada__acciones [data-cita]');
  afirmar(c.classList.contains('enlace-flecha'), 'el enlace secundario debe tener clase enlace-flecha');
  afirmar(c.querySelector('svg.flecha') !== null, 'el enlace secundario debe contener svg.flecha');
  igual(css('.portada', 'background-color'), 'rgb(15, 13, 11)', 'fondo de la portada');
});

prueba('portada', 'portada: escritorio', { ancho: 1440 }, ({ css, caja, $$ }) => {
  igual(css('#portada-titulo', 'font-size'), '84px', 'font-size del H1 en 1440');
  // El 44% se mide sobre el ancho real de la portada: Chrome headless en Windows
  // reserva 15px de scrollbar clásica y el viewport útil no es exactamente 1440.
  cerca(caja('.portada__video').width, caja('.portada').width * 0.44, 2, 'ancho del video en escritorio');
  igual(css('.portada__video', 'border-left-width'), '1px', 'línea vertical del video');
  igual(css('.portada__velo', 'display'), 'none', 'el velo se oculta en escritorio');
  const pie = $$('.portada *').find(el =>
    el.textContent.trim() === 'Algodón pima · Lino 100%' &&
    css(el, 'display') !== 'none' &&
    css(el, 'visibility') !== 'hidden' &&
    caja(el).height > 0 && caja(el).width > 0
  );
  afirmar(pie, 'no existe un pie visible con el texto "Algodón pima · Lino 100%"');
});

// Botón directo para escribir desde la portada (pedido de Alexis, propuesto por Codex).
prueba('portada', 'portada: botón para escribir', { ancho: 390 }, ({ $, $$, caja, win }) => {
  const b = $('#inicio .portada__acciones [data-wa][data-canal]');
  afirmar(b, 'falta el botón de escribir en la portada (#inicio .portada__acciones) (con data-wa y data-canal)');
  igual(b.textContent.trim(), 'Escribir por Instagram', 'texto del botón (sin número de WhatsApp)');
  afirmar(b.classList.contains('enlace-flecha'), 'debe ser secundario (enlace-flecha), no competir con "Ver la colección"');
  afirmar(caja(b).height >= 44, 'área táctil de al menos 44 px, real ' + caja(b).height);
  afirmar(caja(b).right <= win.innerWidth, 'el botón se sale de la pantalla');
  afirmar(!/cita/i.test(b.textContent + (b.dataset.wa || '')), 'sin la palabra "cita"');
  let abierto = ''; win.open = u => { abierto = String(u); return null; };
  b.click();
  afirmar(!/más información/i.test(b.dataset.wa), 'el mensaje debe ser concreto');
  b.ownerDocument.execCommand = () => true;
  $('[data-copiar]').click();
  afirmar(abierto.includes('ig.me/m/boga.men'), 'al tocarlo debe abrir el chat de Instagram, abrió: ' + abierto);
});

prueba('portada', 'portada: botón para escribir en escritorio', { ancho: 1440 }, ({ $, caja }) => {
  const b = $('#inicio .portada__acciones [data-wa][data-canal]');
  afirmar(b, 'falta el botón de escribir');
  const ver = caja('#inicio .portada__acciones .boton');
  afirmar(caja(b).bottom <= ver.bottom + 80 && caja(b).left <= ver.left + 2, 'el botón debe quedar junto a "Ver la colección" (misma fila o justo debajo, alineado)');
});
