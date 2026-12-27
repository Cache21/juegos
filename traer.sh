#!/bin/bash
# Trae la última versión de cada juego desde Game Vibes: ./traer.sh
cd "$(dirname "$0")" && for j in ret hit-o-miss; do mkdir -p $j && cp ~/Games/vibes/$j/{index.html,icon.svg} $j/ && node ~/Games/vibes/$j/check.js | head -1; done
~/Games/vibes/inta/publicar.sh inta # sin los comentarios, que tienen las fuentes
