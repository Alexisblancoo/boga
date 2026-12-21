// Tarea 14: limpieza del CSS anterior.

prueba('limpieza', 'limpieza: sin reglas viejas', { ancho: 390 }, ({ reglas }) => {
  for (const s of ['.flotante', '.linea__', '.lineas', '.tela--linea', '.cita__incluye', '.tienda__fotos', '.materiales__grilla']) {
    igual(reglas(s).length, 0, s);
  }
});

prueba('limpieza', 'limpieza: sin #2A0A0B en fondos', { ancho: 390 }, ({ reglas }) => {
  // Chrome serializa #2A0A0B como rgb(42, 10, 11). var(--bordo) va con paréntesis de cierre
  // para no confundir con --bordo-fondo ni --bordo-acento. Se ignoran los bloques
  // envolventes (@media/@supports) y las reglas de .aviso, la única excepción.
  const malos = reglas('background').filter(r => {
    const t = r.trim();
    if (t.startsWith('@') || t.startsWith('.aviso')) return false;
    return /var\(--bordo\)/i.test(r) || /#2a0a0b/i.test(r) || /rgb\(\s*42\s*,\s*10\s*,\s*11\s*\)/i.test(r);
  });
  igual(malos.length, 0, malos.join(' | '));
});

prueba('limpieza', 'limpieza: sin radios ni sombras', { ancho: 390 }, ({ $, $$, css, caja }) => {
  const els = [$('#contenido'), ...$$('main *')];
  for (const el of els) {
    if (!el || el.matches('.portada__pausa')) continue;
    if (!(caja(el).width > 0 && caja(el).height > 0) || css(el, 'visibility') === 'hidden') continue;
    const clase = el.getAttribute('class');
    const nombre = el.tagName.toLowerCase() + (clase ? '.' + clase.trim().split(/\s+/).join('.') : '');
    igual(css(el, 'border-radius'), '0px', nombre + ' border-radius');
    igual(css(el, 'box-shadow'), 'none', nombre + ' box-shadow');
  }
});
