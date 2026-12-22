// Pone el catálogo en la página.
//   node herramientas/armar.cjs                      datos/catalogo.json -> index.html
//   node herramientas/armar.cjs --planilla ropa.csv  planilla -> datos/catalogo.json -> index.html
// Si la planilla tiene un error no toca nada: dice la fila y qué corregir.
const fs = require('fs'), path = require('path');
const raiz = path.resolve(__dirname, '..');
const COLUMNAS = ['nombre', 'tela', 'precio', 'tallas', 'colores', 'foto', 'disponible'];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sinTildes = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const lista = s => s.split('|').map(x => x.trim()).filter(Boolean);

function filasCsv(texto) {
  texto = texto.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const cab = texto.split('\n')[0], sep = cab.split(';').length > cab.split(',').length ? ';' : ',';
  const filas = [[]]; let celda = '', dentro = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (dentro) { if (c !== '"') celda += c; else if (texto[i + 1] === '"') { celda += '"'; i++; } else dentro = false; }
    else if (c === '"') dentro = true;
    else if (c === sep || c === '\n') { filas.at(-1).push(celda.trim()); celda = ''; if (c === '\n') filas.push([]); }
    else celda += c;
  }
  filas.at(-1).push(celda.trim());
  return filas;
}

function leerPlanilla(texto, existe) {
  const [cab, ...filas] = filasCsv(texto), nombres = cab.map(sinTildes), errores = [], prendas = [], ids = new Set();
  const faltan = COLUMNAS.filter(c => !nombres.includes(c));
  if (faltan.length) return { prendas, errores: [`Faltan columnas en la primera fila: ${faltan.join(', ')}`] };
  filas.forEach((f, i) => {
    if (f.every(c => !c)) return;
    const n = `Fila ${i + 2}`, v = c => f[nombres.indexOf(c)] || '';
    const nombre = v('nombre'), id = sinTildes(nombre).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!id) return errores.push(`${n}: falta el nombre de la prenda`);
    if (ids.has(id)) errores.push(`${n}: el nombre "${nombre}" está repetido`); ids.add(id);
    const precio = v('precio') === '' ? null : /^\d+$/.test(v('precio')) ? +v('precio') : NaN;
    if (precio !== null && !(precio > 0)) errores.push(`${n}: el precio "${v('precio')}" debe ser un número entero en Bs, sin puntos ni letras (o vacío)`);
    const disp = sinTildes(v('disponible') || 'si');
    if (!['si', 'no'].includes(disp)) errores.push(`${n}: disponible debe ser "sí" o "no", dice "${v('disponible')}"`);
    if (v('foto') && !existe(v('foto'))) errores.push(`${n}: no encuentro la foto "${v('foto')}"`);
    prendas.push({ id, nombre, tela: v('tela'), precio, tallas: lista(v('tallas')), colores: lista(v('colores')), foto: v('foto') || null, disponible: disp === 'si', ...(v('descripcion') && { descripcion: v('descripcion') }) });
  });
  if (!prendas.length && !errores.length) errores.push('La planilla no tiene prendas');
  return { prendas, errores };
}

const FLECHA = '<svg class="flecha" viewBox="0 0 40 9" width="40" height="9" aria-hidden="true"><path d="M0 4.5H39M34 .5L39 4.5 34 8.5" fill="none" stroke="currentColor" stroke-width="1"/></svg>';
function tarjetas(prendas, nombre = 'BOGA') {
  const visibles = prendas.filter(p => p.disponible), grilla = visibles.length > 3; // la primera va grande y el resto en grilla
  const armadas = visibles.map((p, i) => {
    const num = String(i + 1).padStart(2, '0'), tallas = p.tallas || [], colores = p.colores || [];
    const ficha = [['Tallas', tallas.length ? tallas.join(' · ') + ' o asesoría' : 'Te ayudamos con la tuya'], ['Color', colores.join(' · ') || 'Te lo confirmamos por mensaje'], ...Object.entries(p.extra || {})];
    if (p.precio) ficha.unshift(['Precio', 'Bs ' + String(p.precio).replace(/\B(?=(\d{3})+$)/g, '.')]);
    const img = p.foto
      ? `<img src="${esc(p.foto)}" alt="" width="720" height="1280" loading="lazy" decoding="async">`
      : `<div class="tela muestrario">\n            <div class="muestrario__etiqueta">\n              <div>${esc(nombre)}</div><div>${esc(p.tela || p.nombre)}</div><div>Muestra N.º ${num}</div>\n            </div>\n          </div>`;
    if (grilla && i) return `        <article class="prenda" id="${esc(p.id)}">
          <div class="panel__img" aria-hidden="true">
          ${img}
          </div>
          <div class="prenda__texto">
            <p class="etiqueta">${num} · ${esc(p.etiqueta || p.tela || nombre)}</p>
            <h3 class="prenda__nombre">${esc(p.nombre)}</h3>
            <p class="prenda__dato">${p.precio ? esc(ficha[0][1]) : 'Precio por mensaje'}</p>
            <button class="enlace-flecha" type="button" aria-label="Elegir talla: ${esc(p.nombre)}" data-linea="${esc(p.nombre)}" data-tallas="${esc(tallas.join('|'))}" data-colores="${esc(colores.join('|'))}">Elegir talla</button>
          </div>
        </article>`;
    return `      <article class="panel" id="${esc(p.id)}">
        <div class="panel__img" aria-hidden="true">
          ${img}
        </div>
        <div class="panel__texto">
          <p class="etiqueta">${num} · ${esc(p.etiqueta || p.tela || nombre)}</p>
          <h3 class="nombre">${esc(p.nombre)}</h3>
${p.descripcion ? `          <p class="panel__desc">${esc(p.descripcion)}</p>\n` : ''}          <dl class="ficha">
${ficha.map(([a, b]) => `            <div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('\n')}
          </dl>
          <button class="enlace-flecha" type="button" data-linea="${esc(p.nombre)}" data-tallas="${esc(tallas.join('|'))}" data-colores="${esc(colores.join('|'))}">Armar selección ${FLECHA}</button>
        </div>
      </article>`;
  });
  return grilla ? `${armadas[0]}\n      <div class="prendas">\n${armadas.slice(1).join('\n')}\n      </div>` : armadas.join('\n');
}

function ponerEnPagina(html, cuerpo) {
  const marcas = /(<!-- catalogo:inicio[^>]*-->\n)[\s\S]*?(\n *<!-- catalogo:fin -->)/;
  if (!marcas.test(html)) throw new Error('index.html no tiene las marcas catalogo:inicio y catalogo:fin');
  return html.replace(marcas, (_, a, b) => a + cuerpo + b);
}

if (require.main === module) {
  const k = process.argv.indexOf('--planilla'), datos = path.join(raiz, 'datos/catalogo.json'), pagina = path.join(raiz, 'index.html');
  let prendas;
  if (k > 0) {
    const r = leerPlanilla(fs.readFileSync(process.argv[k + 1], 'utf8'), f => fs.existsSync(path.join(raiz, f)));
    if (r.errores.length) { console.error('No cambié nada. Hay que corregir la planilla:\n  ' + r.errores.join('\n  ')); process.exit(1); }
    prendas = r.prendas;
  } else prendas = JSON.parse(fs.readFileSync(datos, 'utf8'));
  prendas.filter(p => p.foto).forEach(p => { const kb = fs.statSync(path.join(raiz, p.foto)).size / 1024; if (kb > 400) console.warn(`Aviso: ${p.foto} pesa ${kb.toFixed(0)} KB; conviene bajarla de 400 KB`); });
  const html = ponerEnPagina(fs.readFileSync(pagina, 'utf8').replace(/\r\n/g, '\n'), tarjetas(prendas));
  if (k > 0) fs.writeFileSync(datos, JSON.stringify(prendas, null, 2) + '\n');
  fs.writeFileSync(pagina, html);
  console.log(`Listo: ${prendas.filter(p => p.disponible).length} prendas en la página.`);
}
module.exports = { leerPlanilla, tarjetas, ponerEnPagina };
