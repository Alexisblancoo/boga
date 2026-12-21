// Tarea 2: tokens, base tipográfica y componentes compartidos.

prueba('base', 'base: tokens', { ancho: 390 }, ({ doc, win }) => {
  const computed = win.getComputedStyle(doc.documentElement);
  const esperados = {
    '--bordo-acento': '#7A2226',
    '--bordo-fondo': '#1D0000',
    '--linea': '#B5AA98',
    '--atenuado': '#7A6A58',
    '--crema': '#EFE8DC',
    '--negro': '#0F0D0B'
  };
  for (const k of Object.keys(esperados)) {
    igual(computed.getPropertyValue(k).trim().toUpperCase(), esperados[k], k);
  }
});

prueba('base', 'base: cuerpo 16 en celular', { ancho: 390 }, ({ css }) => {
  cerca(parseFloat(css('body', 'font-size')), 16, 0.05, 'font-size de body en 390');
});

prueba('base', 'base: cuerpo 17 en escritorio', { ancho: 1440 }, ({ css }) => {
  cerca(parseFloat(css('body', 'font-size')), 17, 0.05, 'font-size de body en 1440');
});

prueba('base', 'base: fuentes sin Cormorant 500', { ancho: 390 }, ({ $$ }) => {
  const href = $$('link[href*="fonts.googleapis"]').map(l => l.href).find(h => h.includes('css2')) || '';
  afirmar(href.includes('Cormorant+Garamond:ital,wght@0,400;1,400'), 'href de fuentes: ' + href);
  afirmar(!href.includes('0,500'), 'aún carga Cormorant 500: ' + href);
});

prueba('base', 'base: foco bordó sobre crema', { ancho: 390 }, ({ reglas }) => {
  afirmar(
    reglas(':focus-visible').some(r => r.includes('--bordo-acento')),
    'ninguna regla :focus-visible usa --bordo-acento'
  );
});

prueba('base', 'base: enlace con flecha táctil', { ancho: 390 }, ({ doc, css, caja }) => {
  const main = doc.querySelector('main');
  main.insertAdjacentHTML('beforeend', '<a class="enlace-flecha" href="#">Prueba<svg class="flecha" aria-hidden="true"></svg></a>');
  const a = main.querySelector('.enlace-flecha');
  afirmar(caja(a).height >= 44, 'alto táctil del enlace: ' + caja(a).height);
  igual(css(a, 'text-transform'), 'uppercase', 'text-transform del enlace');
});

prueba('base', 'base: cabecera con línea', { ancho: 390 }, ({ doc, css }) => {
  const main = doc.querySelector('main');
  main.insertAdjacentHTML('beforeend', '<header class="cabecera"><h2 class="titulo-seccion">X</h2></header>');
  const h = main.querySelector('.cabecera');
  igual(css(h, 'background-color', '::after'), 'rgb(181, 170, 152)', 'línea de la cabecera');
  igual(css(h, 'height', '::after'), '1px', 'alto de la línea de la cabecera');
  igual(css(h.querySelector('h2'), 'font-weight'), '300', 'font-weight del título de sección');
});

prueba('base', 'base: botón sin radio', { ancho: 390 }, ({ css }) => {
  igual(css('.boton', 'border-radius'), '0px', 'border-radius de .boton');
});
