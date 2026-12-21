// Arnés de pruebas: un iframe nuevo por prueba, en serie, sin dependencias.
(function () {
  const registro = [];

  window.prueba = function (grupo, nombre, opciones, fn) {
    registro.push({ grupo, nombre, opciones: opciones || {}, fn });
  };

  window.afirmar = function (cond, msg) {
    if (!cond) throw new Error(msg || 'afirmación falsa');
  };
  window.igual = function (real, esperado, msg) {
    if (real !== esperado) {
      throw new Error((msg ? msg + ': ' : '') + 'esperado ' + JSON.stringify(esperado) + ', real ' + JSON.stringify(real));
    }
  };
  window.cerca = function (real, esperado, tol, msg) {
    if (!(Math.abs(real - esperado) <= tol)) {
      throw new Error((msg ? msg + ': ' : '') + 'esperado ' + esperado + ' ±' + tol + ', real ' + real);
    }
  };

  const esperar = ms => new Promise(r => setTimeout(r, ms));

  function crearCtx(iframe) {
    const win = iframe.contentWindow, doc = iframe.contentDocument;
    const el = x => (typeof x === 'string' ? doc.querySelector(x) : x);
    return {
      doc, win,
      $: sel => doc.querySelector(sel),
      $$: sel => Array.from(doc.querySelectorAll(sel)),
      css(x, prop, pseudo) {
        const e = el(x);
        if (!e) throw new Error('css: no existe ' + x);
        return win.getComputedStyle(e, pseudo || null).getPropertyValue(prop);
      },
      caja(x) {
        const e = el(x);
        if (!e) throw new Error('caja: no existe ' + x);
        return e.getBoundingClientRect();
      },
      esperar,
      reglas(texto) {
        const out = [];
        const recorrer = lista => {
          for (const r of lista) {
            // Regla de grupo (@media, @supports, @keyframes) o normal: se guarda entera si contiene el texto.
            if (r.cssText.includes(texto)) out.push(r.cssText);
            // Y se entra en sus hijas, por si solo coinciden ellas.
            if (r.cssRules && r.cssRules.length) recorrer(r.cssRules);
          }
        };
        for (const h of Array.from(doc.styleSheets)) {
          try { recorrer(h.cssRules); } catch (e) { /* hoja de otro origen */ }
        }
        return out;
      },
      capturarOpen() {
        const llamadas = [];
        win.open = function () { llamadas.push(Array.from(arguments)); return null; };
        return llamadas;
      },
      anchoIframe(px) { iframe.style.width = px + 'px'; }
    };
  }

  const LIMITE_MS = 10000;

  async function ejecutar(t) {
    const o = t.opciones;
    const ancho = o.ancho || 390;
    const alto = o.alto || (ancho < 1024 ? 844 : 900);
    localStorage.removeItem('boga-seleccion');
    localStorage.removeItem('boga-calce');
    if (o.almacen) {
      for (const k of Object.keys(o.almacen)) localStorage.setItem(k, o.almacen[k]);
    }
    const iframe = document.createElement('iframe');
    iframe.style.width = ancho + 'px';
    iframe.style.height = alto + 'px';
    document.getElementById('escenario').appendChild(iframe);
    let temporizador;
    const limite = new Promise((_, mal) => {
      temporizador = setTimeout(() => mal(new Error('tiempo agotado (' + LIMITE_MS + ' ms)')), LIMITE_MS);
    });
    const trabajo = (async () => {
      let respaldo;
      await new Promise(ok => {
        iframe.addEventListener('load', ok, { once: true });
        respaldo = setTimeout(ok, 5000); // respaldo: recursos externos (fuentes) pueden retrasar 'load'
        iframe.src = '../index.html' + (o.hash || '');
      });
      clearTimeout(respaldo);
      // Limitación: los errores de JS de la carga inicial (antes de 'load') no se pueden
      // capturar de forma fiable desde fuera. Se capturan los que ocurren desde 'load' en adelante
      // (espera de 400 ms y la propia fn).
      const errores = [];
      const win = iframe.contentWindow;
      win.addEventListener('error', e => errores.push(e.message || String(e.error)));
      win.addEventListener('unhandledrejection', e => errores.push('promesa rechazada: ' + (e.reason && e.reason.message || e.reason)));
      await esperar(400);
      await t.fn(crearCtx(iframe));
      if (errores.length) throw new Error('errores de JS en la página: ' + errores.join(' | '));
    })();
    try {
      await Promise.race([trabajo, limite]);
    } finally {
      clearTimeout(temporizador);
      trabajo.catch(() => {});
      iframe.remove();
      localStorage.removeItem('boga-seleccion');
      localStorage.removeItem('boga-calce');
    }
  }

  async function correr() {
    const solo = new URLSearchParams(location.search).get('solo');
    const lista = solo ? registro.filter(t => t.grupo === solo) : registro;
    const ol = document.getElementById('resultados');
    let fallas = 0;
    for (const t of lista) {
      const li = document.createElement('li');
      try {
        await ejecutar(t);
        li.className = 'ok';
        li.textContent = t.nombre;
      } catch (e) {
        fallas++;
        li.className = 'falla';
        li.textContent = '[' + t.grupo + '] ' + t.nombre + ' — ' + (e && e.message ? e.message : e);
      }
      ol.appendChild(li);
    }
    document.body.dataset.resumen = lista.length === 0 ? 'FALLA 0/0 (SIN PRUEBAS)' : fallas ? 'FALLA ' + fallas + '/' + lista.length : 'OK ' + lista.length + '/' + lista.length;
  }

  window.addEventListener('load', () => { correr(); });
})();
