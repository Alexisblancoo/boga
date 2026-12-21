// Tarea 7: Materiales como franja tipográfica sin fotos, y anclas bajo la barra.

prueba('materiales', 'materiales: orden y sin fotos', { ancho: 390 }, ({ $, $$ }) => {
  igual($('#coleccion').nextElementSibling.id, 'materiales', 'Materiales debe ir inmediatamente después de Colección');
  const sec = $('#materiales');
  afirmar(sec, '#materiales existe');
  igual(sec.querySelectorAll('img').length, 0, '#materiales no debe contener img');
  igual(sec.querySelectorAll('.tela').length, 0, '#materiales no debe contener .tela');
  afirmar($('#algodon-pima') && $('#lino'), '#algodon-pima y #lino deben existir');
  igual(JSON.stringify($$('#materiales [data-linea]').map(b => b.dataset.linea)),
    JSON.stringify(['Básicas de algodón pima', 'Camisas 100% lino']), 'data-linea en orden');
});

prueba('materiales', 'materiales: textos', { ancho: 390 }, ({ $ }) => {
  afirmar($('#algodon-pima').textContent.includes('Fibra larga y suave al tacto, pensada para el uso diario.'), 'descripción de Algodón pima');
  afirmar($('#lino').textContent.includes('Fresco para el calor de Santa Cruz y con caída natural.'), 'descripción de Lino 100%');
  afirmar($('#materiales').textContent.includes('La calidad se ve en los pequeños detalles.'), 'frase de Materiales');
});

prueba('materiales', 'materiales: columnas', { ancho: 1440 }, async ({ $, caja, anchoIframe, esperar }) => {
  cerca(caja('#algodon-pima').top, caja('#lino').top, 2, 'en escritorio las dos columnas coinciden');
  anchoIframe(390);
  await esperar(300);
  afirmar(caja('#lino').top > caja('#algodon-pima').top, 'en celular #lino va apilado debajo de #algodon-pima');
});

prueba('indice', 'índice: los cuatro destinos existen', { ancho: 390 }, ({ $$, doc }) => {
  $$('#indice a').forEach(a => {
    const href = a.getAttribute('href');
    afirmar(doc.querySelector(href), 'el índice apunta a un destino inexistente: ' + href);
  });
});

for (const ancho of [390, 1440]) {
  for (const id of ['#algodon-pima', '#lino', '#materiales']) {
    prueba('materiales', 'anclas: destino visible bajo la barra ' + id + ' a ' + ancho, { ancho }, async ({ doc, caja, esperar }) => {
      doc.documentElement.style.scrollBehavior = 'auto';
      doc.querySelector(id).scrollIntoView();
      await esperar(100);
      const barra = caja('#barra').height;
      const top = caja(id).top;
      afirmar(top >= barra, id + ' queda en top ' + top + ' bajo la barra de ' + barra);
      afirmar(top <= barra + 18, id + ' queda en top ' + top + ', demasiado lejos de la barra de ' + barra);
    });
  }
}

prueba('materiales', 'materiales: línea superior de sección', { ancho: 390 }, ({ css }) => {
  igual(css('.materiales', 'border-top-width'), '1px', 'border-top de .materiales, de borde a borde');
});

prueba('materiales', 'materiales: contenedor centrado en escritorio', { ancho: 1440 }, ({ caja, doc }) => {
  const c = caja('.materiales__columnas');
  cerca(c.width, 1280, 1, 'ancho de .materiales__columnas: ' + c.width);
  // Centrada en el viewport de layout: a 1440 sin scrollbar da left = 80.
  const viewport = doc.documentElement.clientWidth;
  cerca(c.left, (viewport - c.width) / 2, 1, 'left de .materiales__columnas: ' + c.left);
});

prueba('materiales', 'materiales: enlaces alineados en escritorio', { ancho: 1440 }, ({ $$, caja }) => {
  const enlaces = $$('#materiales .enlace-flecha');
  igual(enlaces.length, 2, 'dos enlaces de acción en Materiales');
  cerca(caja(enlaces[0]).top, caja(enlaces[1]).top, 1, 'el top de los dos enlaces debe coincidir');
});
