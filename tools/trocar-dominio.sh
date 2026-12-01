#!/usr/bin/env bash
# Troca o endereço provisório (GitHub Pages) pelo domínio real de um site.
# Uso:  tools/trocar-dominio.sh <pasta> <https://www.dominio.com.br> [--indexar]
#   --indexar  remove o <meta name="robots" content="noindex"> das páginas (use só no lançamento).
# Exemplo: tools/trocar-dominio.sh joao-e-maria https://www.joaoemariakids.com.br
set -euo pipefail
pasta="${1:?informe a pasta do site}"; dominio="${2:?informe o domínio com https://}"; flag="${3:-}"
dominio="${dominio%/}"
cd "$(dirname "$0")/.."
[ -d "$pasta" ] || { echo "Pasta não encontrada: $pasta" >&2; exit 1; }
antigo="https://barbosamuel.github.io/SamoriaHomolog/${pasta}"
arquivos=$(find "$pasta" -maxdepth 1 \( -name '*.html' -o -name 'sitemap.xml' -o -name 'robots.txt' \))
for f in $arquivos; do sed -i "s|${antigo}|${dominio}|g" "$f"; done
if [ "$flag" = "--indexar" ]; then
  for f in $arquivos; do
    [ "$(basename "$f")" = "404.html" ] && continue
    sed -i '/<meta name="robots" content="noindex">/d' "$f"
  done
  echo "noindex removido (exceto 404.html)."
fi
echo "Feito. Confira: grep -rn 'github.io' ${pasta} | head"
