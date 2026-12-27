#!/bin/sh
# Une los archivos en el orden de carga y busca nombres repetidos o errores de sintaxis.
cd "$(dirname "$0")/.." && for f in $(grep -o 'src/[a-z]*\.js' index.html); do cat "$f"; echo; done > /tmp/mocha_todo.js && node --check /tmp/mocha_todo.js && echo "OK nombres"
