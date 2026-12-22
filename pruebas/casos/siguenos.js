const URL_IG = 'https://www.instagram.com/boga.men/';

prueba('siguenos', 'síguenos: lugar y celdas', { ancho: 390 }, ({ $, $$ }) => {
  igual($('#tienda').nextElementSibling.id, 'instagram', 'después de #tienda');
  igual($('#instagram').nextElementSibling.id, 'contacto', 'antes de #contacto');
  const celdas = $$('#instagram .siguenos__grilla > li');
  igual(celdas.length, 4, 'cuatro celdas');
  const fin = ['ig-banco.webp', 'ig-bolso.webp', 'ig-polo.webp'];
  const imgs = $$('#instagram .siguenos__grilla img');
  igual(imgs.length, 3, 'tres fotos');
  imgs.forEach((im, i) => afirmar(im.getAttribute('src').endsWith(fin[i]), 'src ' + i + ': ' + im.getAttribute('src')));
  igual(celdas[2].querySelector('img'), null, 'la tercera no tiene img');
  afirmar(celdas[2].textContent.includes('Lo nuevo llega primero a Instagram.'), 'frase de la tercera');
});

prueba('siguenos', 'síguenos: enlaces externos', { ancho: 390 }, ({ $, $$ }) => {
  const enlaces = $$('#instagram a');
  igual(enlaces.length, 5, 'cabecera + 4 celdas');
  enlaces.forEach((a, i) => {
    igual(a.getAttribute('href'), URL_IG, 'href ' + i);
    igual(a.getAttribute('target'), '_blank', 'target ' + i);
    afirmar(a.getAttribute('rel').split(/\s+/).includes('noopener'), 'rel noopener ' + i);
  });
  igual($('#instagram .cabecera__accion').textContent.trim(), '@boga.men', 'acción de cabecera');
});

prueba('siguenos', 'síguenos: sin inauguración', { ancho: 390 }, ({ doc }) => {
  afirmar(!doc.documentElement.outerHTML.includes('inauguracion'), 'no debe aparecer inauguracion');
});

// En Chrome headless el observador de apariciones no dispara: se revela a mano, como en coleccion.js.
async function reveladas({ $, doc, esperar }) {
  doc.querySelectorAll('#instagram .aparece, #instagram .cortina').forEach(e => { e.style.transition = 'none'; e.classList.add('visto'); });
  $('#instagram').scrollIntoView({ block: 'center', behavior: 'instant' });
  await esperar(300);
}

prueba('siguenos', 'síguenos: 2×2 en celular', { ancho: 390 }, async (c) => {
  await reveladas(c);
  const li = c.$$('#instagram .siguenos__grilla > li');
  cerca(c.caja(li[0]).top, c.caja(li[1]).top, 1, 'li[0] y li[1] en la misma fila');
  afirmar(c.caja(li[2]).top > c.caja(li[0]).top, 'li[2] en la segunda fila');
});

for (const [nombre, ancho] of [['síguenos: 4 columnas en 800', 800], ['síguenos: 4 columnas en escritorio', 1440]]) {
  prueba('siguenos', nombre, { ancho }, async (c) => {
    await reveladas(c);
    const li = c.$$('#instagram .siguenos__grilla > li');
    igual(li.length, 4, 'cuatro celdas');
    li.forEach((x, i) => cerca(c.caja(x).top, c.caja(li[0]).top, 1, 'top de li[' + i + ']'));
  });
}

prueba('siguenos', 'síguenos: foco sin recorte', { ancho: 390 }, async (c) => {
  await reveladas(c);
  const a = c.$('#instagram .siguenos__celda');
  a.focus();
  const clip = c.css(a.parentElement, 'clip-path');
  const m = /inset\((-?[\d.]+)px/.exec(clip);
  afirmar(clip === 'none' || (m && parseFloat(m[1]) <= -4), 'clip-path recorta el foco: ' + clip);
});

for (const [ancho, esperado] of [[390, 16], [1440, 24]]) {
  prueba('siguenos', 'síguenos: título a la línea en ' + ancho, { ancho }, ({ $, caja }) => {
    const h = caja('#instagram .cabecera'), t = caja('#siguenos-titulo');
    cerca(h.bottom - t.bottom, esperado, 1, 'distancia del título a la línea');
  });
}

prueba('siguenos', 'síguenos: flecha en bordó al pasar', { ancho: 390 }, async (c) => {
  await reveladas(c);
  c.$('#instagram .siguenos__celda').focus();
  c.$('#instagram .cabecera__accion .flecha').style.transition = 'none';
  await c.esperar(100);
  igual(c.css('#instagram .cabecera__accion .flecha', 'color'), 'rgb(122, 34, 38)', 'color de la flecha');
});

prueba('siguenos', 'síguenos: duotono que vuelve a color', { ancho: 390 }, async (c) => {
  await reveladas(c);
  const [una, otra] = c.$$('#instagram .siguenos__celda img');
  afirmar(c.$('#duotono'), 'falta el filtro'); afirmar(/duotono/.test(c.css(otra, 'filter')), 'sin duotono');
  c.$$('#coleccion img').forEach(i => igual(c.css(i, 'filter'), 'none', 'las prendas van a color real'));
});
