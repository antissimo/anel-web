#!/usr/bin/env bash
# Javlja Bingu (i ostalim IndexNow tražilicama) da su stranice nove/promijenjene.
# Pokreni nakon svakog deploya na produkcijsku domenu: ./scripts/indexnow.sh
set -euo pipefail
KEY="ce5fcd246ab7bc578c87e813d73d9bfc"
HOST="www.anelservis.hr"
curl -sS -o /dev/null -w "IndexNow HTTP %{http_code}\n" -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" \
  --data @- <<JSON
{
  "host": "$HOST",
  "key": "$KEY",
  "keyLocation": "https://$HOST/$KEY.txt",
  "urlList": [
    "https://$HOST/",
    "https://$HOST/usluge",
    "https://$HOST/peugeot-servis-split",
    "https://$HOST/citroen-servis-split",
    "https://$HOST/en"
  ]
}
JSON
