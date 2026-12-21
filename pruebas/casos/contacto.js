prueba('contacto', 'contacto: textos', { ancho: 390 }, ({ $, css }) => {
  igual($('.contacto__bajada').textContent, 'Tallas, disponibilidad y ubicación por mensaje.', 'bajada');
  igual($('#contacto [data-canal]').textContent, 'Escribir por Instagram', 'canal');
  igual(css('#contacto', 'background-color'), 'rgb(15, 13, 11)', 'fondo');
});

prueba('contacto', 'contacto: pie igual en contenido', { ancho: 390 }, ({ $, css }) => {
  afirmar($('footer.pie').textContent.includes('Santa Cruz · Cochabamba'), 'ciudades en el pie');
  igual($('#anio').textContent, String(new Date().getFullYear()), 'año dinámico');
  igual($('footer.pie img').getAttribute('alt'), 'BOGA', 'alt del logo');
  igual(css('.pie', 'border-top-width'), '1px', 'línea superior del pie');
});

prueba('contacto', 'contacto: frase en un renglón en escritorio', { ancho: 1440 }, ({ css, caja }) => {
  const lh = parseFloat(css('#contacto-titulo', 'line-height'));
  const alto = caja('#contacto-titulo').height;
  afirmar(alto < 1.5 * lh, 'la frase se parte en dos renglones (alto ' + alto + ', line-height ' + lh + ')');
});

prueba('contacto', 'contacto: frase a bajada 16 en escritorio', { ancho: 1440 }, ({ caja }) => {
  cerca(caja('.contacto__bajada').top - caja('#contacto-titulo').bottom, 16, 1, 'frase → bajada');
});

prueba('contacto', 'contacto: pie en fila en escritorio', { ancho: 1440 }, ({ css, caja }) => {
  igual(css('.pie', 'display'), 'flex', 'pie en flex');
  igual(css('.pie', 'flex-direction'), 'row', 'pie en fila');
  const centro = c => c.top + c.height / 2;
  const cLogo = centro(caja('footer.pie img'));
  cerca(cLogo, centro(caja('.pie__chico')), 2, '© centrado verticalmente con el logo');
  cerca(cLogo, centro(caja('footer.pie p')), 2, 'ciudades centradas verticalmente con el logo');
  igual(css('.pie', 'border-top-width'), '1px', 'línea superior de 1 px');
  igual(css('.pie', 'border-top-color'), 'rgba(239, 232, 220, 0.18)', 'línea --filete-oscuro');
});
