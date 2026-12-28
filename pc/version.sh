#!/bin/sh
# Escribe descargas/version.json, que es lo que lee el botón Actualizar. Uso: sh pc/version.sh 2.16
set -e
cd "$(dirname "$0")/../descargas"; E=MochaDinos-Actualizar.exe; A=MochaDinos.apk
peso() { wc -c < "$1" | tr -d ' '; }; huella() { sha256sum "$1" | cut -d' ' -f1; }
printf '{"version":"%s","exe":"%s","peso":%s,"sha256":"%s","apk":"%s","pesoApk":%s,"shaApk":"%s"}\n' "$1" $E "$(peso $E)" "$(huella $E)" $A "$(peso $A)" "$(huella $A)" > version.json
cat version.json
