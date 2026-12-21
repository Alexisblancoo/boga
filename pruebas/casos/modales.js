prueba('modales', 'modales: agregar siempre visible', { ancho: 390, alto: 844 }, async ({ $, win, css, caja, esperar }) => {
  $('[data-linea]').click();
  afirmar($('#modal-linea').open === true, '#modal-linea no está abierto');
  $('#modal-linea details[data-calce]').open = true;
  await esperar(300);
  igual(css('#modal-linea .modal__acciones', 'position'), 'sticky', 'position de .modal__acciones');
  const rect = caja('#form-linea button[value="ok"]');
  afirmar(rect.height > 0, 'botón sin alto visible');
  afirmar(rect.bottom <= win.innerHeight, 'botón fuera de pantalla');
});

prueba('modales', 'modales: otros diálogos sin pie fijo', { ancho: 390 }, async ({ $, css, esperar }) => {
  $('[data-cita]').click();
  await esperar(100);
  const acc = $('#modal-cita .modal__acciones');
  if (acc) {
    afirmar(css(acc, 'position') !== 'sticky', '#modal-cita .modal__acciones no debe ser sticky');
  }
});

prueba('modales', 'modales: pie pegado al borde de la caja', { ancho: 390, alto: 844 }, async ({ $, caja, esperar }) => {
  $('[data-linea]').click();
  afirmar($('#modal-linea').open === true, '#modal-linea no está abierto');
  $('#modal-linea details[data-calce]').open = true;
  await esperar(400);
  const pie = caja('#modal-linea .modal__acciones');
  const marco = caja('#modal-linea .modal__caja');
  cerca(marco.bottom - pie.bottom, 0, 1, 'distancia entre el pie y el borde inferior de la caja');
});

prueba('modales', 'modales: cancel visible y scroll-padding en 360', { ancho: 360, alto: 640 }, async ({ $, css, caja, esperar }) => {
  $('[data-linea]').click();
  afirmar($('#modal-linea').open === true, '#modal-linea no está abierto');
  $('#modal-linea details[data-calce]').open = true;
  await esperar(400);
  const formulario = $('#modal-linea .modal__caja');
  formulario.scrollTop = formulario.scrollHeight;
  await esperar(100);
  const cancelar = caja('#form-linea button[value="cancelar"]');
  const marco = caja('#modal-linea .modal__caja');
  afirmar(cancelar.height > 0, 'botón CANCELAR sin alto visible');
  afirmar(cancelar.bottom <= marco.bottom + 1, 'CANCELAR fuera de la caja por abajo');
  afirmar(cancelar.bottom > marco.top, 'CANCELAR fuera de la caja por arriba');
  const spb = parseFloat(css('#modal-linea .modal__caja', 'scroll-padding-bottom'));
  afirmar(spb >= 100, 'scroll-padding-bottom menor a 100px: ' + spb);
});

prueba('modales', 'modales: panel sin borde izquierdo en celular', { ancho: 390 }, async ({ $, css, esperar }) => {
  $('[data-abrir-bolsa]').click();
  await esperar(100);
  igual(css('dialog.panel', 'border-left-width'), '0px', 'border-left de dialog.panel en celular');
});
