// Tarea 13: movimiento sobrio y "reducir movimiento".

prueba('movimiento', 'movimiento: duraciones', { ancho: 1440 }, ({ doc, css }) => {
  const d = doc.createElement('div');
  d.className = 'aparece';
  doc.querySelector('main').appendChild(d);
  const dur = css(d, 'transition-duration');
  afirmar(dur.includes('0.52s'), 'transition-duration de .aparece: ' + dur);
});

prueba('movimiento', 'movimiento: todo se ve al recorrer', { ancho: 1440 }, async ({ doc, win, $$, esperar, caja }) => {
  const destinos = $$('main section');
  const indice = doc.querySelector('#indice');
  if (indice && !destinos.includes(indice)) destinos.push(indice);
  for (const s of destinos) {
    s.scrollIntoView();
    // El IntersectionObserver no se dispara en el arnés sin ventana: se simula su efecto, sin
    // transición porque el iframe sin ventana no avanza el reloj de las animaciones.
    s.querySelectorAll('.aparece, .cortina').forEach(e => { e.style.transition = 'none'; e.classList.add('visto'); });
    await esperar(120);
    const ocultos = Array.from(s.querySelectorAll('*')).filter(e =>
      !e.closest('.indice__foto') && caja(e).height > 0 && win.getComputedStyle(e).opacity === '0');
    afirmar(ocultos.length === 0, (s.id || s.className) + ' deja con opacity 0: ' +
      ocultos.slice(0, 3).map(e => e.tagName + '.' + e.className).join(', '));
  }
});

prueba('movimiento', 'movimiento: reducir movimiento', { ancho: 1440 }, ({ reglas }) => {
  const r = reglas('prefers-reduced-motion');
  afirmar(r.some(t => t.includes('.aparece') && t.includes('opacity: 1')), 'falta .aparece con opacity: 1 en reducir movimiento');
  afirmar(r.some(t => t.includes('.cabecera::after') && t.includes('transform: none')), 'falta .cabecera::after con transform: none en reducir movimiento');
});

prueba('movimiento', 'movimiento: mano intacta', { ancho: 1440 }, async ({ reglas }) => {
  afirmar(reglas('deriva-mano').length > 0, 'no hay reglas deriva-mano');
  const txt = await (await fetch('../app.js')).text();
  afirmar(txt.includes('if (quieto.matches) fijar(true);'), 'app.js perdió la línea if (quieto.matches) fijar(true);');
});
