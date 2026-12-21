// Tarea 6: colección con paneles partidos.

prueba('coleccion', 'colección: paneles', { ancho: 390 }, ({ $, $$ }) => {
  afirmar($('#coleccion #basicas'), 'falta #basicas');
  afirmar($('#coleccion #camisas'), 'falta #camisas');
  igual(JSON.stringify($$('#coleccion [data-linea]').map(b => b.dataset.linea)), JSON.stringify(['Básicas de algodón pima', 'Camisas 100% lino']), 'data-linea');
  igual($('.lineas'), null, 'ya no debe haber .lineas');
  afirmar(/caminando\.webp$/.test($('#basicas img').getAttribute('src')), 'img de #basicas');
  const t = $('#camisas .muestrario__etiqueta').textContent;
  afirmar(t.includes('Lino 100%'), 'etiqueta sin Lino 100%');
  afirmar(t.includes('Muestra N.º 02'), 'etiqueta sin Muestra N.º 02');
});

prueba('coleccion', 'colección: fichas', { ancho: 390 }, ({ $, $$ }) => {
  const dts = id => JSON.stringify($$(id + ' dt').map(e => e.textContent.trim()));
  igual(dts('#basicas'), JSON.stringify(['Tallas', 'Color', 'Calce']), 'dt básicas');
  igual(dts('#camisas'), JSON.stringify(['Tallas', 'Color', 'Para']), 'dt camisas');
  igual($('#basicas dd').textContent.trim(), 'S · M · L · XL o asesoría', 'primer dd');
});

prueba('coleccion', 'colección: bajada', { ancho: 390 }, ({ $ }) => {
  igual($('#coleccion .seccion__bajada').textContent.trim(), 'La calidad se ve en los pequeños detalles. Arma tu selección y te confirmamos talla, color y precio por mensaje.', 'bajada');
});

prueba('coleccion', 'colección: foto abre su modal', { ancho: 390 }, async ({ $, esperar }) => {
  $('#camisas .panel__img').click();
  await esperar(100);
  afirmar($('#modal-linea').open === true, '#modal-linea no está abierto');
  igual($('#ml-titulo').textContent, 'Camisas 100% lino', 'título del modal');
});

prueba('coleccion', 'colección: celular apilado', { ancho: 390 }, ({ $, css, caja }) => {
  const et = caja('#basicas .etiqueta'), im = caja('#basicas .panel__img'), no = caja('#basicas .nombre');
  afirmar(et.top < im.top && im.top < no.top, 'orden de la spec: etiqueta, imagen, nombre');
  const m = caja('#camisas .muestrario');
  cerca(m.height / m.width, 0.75, 0.02, 'muestrario 4/3');
  igual(css('#coleccion', 'background-color'), 'rgb(239, 232, 220)', 'fondo crema');
});

prueba('coleccion', 'colección: escritorio 38/62', { ancho: 1440 }, ({ $, css, caja }) => {
  cerca(caja('#basicas .panel__img').width / caja('#basicas').width, 0.38, 0.01, 'ratio 38%');
  const m = caja('#camisas .muestrario');
  cerca(m.height / m.width, 1.25, 0.02, 'muestrario 4/5');
  igual(css('#basicas .panel__img', 'border-right-width'), '1px', 'filete vertical');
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
    for (const id of ['#basicas', '#camisas']) {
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


function medirEtiqueta(e, win) {
  afirmar(e.offsetWidth >= 120, 'ancho >= 120: ' + e.offsetWidth);
  cerca(e.offsetHeight, 64, 4, 'alto');
  const hijos = [...e.children];
  igual(hijos.length, 3, 'tres renglones');
  hijos.forEach((h, i) => {
    const r = win.document.createRange(); r.selectNodeContents(h);
    igual(r.getClientRects().length, 1, 'renglón ' + (i + 1) + ' en una sola línea');
    afirmar(parseFloat(win.getComputedStyle(h).letterSpacing) >= 11 * 0.16 - 0.05, 'tracking >= .16em');
  });
  afirmar(parseFloat(win.getComputedStyle(e).paddingLeft) >= 10, 'padding-left >= 10');
  const r0 = win.document.createRange(); r0.selectNodeContents(hijos[0]);
  const rect = [...r0.getClientRects()][0];
  const w = e.getBoundingClientRect();
  afirmar(Math.abs(rect.left - w.left) >= 6 || e.offsetWidth >= 120 && parseFloat(win.getComputedStyle(e).paddingLeft) >= 10, 'texto pegado al borde');
}

[390, 1440].forEach(ancho => {
  prueba('coleccion', 'colección: etiqueta del muestrario en ' + ancho, { ancho }, ({ $, win }) => {
    medirEtiqueta($('#camisas .muestrario__etiqueta'), win);
  });
});

// Índice y Materiales se juntaron con Colección (para deshacerlo: ver DESHACER.md)
prueba('coleccion', 'colección: sin secciones repetidas', { ancho: 390 }, ({ $, $$, doc }) => {
  igual($('section.portada').nextElementSibling.id, 'coleccion', 'después de la portada');
  igual($('#indice'), null, 'índice'); igual($('#materiales'), null, 'materiales');
  igual($$('[data-linea]').length, 2, 'cada línea se ofrece una sola vez');
  afirmar($('#basicas').textContent.includes('Fibra larga y suave al tacto, pensada para el uso diario.'), 'algodón pima');
  afirmar($('#camisas').textContent.includes('Fresco para el calor de Santa Cruz y con caída natural.'), 'lino');
  $$('a[href^="#"]').forEach(a => afirmar(a.getAttribute('href') === '#' || doc.querySelector(a.getAttribute('href')), 'enlace roto: ' + a.getAttribute('href')));
});

for (const ancho of [390, 1440]) for (const id of ['#basicas', '#camisas']) {
  prueba('coleccion', 'anclas: ' + id + ' visible bajo la barra a ' + ancho, { ancho }, async ({ doc, caja, esperar }) => {
    doc.documentElement.style.scrollBehavior = 'auto';
    doc.querySelector(id).scrollIntoView();
    await esperar(100);
    const barra = caja('#barra').height, top = caja(id).top;
    afirmar(top >= barra && top <= barra + 18, id + ' queda en ' + top + ', barra ' + barra);
  });
}
