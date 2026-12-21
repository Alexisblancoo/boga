// Mejoras de la ronda de propuestas (Gemini Neon): barra fija con la selección y botones de intención.
const SEL2 = { 'boga-seleccion': '[{"linea":"Camisas 100% lino","talla":"M","cant":2}]' };
const visible = (css, el) => el && css(el, 'display') !== 'none' && css(el, 'visibility') !== 'hidden' && !el.hidden;

prueba('mejoras', 'barra fija: no aparece sin prendas', { ancho: 390 }, ({ $, css }) => {
  const b = $('[data-barra-seleccion]');
  afirmar(b, 'falta [data-barra-seleccion]');
  afirmar(!visible(css, b), 'la barra no debe verse con la selección vacía');
});

prueba('mejoras', 'barra fija: aparece con prendas, abajo y al alcance del pulgar', { ancho: 390, almacen: SEL2 }, async ({ $, css, caja, win, esperar }) => {
  const b = $('[data-barra-seleccion]');
  afirmar(visible(css, b), 'con 2 prendas la barra debe verse');
  igual(css(b, 'position'), 'fixed', 'posición');
  const r = caja(b);
  afirmar(win.innerHeight - r.bottom <= 24, 'debe ir pegada abajo, queda a ' + (win.innerHeight - r.bottom) + ' px');
  afirmar(r.height >= 48, 'alto mínimo 48 px, real ' + r.height);
  afirmar(/2 prendas/.test(b.textContent), 'debe decir "2 prendas": ' + b.textContent.trim());
  b.querySelector('button, a') ? b.querySelector('button, a').click() : b.click();
  await esperar(150);
  afirmar($('#panel-bolsa').open === true, 'al tocarla debe abrir la bolsa');
});

prueba('mejoras', 'barra fija: se actualiza al agregar la primera prenda', { ancho: 390 }, async ({ $, css, esperar }) => {
  $('[data-linea="Básicas de algodón pima"]').click(); await esperar(100);
  $('#form-linea input[name="talla"][value="M"]').checked = true;
  $('#form-linea button[value="ok"]').click(); await esperar(200);
  const b = $('[data-barra-seleccion]');
  afirmar(visible(css, b), 'tras agregar 1 prenda la barra debe verse');
  afirmar(/1 prenda\b/.test(b.textContent), 'debe decir "1 prenda": ' + b.textContent.trim());
});

prueba('mejoras', 'barra fija: no en escritorio', { ancho: 1440, almacen: SEL2 }, ({ $, css }) => {
  afirmar(!visible(css, $('[data-barra-seleccion]')), 'en escritorio ya está "Selección (n)" arriba');
});

const INTENCIONES = ['Colores y precios de hoy', 'Ayuda con mi talla', 'Horarios de atención'];

prueba('mejoras', 'contacto: tres botones de intención', { ancho: 390 }, ({ $$, caja }) => {
  const bs = $$('#contacto [data-intencion]');
  igual(bs.map(b => b.textContent.trim()).join(' | '), INTENCIONES.join(' | '), 'textos');
  bs.forEach(b => afirmar(caja(b).height >= 44, b.textContent + ': alto ' + caja(b).height));
  bs.forEach(b => afirmar(caja(b).right <= 390, b.textContent + ' se sale de la pantalla'));
});

prueba('mejoras', 'contacto: la intención viaja en el mensaje con la selección', { ancho: 390, almacen: SEL2 }, async ({ $, $$, doc, esperar, capturarOpen }) => {
  const llamadas = capturarOpen();
  $$('#contacto [data-intencion]')[1].click(); await esperar(150);
  const copiado = $('[data-copiar-texto]').value;
  doc.execCommand = () => true; $('[data-copiar]').click();
  afirmar(llamadas.length > 0 && String(llamadas[0][0]).startsWith('https://ig.me/m/boga.men'), 'debe abrir el chat de Instagram');
  afirmar(/talla/i.test(copiado), 'el mensaje debe hablar de talla: ' + copiado);
  afirmar(copiado.includes('Camisas 100% lino'), 'el mensaje debe adjuntar la selección guardada: ' + copiado);
  afirmar(!/más información/i.test(copiado), 'nada de "más información"');
});

prueba('mejoras', 'contacto: sin selección, el mensaje igual es concreto', { ancho: 390 }, async ({ $, $$, esperar, capturarOpen }) => {
  capturarOpen();
  $$('#contacto [data-intencion]')[2].click(); await esperar(150);
  const copiado = $('[data-copiar-texto]').value;
  afirmar(/horario/i.test(copiado), 'debe preguntar horarios: ' + copiado);
  afirmar(!/cita/i.test(copiado), 'sin la palabra "cita"');
});

prueba('mejoras', 'envío: si no se puede copiar, no salta al chat', { ancho: 390, almacen: SEL2 }, async ({ $, doc, esperar, capturarOpen }) => {
  const llamadas = capturarOpen(); doc.execCommand = () => false;
  $('[data-enviar]').click(); await esperar(100);
  $('[data-copiar]').click(); await esperar(100);
  igual(llamadas.length, 0, 'sin copiar, el chat se abriría vacío');
  afirmar(/mantén presionado/i.test($('[data-copiar-nota]').textContent), 'debe explicar cómo copiar: ' + $('[data-copiar-nota]').textContent);
  $('[data-copiar]').click(); await esperar(100);
  igual(llamadas.length, 1, 'el segundo toque abre el chat');
});

prueba('mejoras', 'catálogo: el modal ofrece solo las tallas de la prenda', { ancho: 390 }, async ({ $, $$, esperar }) => {
  const b = $('#coleccion [data-linea]'); b.dataset.tallas = '38|40'; b.dataset.colores = 'Negro|Arena';
  b.click(); await esperar(100);
  igual($$('#form-linea input[name="talla"]').map(i => i.value).join('|'), '38|40|Prefiero asesoría', 'tallas');
  igual($$('#lista-colores option').map(o => o.value).join('|'), 'Negro|Arena', 'colores sugeridos');
});
