// Corre las pruebas de pruebas/ por grupos, en paralelo, sin Python ni puerto fijo.
// Uso: node herramientas/probar.cjs [grupo ...]
// Necesita playwright-core y un Chromium: PLAYWRIGHT_CORE y CHROMIUM permiten indicar otra ruta.
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const local = path.join(os.homedir(), 'AppData/Local');
const buscar = (dir, sub) => { try { return fs.readdirSync(dir).map(d => path.join(dir, d, sub)).filter(fs.existsSync).pop(); } catch { return undefined; } };
let pw; try { pw = require(process.env.PLAYWRIGHT_CORE || 'playwright-core'); } catch { pw = require(buscar(path.join(local, 'npm-cache/_npx'), 'node_modules/playwright-core') || 'playwright-core'); }
const chrome = process.env.CHROMIUM || buscar(path.join(local, 'ms-playwright'), 'chrome-win64/chrome.exe');
const raiz = path.resolve(__dirname, '..');
const tipos = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, s) => {
  let p = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith(path.sep)) p += 'index.html';
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': tipos[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
srv.listen(0, async () => {
  const casos = path.join(raiz, 'pruebas/casos');
  const todos = [...new Set(fs.readdirSync(casos).flatMap(f => [...fs.readFileSync(path.join(casos, f), 'utf8').matchAll(/^prueba\('([^']+)'/gm)].map(m => m[1])))];
  const cola = process.argv.length > 2 ? process.argv.slice(2) : todos;
  let bien = 0, total = 0; const fallas = [];
  // Las fuentes se piden una sola vez a la red y se reutilizan en todos los grupos
  const memoria = new Map();
  const fuente = async r => {
    const u = r.request().url();
    if (!memoria.has(u)) memoria.set(u, r.fetch({ timeout: 8000 }).then(async x => ({ status: x.status(), headers: x.headers(), body: await x.body() })).catch(() => null));
    const x = await memoria.get(u); return x ? r.fulfill(x) : r.abort();
  };
  const b = await pw.chromium.launch({ executablePath: chrome });
  await Promise.all(Array.from({ length: 3 }, async () => {
    for (let g; (g = cola.shift());) {
      const cx = await b.newContext({ viewport: { width: 1500, height: 950 } }), p = await cx.newPage(), t0 = Date.now(); // cada grupo con su localStorage
      await cx.route(/fonts\.(googleapis|gstatic)\.com/, fuente); await cx.route(/\.mp4/, r => r.fulfill({ status: 200, contentType: 'video/mp4', body: '' }));
      try {
        await p.goto(`http://localhost:${srv.address().port}/pruebas/?solo=${encodeURIComponent(g)}`);
        await p.waitForSelector('[data-resumen]', { timeout: 60000, state: 'attached' });
        const r = await p.getAttribute('[data-resumen]', 'data-resumen'), [a, t] = r.match(/\d+/g).map(Number);
        const f = await p.$$eval('li.falla', l => l.map(x => x.textContent));
        total += t; bien += t - f.length; fallas.push(...f); if (!/^OK/.test(r) && !f.length) fallas.push(`[${g}] ${r}`);
      } catch (e) { fallas.push(`[${g}] ${e.message.split('\n')[0]}`); }
      await cx.close(); console.log(`  ${g}: ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
  }));
  await b.close(); srv.close();
  console.log(fallas.length ? `FALLA ${bien}/${total}` : `OK ${bien}/${total}`); fallas.forEach(f => console.log('  ' + f));
  process.exit(fallas.length ? 1 : 0);
});
