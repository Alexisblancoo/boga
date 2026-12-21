// BOGA — configuración. Cuando Mario pase su número, ponlo aquí (8 dígitos, sin 591) y todo pasa a WhatsApp.
const TIENDA = { whatsapp: '', instagram: 'boga.men' };

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const numero = /^[67]\d{7}$/.test(TIENDA.whatsapp) ? '591' + TIENDA.whatsapp : '';
const canal = numero ? 'WhatsApp' : 'Instagram';
const quieto = matchMedia('(prefers-reduced-motion: reduce)');

// ---------- Aviso breve ----------
const aviso = $('[data-aviso]'); let tAviso;
function avisar(texto) {
  aviso.textContent = texto;
  if (aviso.showPopover) { try { aviso.hidePopover(); } catch {} try { aviso.showPopover(); } catch {} }
  aviso.classList.add('ver'); clearTimeout(tAviso);
  tAviso = setTimeout(() => { aviso.classList.remove('ver'); setTimeout(() => { try { aviso.hidePopover?.(); } catch {} }, 300); }, 2600);
}

// ---------- Enviar un mensaje por el canal disponible ----------
function enviar(texto) {
  if (numero) { open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener'); return; }
  // Instagram no permite prellenar el chat: mostramos el mensaje y, con un toque, se copia y se abre el chat
  $('[data-copiar-texto]').value = texto; estadoCopiar(false); abrir($('#modal-copiar'));
}
let aMano = false; // el celular no dejó copiar: el cliente lo copia manteniendo presionado
function estadoCopiar(fallo) {
  aMano = fallo;
  $('[data-copiar]').textContent = fallo ? 'Ya lo copié, abrir el chat' : 'Copiar y abrir el chat';
  $('[data-copiar-nota]').textContent = fallo ? 'Tu celular no dejó copiarlo. Mantén presionado el texto, elige Copiar y abre el chat.' : 'Lo copiamos y abrimos el chat de @' + TIENDA.instagram + '. Ahí mantén presionado, pega y envía.';
}
$('[data-copiar]').addEventListener('click', () => {
  if (!aMano) {
    const t = $('[data-copiar-texto]'); t.focus(); t.select(); t.setSelectionRange(0, 99999);
    let copiado = false; try { copiado = document.execCommand('copy'); } catch {}
    if (!copiado) { estadoCopiar(true); return; }
  }
  open(`https://ig.me/m/${TIENDA.instagram}`, '_blank', 'noopener');
  cerrar($('#modal-copiar')); avisar('Pega el mensaje en el chat de @' + TIENDA.instagram);
});

// Enlaces simples con mensaje fijo (ubicación, contacto)
$$('[data-wa]').forEach(a => {
  a.addEventListener('click', e => { e.preventDefault(); enviar(a.dataset.wa); });
  if (a.hasAttribute('data-canal')) a.textContent = `Escribir por ${canal}`;
});
$('[data-enviar]').textContent = `Enviar por ${canal}`;
$('[data-canal-cita]').textContent = `Avisar por ${canal}`;
if (!numero) $$('[data-solo-con-whatsapp]').forEach(el => el.hidden = true);
$('[data-ayuda]').textContent = numero ? 'Se abre WhatsApp con tu selección lista para enviar.' : 'Te mostramos el mensaje listo para pegar en el chat de Instagram de BOGA.';

// ---------- Diálogos ----------
function abrir(d) { clearTimeout(d._t); d.classList.remove('saliendo'); if (!d.open) d.showModal(); }
function cerrar(d) {
  if (quieto.matches || !d.open) { d.close(); return; }
  d.classList.add('saliendo'); clearTimeout(d._t); d._t = setTimeout(() => { d.classList.remove('saliendo'); d.close(); }, 260);
}
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) cerrar(d); }));
$$('dialog').forEach(d => d.addEventListener('cancel', e => { e.preventDefault(); cerrar(d); }));

// ---------- Tu selección (se guarda en este celular) ----------
const CLAVE = 'boga-seleccion';
const valido = i => i && typeof i.linea === 'string' && typeof i.talla === 'string' && Number.isInteger(i.cant) && i.cant >= 1 && i.cant <= 5 && (i.color == null || typeof i.color === 'string');
let items = []; try { const g = JSON.parse(localStorage.getItem(CLAVE)); if (Array.isArray(g)) items = g.filter(valido).slice(0, 20); } catch {}
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(items)); } catch {} };
const total = () => items.reduce((s, i) => s + i.cant, 0);
const tallaTxt = t => /^(No sé|Prefiero)/.test(t) ? 'Necesito asesoría de talla' : 'Talla ' + t;
// Perfil de calce: se pide una vez y viaja en cada mensaje
const CLAVE_CALCE = 'boga-calce';
let calce = {}; try { const g = JSON.parse(localStorage.getItem(CLAVE_CALCE)); if (g && typeof g === 'object') calce = { altura: +g.altura || '', peso: +g.peso || '', ajuste: typeof g.ajuste === 'string' ? g.ajuste : '' }; } catch {}
const calceTxt = () => { const p = []; if (calce.altura) p.push(calce.altura + ' cm'); if (calce.peso) p.push(calce.peso + ' kg'); if (calce.ajuste) p.push('calce ' + calce.ajuste); return p.length ? 'Mi calce: ' + p.join(', ') : ''; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- Botones de intención (contacto) ----------
const INTENCIONES = {
  'colores-precios': 'Hola BOGA, ¿qué colores y precios tienen hoy?',
  'talla': 'Hola BOGA, ¿me ayudan con mi talla?',
  'horarios': 'Hola BOGA, ¿en qué horarios atienden?'
};
$$('[data-intencion]').forEach(b => b.addEventListener('click', () => {
  let texto = INTENCIONES[b.dataset.intencion] || '';
  if (items.length) texto += '\nMi selección:\n' + items.map(i => `• ${i.cant}x ${i.linea} — ${tallaTxt(i.talla)}${i.color ? ' — ' + i.color : ''}`).join('\n');
  if (calceTxt()) texto += '\n' + calceTxt();
  enviar(texto);
}));
const barraSeleccion = $('[data-barra-seleccion]');

function pintar() {
  const n = total();
  barraSeleccion.hidden = n === 0;
  $('[data-barra-n]').textContent = n === 1 ? '1 prenda' : n + ' prendas';
  $$('[data-contador]').forEach(el => { el.textContent = n; el.hidden = n === 0; });
  $('[data-abrir-bolsa]').setAttribute('aria-label', `Tu selección, ${n} ${n === 1 ? 'prenda' : 'prendas'}`);
  $('[data-vacio]').hidden = n > 0; $('[data-pie]').hidden = n === 0;
  $('[data-items]').innerHTML = items.map((it, k) => `
    <li class="item">
      <div><p class="item__nombre">${esc(it.linea)}</p><p class="item__det">${esc(tallaTxt(it.talla))}${it.color ? ' · ' + esc(it.color) : ''}</p></div>
      <div class="cantidad cantidad--chica"><button type="button" data-k="${k}" data-d="-1" aria-label="Una menos de ${esc(it.linea)}">−</button><output>${it.cant}</output><button type="button" data-k="${k}" data-d="1" aria-label="Una más de ${esc(it.linea)}">+</button></div>
      <button class="item__quitar" type="button" data-quitar="${k}">Quitar</button>
    </li>`).join('');
}
$('[data-items]').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.quitar !== undefined) items.splice(+b.dataset.quitar, 1);
  else { const it = items[+b.dataset.k]; it.cant = Math.min(5, Math.max(1, it.cant + +b.dataset.d)); }
  guardar(); pintar();
});

// Elegir talla de una línea
const mLinea = $('#modal-linea'), fLinea = $('#form-linea'); let lineaActual = '';
$$('[data-linea]').forEach(b => b.addEventListener('click', () => {
  lineaActual = b.dataset.linea; $('#ml-titulo').textContent = lineaActual;
  // Tallas y colores de esta prenda (vienen de datos/catalogo.json)
  const partes = s => (s || '').split('|').filter(Boolean), asesoria = $('[value="Prefiero asesoría"]', fLinea).closest('label');
  $$('[data-grupo="talla"] label', fLinea).forEach(l => l !== asesoria && l.remove());
  asesoria.insertAdjacentHTML('beforebegin', partes(b.dataset.tallas).map(t => `<label><input type="radio" name="talla" value="${esc(t)}" required><span>${esc(t)}</span></label>`).join(''));
  $('#lista-colores').innerHTML = partes(b.dataset.colores).map(c => `<option value="${esc(c)}">`).join('');
  fLinea.reset(); fLinea.cant.value = 1;
  fLinea.altura.value = calce.altura || ''; fLinea.peso.value = calce.peso || '';
  if (calce.ajuste) { const r = fLinea.querySelector(`[name="ajuste"][value="${calce.ajuste}"]`); if (r) r.checked = true; }
  $('[data-calce]').open = false; // Siempre cerrado: es opcional; lo guardado ya se precargó en los campos
  abrir(mLinea);
}));
$$('.panel:not(dialog)').forEach(p => {
  const img = $('.panel__img', p), btn = $('[data-linea]', p);
  if (img && btn) img.addEventListener('click', () => btn.click());
});
fLinea.addEventListener('click', e => {
  const d = e.target.closest('[data-mas],[data-menos]'); if (!d) return;
  fLinea.cant.value = Math.min(5, Math.max(1, +fLinea.cant.value + (d.hasAttribute('data-mas') ? 1 : -1)));
});
fLinea.addEventListener('submit', e => {
  e.preventDefault();
  if (e.submitter?.value === 'cancelar') { cerrar(mLinea); return; }
  if (!fLinea.reportValidity()) return;
  const num = (v, a, b) => { const n = Math.round(+v); return n >= a && n <= b ? n : ''; };
  calce = { altura: num(fLinea.altura.value, 140, 215), peso: num(fLinea.peso.value, 40, 160), ajuste: fLinea.querySelector('[name="ajuste"]:checked')?.value || '' };
  try { localStorage.setItem(CLAVE_CALCE, JSON.stringify(calce)); } catch {}
  const it = { linea: lineaActual, talla: fLinea.talla.value, color: fLinea.color.value.trim(), cant: +fLinea.cant.value };
  const igual = items.find(i => i.linea === it.linea && i.talla === it.talla && i.color === it.color);
  igual ? (igual.cant = Math.min(5, igual.cant + it.cant)) : items.push(it);
  guardar(); pintar(); cerrar(mLinea); avisar(`Agregado: ${it.linea}`);
  $$('.bolsa-btn').forEach(b => { b.classList.remove('pulso'); void b.offsetWidth; b.classList.add('pulso'); });
});

// Panel
const panel = $('#panel-bolsa');
$$('[data-abrir-bolsa], [data-abrir-bolsa-fija]').forEach(b => b.addEventListener('click', () => { pintar(); abrir(panel); }));
$('[data-cerrar]').addEventListener('click', () => cerrar(panel));
$('[data-enviar]').addEventListener('click', () => {
  if (!items.length) return;
  const v = n => $(`[name="${n}"]:checked`, panel)?.value || '';
  const nota = $('[name="nota"]', panel).value.trim();
  const lineas = items.map(i => `• ${i.cant}x ${i.linea} — ${tallaTxt(i.talla)}${i.color ? ' — ' + i.color : ''}`).join('\n');
  enviar(`Hola BOGA, armé mi selección en la web (${v('ciudad')}):\n${lineas}\nQuiero: ${v('modo')}${calceTxt() ? '\n' + calceTxt() : ''}${nota ? '\nNota: ' + nota : ''}`);
});

// La cita
const mCita = $('#modal-cita'), fCita = $('#form-cita');
$$('[data-cita]').forEach(b => b.addEventListener('click', () => {
  const n = total(); $('[data-con-seleccion]').hidden = n === 0; $('[data-n-sel]').textContent = n === 1 ? '1 prenda' : n + ' prendas';
  abrir(mCita);
}));
const mPase = $('#modal-pase'); let msgCita = '';
fCita.addEventListener('submit', e => {
  e.preventDefault();
  if (e.submitter?.value === 'cancelar') { cerrar(mCita); return; }
  const v = n => $(`[name="${n}"]:checked`, fCita).value;
  const llevar = total() > 0 && fCita['c-llevar'].checked;
  const franja = v('c-franja') === 'a coordinar' ? 'horario a coordinar' : 'por la ' + v('c-franja');
  const sel = llevar ? '\nQuiero probarme mi selección:\n' + items.map(i => `• ${i.cant}x ${i.linea} — ${tallaTxt(i.talla)}${i.color ? ' — ' + i.color : ''}`).join('\n') : '';
  msgCita = `Hola BOGA, quiero pasar por la tienda de ${v('c-ciudad')} ${v('c-dia')}, ${franja}.\nVoy a: ${v('c-objetivo')}.${sel}${calceTxt() ? '\n' + calceTxt() : ''}\n¿Me confirman?`;
  $('[data-pase-ciudad]').textContent = v('c-ciudad');
  const filas = [['Cuándo', `${v('c-dia')} · ${franja.replace('por la ', '')}`], ['Vienes a', v('c-objetivo')]];
  if (llevar) filas.push(['Probador', total() === 1 ? '1 prenda lista' : total() + ' prendas listas']);
  if (calceTxt()) filas.push(['Calce', calceTxt().replace('Mi calce: ', '')]);
  $('[data-pase-datos]').innerHTML = filas.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
  mCita.close(); abrir(mPase);
});
$('[data-pase-volver]').addEventListener('click', () => { mPase.close(); abrir(mCita); });
$('[data-pase-enviar]').addEventListener('click', () => { cerrar(mPase); enviar(msgCita); });
mPase.addEventListener('click', e => { if (e.target === mPase) cerrar(mPase); });

// ---------- Barra ----------
const barra = $('#barra');
const cajon = $('#menu-movil'), btnMenu = $('.barra__menu');
addEventListener('scroll', () => { barra.classList.toggle('solida', scrollY > 48 || !cajon.hidden); }, { passive: true });
barra.classList.toggle('solida', scrollY > 48);

// ---------- Índice: foto anclada a la palabra (escritorio) ----------
const indice = $('#indice'), indiceFoto = $('.indice__foto'), indiceA = $$('a', indice);
const conHover = matchMedia('(hover: hover) and (min-width: 1024px)');
const indiceTarjetas = [
  '<img src="img/caminando.webp" alt="" width="200" height="250" loading="lazy" decoding="async">',
  '<div class="muestrario"><span class="muestrario__etiqueta"><span>BOGA</span><span>LINO 100%</span><span>MUESTRA N.º 02</span></span></div>',
  '<img src="img/trabajo.webp" alt="" width="200" height="250" loading="lazy" decoding="async">',
  '<div class="indice__tarjeta"><span>BOGA</span><span>LINO 100%</span><span>MUESTRA N.º 02</span></div>'
];
const indiceMostrar = a => { const p = $('.indice__palabra', a), n = indice.getBoundingClientRect(), r = p.getBoundingClientRect(); indiceFoto.innerHTML = indiceTarjetas[indiceA.indexOf(a)]; indiceFoto.style.left = r.left - n.left + r.width / 2 + 'px'; indiceFoto.style.top = r.top - n.top - 24 + 'px'; indiceFoto.classList.add('es-visible'); };
const indiceOcultar = () => indiceFoto.classList.remove('es-visible');
indiceA.forEach(a => {
  a.addEventListener('mouseenter', () => conHover.matches && indiceMostrar(a));
  a.addEventListener('mouseleave', () => conHover.matches && indiceOcultar());
  a.addEventListener('focusin', () => conHover.matches && indiceMostrar(a));
});
indice.addEventListener('focusout', e => !indice.contains(e.relatedTarget) && indiceOcultar());

// Cajón ≡ (menos de 1024 px)
function abrirCajon() {
  cajon.hidden = false;
  btnMenu.setAttribute('aria-expanded', 'true');
  btnMenu.setAttribute('aria-label', 'Cerrar menú');
  barra.classList.add('solida');
  cajon.querySelector('a').focus();
}
function cerrarCajon(devolverFoco = true) {
  if (cajon.hidden) return;
  cajon.hidden = true;
  btnMenu.setAttribute('aria-expanded', 'false');
  btnMenu.setAttribute('aria-label', 'Abrir menú');
  barra.classList.toggle('solida', scrollY > 48);
  if (devolverFoco) btnMenu.focus();
}
btnMenu.addEventListener('click', () => (cajon.hidden ? abrirCajon() : cerrarCajon()));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !cajon.hidden) cerrarCajon(); });
document.addEventListener('click', e => { if (!cajon.hidden && !barra.contains(e.target)) cerrarCajon(); });
cajon.addEventListener('click', e => { if (e.target.closest('a')) cerrarCajon(false); });
barra.addEventListener('click', e => { if (e.target.closest('[data-cita], [data-abrir-bolsa]')) cerrarCajon(false); });
barra.addEventListener('focusout', e => { if (!cajon.hidden && e.relatedTarget && !barra.contains(e.relatedTarget)) cerrarCajon(false); });
const escritorio = matchMedia('(min-width: 1024px)');
escritorio.addEventListener('change', e => { if (e.matches) cerrarCajon(false); });

// ---------- Video de portada ----------
const video = $('.portada__video'), pausa = $('.portada__pausa');
const fijar = parar => { document.documentElement.classList.toggle('calma', parar); parar ? video.pause() : video.play().catch(() => {}); pausa.setAttribute('aria-pressed', String(parar)); pausa.setAttribute('aria-label', parar ? 'Reproducir video' : 'Pausar video'); $('[data-icono-pausa]').toggleAttribute('hidden', parar); $('[data-icono-play]').toggleAttribute('hidden', !parar); };
if (quieto.matches) fijar(true);
pausa.addEventListener('click', () => fijar(pausa.getAttribute('aria-pressed') !== 'true'));
quieto.addEventListener?.('change', e => fijar(e.matches));

// ---------- Animaciones de entrada (una sola vez, nada si se pide reducir movimiento) ----------
if (!quieto.matches) {
  document.documentElement.classList.add('animar');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: 0.12 });
    $$('.cabecera, .panel__img, .panel__texto > *, .material, .cita__texto > *, .siguenos__grilla li, .contacto > *').forEach((el, i, todos) => {
      el.classList.add(el.matches('.panel__img, .siguenos__grilla li:has(img)') ? 'cortina' : 'aparece');
      const hermanos = [...el.parentElement.children]; el.style.setProperty('--retraso', `${Math.min(hermanos.indexOf(el), 4) * 60}ms`);
      io.observe(el);
    });
  }
}

// Mano de "En tienda": entrada (sube y se revela) + paralaje al deslizar
const marco = $('.cita__marco'), mano = $('.cita__foto');
if (marco && !quieto.matches) {
  marco.classList.add('entrada');
  if ('IntersectionObserver' in window) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { marco.classList.add('visto'); o.disconnect(); } }), { threshold: 0.18 }).observe(marco.parentElement);
  else marco.classList.add('visto');
  let pend = false;
  const mover = () => { pend = false; if (document.documentElement.classList.contains('calma')) return;
    const r = marco.getBoundingClientRect(), mitad = innerHeight / 2;
    // p va de -1 (marco abajo) a 1 (marco arriba); el paralaje es continuo y suave
    const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - mitad) / (mitad + r.height / 2)));
    mano.style.setProperty('--py', (-p * r.height * 0.09).toFixed(1) + 'px'); };
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(mover); } }, { passive: true });
  addEventListener('resize', mover, { passive: true }); mover();
}

$('#anio').textContent = new Date().getFullYear();
pintar();
