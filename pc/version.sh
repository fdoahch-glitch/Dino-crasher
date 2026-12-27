#!/bin/sh
# Escribe descargas/version.json, que es lo que lee el botón Actualizar. Uso: sh pc/version.sh 2.16
set -e
cd "$(dirname "$0")/../descargas"; E=MochaDinos-Actualizar.exe
printf '{"version":"%s","apk":"MochaDinos.apk","exe":"%s","peso":%s,"sha256":"%s"}\n' "$1" $E "$(wc -c < $E | tr -d ' ')" "$(sha256sum $E | cut -d' ' -f1)" > version.json
cat version.json
