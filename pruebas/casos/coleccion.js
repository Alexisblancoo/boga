// Tarea 6: colección con paneles partidos.

const PRENDAS = ['Camisa de lino oliva', 'Camisa de lino marrón', 'Camisa de lino arena', 'Camisa de lino azul', 'Polo crema', 'Polera marrón con botones', 'Pantalón de sastrería crema'];
prueba('coleccion', 'colección: prendas reales', { ancho: 390 }, ({ $, $$ }) => {
  igual(JSON.stringify($$('#coleccion [data-linea]').map(b => b.dataset.linea)), JSON.stringify(PRENDAS), 'data-linea');
  igual($$('#coleccion .panel').length, 1, 'una prenda grande'); igual($$('#coleccion .prenda').length, 6, 'seis en la grilla');
  igual($$('#coleccion .panel__img img').length, 7, 'todas con foto');
});

for (const [ancho, columnas] of [[390, 2], [1440, 3]]) prueba('coleccion', 'colección: grilla de ' + columnas + ' en ' + ancho, { ancho }, async (ctx) => {
  await quieto(ctx); const { $$, caja, win } = ctx, c = $$('.prenda').map(caja);
  c.slice(0, columnas).forEach(x => cerca(x.top, c[0].top, 1, 'misma fila')); afirmar(c[columnas].top > c[0].bottom, 'la fila siguiente va debajo');
  c.forEach((x, i) => afirmar(x.right <= win.innerWidth, 'prenda ' + i + ' se sale'));
  $$('.prenda').forEach(p => afirmar(caja(p.querySelector('.panel__img')).bottom <= caja(p.querySelector('.prenda__nombre')).top, 'la foto va arriba del nombre'));
  $$('.prenda button').forEach(b => afirmar(caja(b).height >= 44, 'botón de 44 px, real ' + caja(b).height));
});

prueba('coleccion', 'colección: sin tallas confirmadas solo ofrece asesoría', { ancho: 390 }, async ({ $, $$, esperar }) => {
  $('#pantalon-crema button').click(); await esperar(100);
  igual($$('#form-linea [name="talla"]').map(i => i.value).join(), 'Prefiero asesoría', 'tallas');
});

prueba('coleccion', 'colección: fichas', { ancho: 390 }, ({ $, $$ }) => {
  const dts = id => JSON.stringify($$(id + ' dt').map(e => e.textContent.trim()));
  igual(dts('#lino-oliva'), JSON.stringify(['Tallas', 'Color']), 'dt');
  igual($('#lino-oliva dd').textContent.trim(), 'S · M · L · XL o asesoría', 'primer dd');
});

prueba('coleccion', 'colección: bajada', { ancho: 390 }, ({ $ }) => {
  igual($('#coleccion .seccion__bajada').textContent.trim(), 'La calidad se ve en los pequeños detalles. Arma tu selección y te confirmamos talla, color y precio por mensaje.', 'bajada');
});

prueba('coleccion', 'colección: foto abre su modal', { ancho: 390 }, async ({ $, esperar }) => {
  $('#lino-azul .panel__img').click();
  await esperar(100);
  afirmar($('#modal-linea').open === true, '#modal-linea no está abierto');
  igual($('#ml-titulo').textContent, 'Camisa de lino azul', 'título del modal');
});

prueba('coleccion', 'colección: celular apilado', { ancho: 390 }, ({ $, css, caja }) => {
  const et = caja('#lino-oliva .etiqueta'), im = caja('#lino-oliva .panel__img'), no = caja('#lino-oliva .nombre');
  afirmar(et.top < im.top && im.top < no.top, 'orden de la spec: etiqueta, imagen, nombre');
  igual(css('#coleccion', 'background-color'), 'rgb(239, 232, 220)', 'fondo crema');
});

prueba('coleccion', 'colección: escritorio 38/62', { ancho: 1440 }, ({ $, css, caja }) => {
  cerca(caja('#lino-oliva .panel__img').width / caja('#lino-oliva').width, 0.38, 0.01, 'ratio 38%');
  igual(css('#lino-oliva .panel__img', 'border-right-width'), '1px', 'filete vertical');
});

prueba('coleccion', 'colección: sin botones rellenos', { ancho: 390 }, ({ $$ }) => {
  igual($$('#coleccion .boton').length, 0, 'botones rellenos');
});

// Ayuda: espera a que terminen las apariciones y mide distancias verticales.
async function quieto({ doc, esperar }) {
  doc.querySelectorAll('.aparece, .cortina').forEach(e => { e.style.transition = 'none'; e.classList.add('visto'); });
  await esperar(100);
}

[390, 1440].forEach(ancho => {
  prueba('coleccion', 'colección: espacios internos en ' + ancho, { ancho }, async (ctx) => {
    const { $, caja } = ctx;
    await quieto(ctx);
    for (const id of ['#lino-oliva']) {
      const nom = caja(id + ' .nombre'), fic = caja(id + ' .ficha'), enl = caja(id + ' .enlace-flecha');
      const des = caja(id + ' .panel__desc');
      cerca(des.top - nom.bottom, 8, 1, id + ' nombre a descripción');
      cerca(fic.top - des.bottom, 16, 1, id + ' descripción a ficha');
      cerca(enl.top - fic.bottom, ancho === 390 ? 32 : 48, 1, id + ' ficha a enlace');
    }
    const cab = caja('#coleccion .cabecera'), baj = caja('#coleccion .seccion__bajada');
    cerca(baj.top - cab.bottom, ancho === 390 ? 24 : 48, 1, 'línea de la cabecera a la bajada');
  });
});

prueba('coleccion', 'colección: una sola línea al cierre de la ficha', { ancho: 390 }, ({ $, $$, css }) => {
  $$('#coleccion .ficha').forEach((f, i) => {
    const ultimo = f.lastElementChild;
    const suma = parseFloat(css(f, 'border-bottom-width')) + parseFloat(css(ultimo, 'border-bottom-width'));
    igual(suma, 1, 'ficha ' + (i + 1) + ': líneas al pie');
  });
});


// Índice y Materiales se juntaron con Colección (para deshacerlo: ver DESHACER.md)
prueba('coleccion', 'colección: sin secciones repetidas', { ancho: 390 }, ({ $, $$, doc }) => {
  igual($('section.portada').nextElementSibling.id, 'coleccion', 'después de la portada');
  igual($('#indice'), null, 'índice'); igual($('#materiales'), null, 'materiales');
  igual($$('[data-linea]').length, PRENDAS.length, 'cada prenda se ofrece una sola vez');
  $$('a[href^="#"]').forEach(a => afirmar(a.getAttribute('href') === '#' || doc.querySelector(a.getAttribute('href')), 'enlace roto: ' + a.getAttribute('href')));
});

for (const ancho of [390, 1440]) for (const id of ['#lino-oliva', '#polo-crema']) {
  prueba('coleccion', 'anclas: ' + id + ' visible bajo la barra a ' + ancho, { ancho }, async ({ doc, caja, esperar }) => {
    doc.documentElement.style.scrollBehavior = 'auto';
    doc.querySelector(id).scrollIntoView();
    await esperar(100);
    const barra = caja('#barra').height, top = caja(id).top;
    afirmar(top >= barra && top <= barra + 18, id + ' queda en ' + top + ', barra ' + barra);
  });
}
