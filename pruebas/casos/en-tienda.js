prueba('en-tienda', 'en tienda: lugar y fondo', { ancho: 390 }, ({ $, css }) => {
  igual($('#materiales').nextElementSibling.id, 'en-tienda', 'orden');
  igual(css('#en-tienda', 'background-color'), 'rgb(29, 0, 0)', 'fondo bordó');
});

prueba('en-tienda', 'en tienda: mano intacta', { ancho: 390 }, ({ $ }) => {
  afirmar($('.cita__marco') && $('.cita__foto'), 'faltan .cita__marco o .cita__foto');
  afirmar($('.cita__foto').getAttribute('src').endsWith('la-cita.webp'), 'src de foto');
  igual($('.cita__foto').getAttribute('alt'), 'Mano con guante sosteniendo una tarjeta con el logo de BOGA', 'alt de foto');
});

prueba('en-tienda', 'en tienda: textos', { ancho: 390 }, ({ $ }) => {
  igual($('.cita__incluye'), null, 'no debe existir .cita__incluye');
  igual($('#en-tienda .cita__texto p:not(.sobre):not(.cita__nota)').textContent.trim(), 'Pásate por la tienda y vemos juntos la talla y qué combina mejor. Sin compromiso de compra.', 'cuerpo');
  igual($('#en-tienda [data-cita]').textContent.trim(), 'Avisar que voy', 'botón');
  igual($('.cita__nota').textContent.trim(), 'Si ya armaste tu selección, la tenemos lista en el probador.', 'nota');
});

prueba('en-tienda', 'en tienda: sin líneas', { ancho: 1440 }, ({ $, $$, css }) => {
  const elementos = [$('#en-tienda'), ...$$('#en-tienda *')];
  let suma = 0;
  for (const elemento of elementos) {
    for (const propiedad of ['border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width']) {
      suma += parseFloat(css(elemento, propiedad));
    }
  }
  igual(suma, 0, 'ningún borde en #en-tienda ni sus descendientes');
});

prueba('en-tienda', 'en tienda: altura en escritorio', { ancho: 1440 }, ({ caja }) => {
  const alto = caja('#en-tienda').height;
  afirmar(alto >= 700, 'altura de #en-tienda en 1440: ' + alto);
});

prueba('en-tienda', 'en tienda: scroll-margin bajo la barra', { ancho: 390 }, async ({ css, anchoIframe, esperar }) => {
  igual(css('#en-tienda', 'scroll-margin-top'), '72px', 'scroll-margin en 390');
  anchoIframe(1440);
  await esperar(300);
  igual(css('#en-tienda', 'scroll-margin-top'), '80px', 'scroll-margin en 1440');
});
