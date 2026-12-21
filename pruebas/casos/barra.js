// Tarea 3: barra, cajón ≡ y retiro del botón flotante.
const GUARDADA_BARRA = { 'boga-seleccion': '[{"linea":"Camisas 100% lino","talla":"M","cant":2}]' };

prueba('barra', 'barra: sin flotante', { ancho: 390 }, ({ $, reglas }) => {
  igual($('.flotante'), null, 'existe .flotante');
  igual(reglas('.flotante').length, 0, 'reglas de .flotante');
});

prueba('barra', 'barra: celular con ≡', { ancho: 390 }, ({ $, css, caja }) => {
  igual(css('.barra__nav', 'display'), 'none', 'display de .barra__nav');
  const m = caja('.barra__menu'), b = caja('.bolsa-btn');
  cerca(m.width, 44, 1, 'ancho de ≡'); cerca(m.height, 44, 1, 'alto de ≡');
  cerca(b.width, 44, 1, 'ancho de bolsa'); cerca(b.height, 44, 1, 'alto de bolsa');
  igual($('.barra__menu').getAttribute('aria-expanded'), 'false', 'aria-expanded');
});

prueba('barra', 'barra: abrir y cerrar cajón', { ancho: 390 }, async ({ $, $$, doc, win, esperar }) => {
  const menu = $('.barra__menu'), cajon = $('#menu-movil');
  menu.click();
  await esperar(50);
  igual(cajon.hidden, false, 'cajón hidden tras abrir');
  igual(menu.getAttribute('aria-expanded'), 'true', 'aria-expanded');
  igual(menu.getAttribute('aria-label'), 'Cerrar menú', 'etiqueta abierta');
  igual(doc.activeElement, $('#menu-movil a'), 'foco al primer enlace');
  afirmar($('#barra').classList.contains('solida'), '#barra sin .solida');
  const textos = $$('#menu-movil a').map(a => a.textContent.replace(/[\s⟶↗→]/g, '').trim().toLowerCase());
  const esperados = ['Colección', 'Materiales', 'La tienda', 'Síguenos', '@boga.men'].map(t => t.replace(/\s/g, '').toLowerCase());
  igual(JSON.stringify(textos), JSON.stringify(esperados), 'textos del cajón');
  doc.dispatchEvent(new win.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  await esperar(50);
  igual(cajon.hidden, true, 'cajón hidden tras Escape');
  igual(doc.activeElement, menu, 'foco tras Escape');
});

prueba('barra', 'barra: tocar enlace cierra cajón', { ancho: 390 }, async ({ $, esperar }) => {
  $('.barra__menu').click();
  await esperar(50);
  $('#menu-movil a[href="#materiales"]').click();
  await esperar(50);
  igual($('#menu-movil').hidden, true, 'cajón hidden');
});

prueba('barra', 'barra: cajón se cierra al pasar a escritorio', { ancho: 390 }, async ({ $, css, esperar, anchoIframe }) => {
  $('.barra__menu').click();
  await esperar(50);
  anchoIframe(1440);
  await esperar(300);
  // El iframe sin ventana no entrega el evento 'change' de matchMedia (sin cuadros); se acepta display: none del CSS.
  afirmar($('#menu-movil').hidden || css('#menu-movil', 'display') === 'none', 'cajón sigue visible');
});

prueba('barra', 'barra: entra en 360', { ancho: 360 }, ({ $, caja }) => {
  const b = $('#barra');
  afirmar(b.scrollWidth <= b.clientWidth, 'desborde: ' + b.scrollWidth + ' > ' + b.clientWidth);
  afirmar(caja('.barra__menu').right <= 360 - 20 + 1, 'borde derecho de ≡: ' + caja('.barra__menu').right);
});

prueba('barra', 'barra: escritorio', { ancho: 1440 }, ({ $, $$, css, caja }) => {
  igual(css('.barra__menu', 'display'), 'none', 'display de ≡');
  igual(JSON.stringify($$('.barra__nav a').map(a => a.getAttribute('href'))), JSON.stringify(['#coleccion', '#materiales', '#tienda', '#instagram']), 'hrefs');
  const t = $('.bolsa-btn__texto');
  afirmar(css(t, 'display') !== 'none' && caja(t).width > 0, 'texto de bolsa no visible');
  igual(t.textContent.replace(/\s+/g, ' ').trim(), 'Selección (0)', 'texto de bolsa');
});

prueba('barra', 'barra: estado sólido crema', { ancho: 1440 }, async ({ $, doc, win, css, esperar }) => {
  // El iframe de pruebas no pinta cuadros con regularidad: sin transición el color final es inmediato.
  doc.head.insertAdjacentHTML('beforeend', '<style>.barra, .barra * { transition: none !important; }</style>');
  win.scrollTo({ top: 600, behavior: 'instant' }); // html tiene scroll-behavior: smooth
  win.dispatchEvent(new win.Event('scroll')); // el evento real llega tarde en el iframe
  await esperar(400);
  igual(css('#barra', 'background-color'), 'rgba(239, 232, 220, 0.96)', 'fondo de #barra');
  igual(css('.barra__logo-negro', 'opacity'), '1', 'opacity del logo negro');
  igual(css('.barra__logo-crema', 'opacity'), '0', 'opacity del logo crema');
  win.scrollTo({ top: 0, behavior: 'instant' });
  win.dispatchEvent(new win.Event('scroll'));
  await esperar(100);
  afirmar(!$('#barra').classList.contains('solida'), '#barra conserva .solida arriba del todo');
  igual(css('.barra__logo-crema', 'opacity'), '1', 'opacity del logo crema arriba');
});

prueba('barra', 'barra: contador en celular', { ancho: 390, almacen: GUARDADA_BARRA }, ({ $, css, caja }) => {
  const n = $('.bolsa-btn__n');
  afirmar(n && !n.hidden && css(n, 'display') !== 'none' && caja(n).width > 0, 'insignia no visible');
  igual(n.textContent.trim(), '2', 'texto de la insignia');
  const b = caja('.bolsa-btn');
  cerca(b.width, 44, 1, 'ancho de bolsa'); cerca(b.height, 44, 1, 'alto de bolsa');
});

const GUARDADA_1440 = { 'boga-seleccion': '[{"linea":"Camisas 100% lino","talla":"M","cant":2}]' };

prueba('barra', 'barra: foco khaki sin barra sólida', { ancho: 1440 }, ({ $, css }) => {
  const a = $('.barra__nav a');
  a.focus();
  igual(css(a, 'outline-color'), 'rgb(165, 145, 120)', 'outline-color del foco');
});

prueba('barra', 'barra: número de selección sin bordó sobre portada', { ancho: 1440, almacen: GUARDADA_1440 }, ({ $, css }) => {
  const n = $('.bolsa-btn__texto [data-contador]');
  igual(n.textContent, '2', 'contador');
  afirmar(css(n, 'color') !== 'rgb(122, 34, 38)', 'número bordó sobre negro');
});

for (const ancho of [390, 1440]) {
  prueba('barra', 'barra: zonas táctiles de 44 en ' + ancho, { ancho }, ({ $, $$, caja }) => {
    afirmar(caja('.barra__logo').height >= 43.5, 'alto del logo: ' + caja('.barra__logo').height);
    if (ancho >= 1024) $$('.barra__nav a').forEach(a => afirmar(caja(a).height >= 43.5, 'alto de ' + a.textContent + ': ' + caja(a).height));
  });
}

prueba('barra', 'barra: Selección (0) visible con n = 0', { ancho: 1440 }, ({ $, css }) => {
  const n = $('.bolsa-btn__texto [data-contador]');
  afirmar(n.hidden, 'el contador debería seguir con hidden con n = 0');
  afirmar(css(n, 'display') !== 'none', 'contador con display none');
  igual(n.textContent, '0', 'contador');
  igual($('.bolsa-btn__texto').innerText.replace(/\s+/g, ' ').trim().toLowerCase(), 'selección (0)', 'texto visible');
});
