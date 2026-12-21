prueba('tienda', 'tienda: lugar', { ancho: 390 }, ({ $ }) => {
  igual($('#en-tienda').nextElementSibling.id, 'tienda', 'orden');
});

prueba('tienda', 'tienda: foto recortada', { ancho: 390 }, async ({ $, css, caja, anchoIframe, esperar }) => {
  const verificar = () => {
    const img = $('#tienda img');
    afirmar(img, 'falta la foto de #tienda');
    afirmar(img.getAttribute('src').endsWith('local.webp'), 'src de foto');
    const r = caja(img);
    afirmar(r.width <= 360, 'ancho mayor a 360px: ' + r.width);
    cerca(r.width / r.height, 1.5, 0.02, 'recorte 3/2');
    igual(css(img, 'object-position'), '50% 100%', 'object-position');
    igual(img.getAttribute('alt'), 'Bolsa de BOGA dentro de la tienda', 'alt de foto');
  };
  verificar();
  anchoIframe(1440);
  await esperar(300);
  verificar();
});

prueba('tienda', 'tienda: sedes', { ancho: 390 }, ({ $, $$ }) => {
  const enlaces = $$('#tienda a[data-wa]');
  igual(JSON.stringify(enlaces.map(a => a.dataset.wa)), JSON.stringify([
    'Hola BOGA, ¿me pasan la ubicación de la tienda en Santa Cruz?',
    'Hola BOGA, ¿me pasan la ubicación en Cochabamba?'
  ]), 'data-wa');
  enlaces.forEach((a, i) => {
    afirmar(a.classList.contains('enlace-flecha--sale'), 'clase de enlace ' + (i + 1));
    const sr = a.querySelector('.sr');
    afirmar(sr && sr.textContent.includes('(abre Instagram)'), 'texto oculto ' + (i + 1));
  });
  igual($$('#tienda .boton').length, 0, 'no debe haber botones');
});

prueba('tienda', 'tienda: ubicación abre Instagram', { ancho: 390 }, async ({ $, capturarOpen, esperar }) => {
  const llamadas = capturarOpen();
  $('#tienda a[data-wa]').click();
  await esperar(100);
  afirmar(llamadas.some(l => String(l[0]).startsWith('https://ig.me/m/boga.men')), 'no se abrió Instagram');
});

prueba('tienda', 'tienda: escritorio 38/62', { ancho: 1440 }, ({ $, caja }) => {
  cerca(caja('#tienda .panel__img').width / caja('#tienda .panel').width, 0.38, 0.01, 'ratio 38%');
});

prueba('tienda', 'tienda: 24px entre foto y frase en celular', { ancho: 390 }, async (ctx) => {
  const { $, caja } = ctx;
  await quieto(ctx);
  const foto = caja('#tienda .panel__img img');
  const frase = caja('#tienda .panel__frase');
  cerca(frase.top - foto.bottom, 24, 1, 'distancia foto-frase');
});

prueba('tienda', 'tienda: 24px entre linea de cabecera y foto en celular', { ancho: 390 }, async (ctx) => {
  const { $, caja } = ctx;
  await quieto(ctx);
  const linea = caja('#tienda .cabecera');
  const foto = caja('#tienda .panel__img img');
  cerca(foto.top - linea.bottom, 24, 1, 'distancia linea-foto');
});

prueba('tienda', 'tienda: un solo cierre al pie en celular', { ancho: 390 }, ({ $, css }) => {
  const bSede = parseFloat(css('#tienda .sedes > div:last-child', 'border-bottom-width'));
  const bPanel = parseFloat(css('#tienda .panel', 'border-bottom-width'));
  afirmar((bSede > 0) !== (bPanel > 0), 'lineas de cierre: sede ' + bSede + 'px, panel ' + bPanel + 'px');
});

prueba('tienda', 'tienda: aire entre frase y sedes en escritorio', { ancho: 1440 }, async (ctx) => {
  const { $, caja } = ctx;
  await quieto(ctx);
  const frase = caja('#tienda .panel__frase');
  const sede = caja('#tienda .sedes > div:first-child');
  afirmar(sede.top - frase.bottom >= 24, 'aire frase-sedes: ' + (sede.top - frase.bottom) + 'px');
});

prueba('tienda', 'tienda: linea superior del panel en escritorio', { ancho: 1440 }, ({ $, css }) => {
  igual(css('#tienda .panel', 'border-top-width'), '1px', 'border-top del panel');
});

prueba('tienda', 'tienda: descripciones de sede alineadas en escritorio', { ancho: 1440 }, ({ $, $$ }) => {
  const dd = $$('#tienda .sedes dd:not(.sedes__enlace)');
  igual(dd.length, 2, 'dos descripciones');
  cerca(dd[0].getBoundingClientRect().left, dd[1].getBoundingClientRect().left, 1, 'left de descripciones');
});

[390, 1440].forEach(ancho => {
  prueba('tienda', 'apariciones: sin cortina doble en ' + ancho, { ancho }, ({ doc }) => {
    igual(doc.querySelectorAll('.cortina .cortina').length, 0, 'cortinas anidadas');
    igual(doc.querySelectorAll('.cortina.aparece').length, 0, 'elementos con cortina y aparece');
  });
});
