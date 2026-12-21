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
