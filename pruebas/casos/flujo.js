const GUARDADA = { 'boga-seleccion': '[{"linea":"Camisas 100% lino","talla":"M","cant":2}]' };

prueba('flujo', 'flujo: elegir línea abre su modal', { ancho: 390 }, async ({ $, esperar }) => {
  const btn = $('[data-linea]');
  btn.click();
  await esperar(100);
  afirmar($('#modal-linea').open === true, '#modal-linea no está abierto');
  igual($('#ml-titulo').textContent, btn.getAttribute('data-linea'), 'título del modal');
});

prueba('flujo', 'flujo: agregar suma al contador', { ancho: 390 }, async ({ $, win, esperar }) => {
  $('[data-linea="Básicas de algodón pima"]').click();
  await esperar(100);
  $('#form-linea input[name="talla"][value="M"]').checked = true;
  $('#form-linea button[value="ok"]').click();
  await esperar(100);
  igual(JSON.parse(win.localStorage.getItem('boga-seleccion')).length, 1, 'ítems guardados');
  igual($('[data-contador]').textContent, '1', 'contador');
});

prueba('flujo', 'flujo: selección guardada se restaura', { ancho: 390, almacen: GUARDADA }, async ({ $, esperar }) => {
  igual($('[data-contador]').textContent, '2', 'contador');
  $('[data-abrir-bolsa]').click();
  await esperar(100);
  afirmar($('#panel-bolsa').open === true, '#panel-bolsa no está abierto');
  afirmar($('[data-items]').textContent.includes('Camisas 100% lino'), '[data-items] sin "Camisas 100% lino"');
});

prueba('flujo', 'flujo: enviar intenta abrir Instagram', { ancho: 390, almacen: GUARDADA }, async ({ $, esperar, capturarOpen }) => {
  const llamadas = capturarOpen();
  $('[data-abrir-bolsa]').click();
  await esperar(100);
  $('[data-enviar]').click();
  await esperar(100);
  igual(llamadas.length, 0, 'no debe saltar al chat antes de mostrar el mensaje');
  afirmar($('#modal-copiar').open, 'debe mostrar el mensaje armado');
  $('#modal-copiar').ownerDocument.execCommand = () => true;
  $('[data-copiar]').click();
  await esperar(100);
  afirmar(llamadas.length > 0, 'no se llamó a open');
  afirmar(String(llamadas[0][0]).startsWith('https://ig.me/m/boga.men'), 'primera llamada: ' + llamadas[0][0]);
});

prueba('flujo', 'flujo: avisar visita abre el modal de cita', { ancho: 390 }, async ({ $, esperar }) => {
  $('[data-cita]').click();
  await esperar(100);
  afirmar($('#modal-cita').open === true, '#modal-cita no está abierto');
});
