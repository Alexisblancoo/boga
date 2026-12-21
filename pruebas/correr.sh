#!/bin/bash
# Uso: [PUERTO=8766] bash pruebas/correr.sh [grupo]
# Cada copia del repo (worktree) usa su propio PUERTO; por defecto 8765.
PUERTO="${PUERTO:-8765}"
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
if ! curl -s "localhost:$PUERTO" >/dev/null; then
  (cd "$RAIZ" && python -m http.server "$PUERTO" >/dev/null 2>&1 &)
  sleep 2
fi
SALIDA="$("/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --virtual-time-budget=600000 --dump-dom "http://localhost:$PUERTO/pruebas/?solo=$1" 2>/dev/null)"
RESUMEN="$(printf '%s' "$SALIDA" | grep -o 'data-resumen="[^"]*"' | head -1 | sed 's/^data-resumen="//; s/"$//')"
echo "${RESUMEN:-SIN RESUMEN}"
printf '%s' "$SALIDA" | grep -o '<li class="falla">[^<]*' | sed 's/^<li class="falla">//; s/&amp;/\&/g; s/&lt;/</g; s/&gt;/>/g; s/&quot;/"/g'
case "$RESUMEN" in OK*) exit 0 ;; *) exit 1 ;; esac
