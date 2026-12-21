// node --test herramientas/armar.prueba.cjs
const { test } = require('node:test'), assert = require('node:assert');
const { leerPlanilla, tarjetas, ponerEnPagina } = require('./armar.cjs');
const cab = 'nombre;tela;precio;tallas;colores;foto;disponible\n';
const hay = () => true;

test('acepta ; de Excel y , de Google Sheets, con comillas', () => {
  const a = leerPlanilla(cab + 'Polo negro;Algodón pima;250;S|M;Negro;;sí', hay);
  const b = leerPlanilla(cab.replace(/;/g, ',') + '"Polo negro",Algodón pima,250,S|M,Negro,,sí', hay);
  assert.deepEqual(a, b); assert.deepEqual(a.errores, []);
  assert.deepEqual(a.prendas[0], { id: 'polo-negro', nombre: 'Polo negro', tela: 'Algodón pima', precio: 250, tallas: ['S', 'M'], colores: ['Negro'], foto: null, disponible: true });
});
test('precio vacío queda sin precio, no en cero', () => assert.equal(leerPlanilla(cab + 'Polo;;;;;;', hay).prendas[0].precio, null));
test('avisa con el número de fila y no adivina', () => {
  const e = leerPlanilla(cab + ';;;;;;sí\nPolo;;1,200;;;;\nPolo;;gratis;;;;\nJean;;0;;;x.webp;quizás', () => false).errores.join('\n');
  for (const r of [/Fila 2.*nombre/, /Fila 3.*precio/, /Fila 4.*precio/, /Fila 4.*repetid/, /Fila 5.*precio/, /Fila 5.*foto/, /Fila 5.*disponible/]) assert.match(e, r);
});
test('falta una columna: lo dice', () => assert.match(leerPlanilla('nombre;precio\nPolo;1', hay).errores[0], /tela/));
test('escapa el texto y solo muestra precio si existe', () => {
  const h = tarjetas([{ id: 'a', nombre: '<b>A</b> "x"', tela: 'Lino', precio: null, tallas: [], colores: [], foto: null, disponible: true }]);
  assert.ok(!h.includes('<b>A')); assert.ok(!h.includes('Precio'));
  assert.match(tarjetas([{ id: 'a', nombre: 'A', precio: 1250, tallas: [], colores: [], foto: 'img/a.webp', disponible: true }]), /Bs 1\.250/);
});
test('lo no disponible no se publica', () => assert.equal(tarjetas([{ id: 'a', nombre: 'A', disponible: false }]).trim(), ''));
test('sin marcas en la página, no escribe nada', () => assert.throws(() => ponerEnPagina('<html></html>', 'x'), /catalogo:inicio/));
