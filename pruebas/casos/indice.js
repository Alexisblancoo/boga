// Tarea 5: índice tipográfico.

prueba('indice', 'índice: lugar y destinos', { ancho: 390 }, ({ $, $$ }) => {
  igual($('section.portada').nextElementSibling.id, 'indice', 'siguiente de la portada');
  igual(JSON.stringify($$('#indice a').map(a => a.getAttribute('href'))), JSON.stringify(['#basicas', '#camisas', '#algodon-pima', '#lino']), 'href');
  igual(JSON.stringify($$('#indice .indice__palabra').map(e => e.textContent.trim())), JSON.stringify(['Básicas', 'Camisas', 'Algodón pima', 'Lino 100%']), 'palabras');
  igual(JSON.stringify($$('#indice .indice__n').map(e => e.textContent.trim())), JSON.stringify(['01', '02', '01·', '02·']), 'números');
});

prueba('indice', 'índice: filas de celular', { ancho: 390 }, ({ $, $$, css, caja }) => {
  const filas = $$('#indice a');
  igual(filas.length, 4, 'filas');
  filas.forEach((a, i) => cerca(caja(a).height, 64, 1, 'alto de la fila ' + (i + 1)));
  igual(css('.indice__palabra', 'font-size'), '24px', 'font-size de la palabra');
  igual(css('.indice__palabra', 'text-transform'), 'uppercase', 'mayúscula en celular');
  cerca(parseFloat(css('.indice__palabra', 'letter-spacing')), 24 * 0.02, 0.05, 'tracking 0,02em');
  cerca(parseFloat(css('.indice__palabra', 'line-height')), 24 * 1.15, 0.1, 'interlínea 1,15');
  igual(css('.indice__palabra', 'font-weight'), '300', 'Jost 300');
  igual(css('.indice__palabra', 'font-variant-numeric'), 'lining-nums tabular-nums', 'cifras');
  igual(css('#indice', 'scroll-margin-top'), '72px', 'scroll-margin-top bajo la barra');
  const foto = $('.indice__foto');
  afirmar(foto && (css(foto, 'display') === 'none' || foto.hidden), 'la foto debe estar oculta en celular');
});

prueba('indice', 'índice: filas de una línea en 360', { ancho: 360 }, ({ $, $$, caja, doc }) => {
  const filas = $$('#indice a');
  igual(filas.length, 4, 'filas');
  filas.forEach((a, i) => cerca(caja(a).height, 64, 1, 'alto de la fila ' + (i + 1)));
  const de = doc.documentElement;
  afirmar(de.scrollWidth <= de.clientWidth, 'el documento desborda a lo ancho: ' + de.scrollWidth + ' > ' + de.clientWidth);
  $$('#indice .indice__palabra').forEach((p, i) => {
    const r = caja(p);
    afirmar(r.right <= 360, 'palabra ' + (i + 1) + ' pasa del ancho: ' + r.right);
    afirmar(r.height < 24 * 1.15 * 1.5, 'palabra ' + (i + 1) + ' en más de un renglón: ' + r.height);
  });
  $$('#indice .flecha').forEach((f, i) => afirmar(caja(f).right <= 360, 'flecha ' + (i + 1) + ' fuera del ancho'));
});

prueba('indice', 'índice: escritorio', { ancho: 1440 }, ({ $, $$, css }) => {
  igual(css('.indice__palabra', 'font-size'), '56px', 'font-size de la palabra');
  $$('#indice .indice__n').forEach(n => igual(css(n, 'display'), 'none', 'número oculto'));
  igual(css('.indice__palabra', 'text-transform'), 'uppercase', 'mayúscula');
  cerca(parseFloat(css('.indice__palabra', 'letter-spacing')), 56 * 0.01, 0.05, 'tracking 0,01em');
  cerca(parseFloat(css('.indice__palabra', 'line-height')), 56 * 1.15, 0.1, 'interlínea 1,15');
  igual(css('#indice', 'scroll-margin-top'), '80px', 'scroll-margin-top bajo la barra');
  const seps = $$('#indice .indice__sep');
  igual(seps.length, 3, 'separadores');
  seps.forEach(e => {
    igual(e.closest('a'), null, 'la "/" va fuera del enlace');
    igual(e.getAttribute('aria-hidden'), 'true', 'la "/" oculta a lectores');
    igual(css(e, 'font-size'), '56px', 'tamaño de la "/"');
  });
});

prueba('indice', 'índice: foto con foco', { ancho: 1440 }, async ({ $, css, esperar, doc }) => {
  // Sin transiciones: en el iframe fuera de pantalla los cuadros no avanzan de forma fiable.
  const st = doc.createElement('style');
  st.textContent = '*, *::before, *::after { transition: none !important; }';
  doc.head.appendChild(st);
  const foto = $('.indice__foto');
  const visible = () => css(foto, 'display') !== 'none' && css(foto, 'visibility') !== 'hidden' && parseFloat(css(foto, 'opacity')) > 0.5;
  afirmar(!visible(), 'la foto debe iniciar oculta');
  $('#indice a').focus();
  await esperar(100);
  afirmar(visible(), 'la foto debe verse con foco');
  const img = foto.querySelector('img');
  afirmar(img && img.src.includes('caminando'), 'img con caminando, real: ' + (img && img.src));
  $('#indice a').blur();
  await esperar(100);
  afirmar(!visible(), 'la foto debe ocultarse al desenfocar');
});

prueba('indice', 'índice: etiqueta del muestrario 120×64', { ancho: 1440 }, async ({ $$, $, win, esperar }) => {
  const a = $$('#indice a')[1];
  a.dispatchEvent(new win.MouseEvent('mouseenter'));
  a.dispatchEvent(new win.FocusEvent('focusin'));
  await esperar(100);
  const e = $('.indice__foto .muestrario__etiqueta');
  afirmar(e, 'la tarjeta de muestrario no se inyectó (hover: ' + win.matchMedia('(hover: hover) and (min-width: 1024px)').matches + ')');
  medirEtiqueta(e, win);
});
