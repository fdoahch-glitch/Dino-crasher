#!/bin/sh
# Arma el juego que se baja solo y escribe descargas/version.json, que es lo que lee el juego para actualizarse.
#   LLAVE=ruta/mocha.jks CLAVE=ruta/clave.txt sh pc/version.sh 2.28
# NUCLEO es la primera app de Android capaz de abrir este juego sin instalar otra. Subirlo solo si cambia algo de android/.
set -e
NUCLEO=28; V=$1; R=$(cd "$(dirname "$0")/.." && pwd); T=$(mktemp -d); cd "$R/descargas"
E=MochaDinos-Actualizar.exe; A=MochaDinos.apk; J=MochaDinos-Juego.zip
cp -r "$R/index.html" "$R/estilo.css" "$R/manifest.json" "$R/src" "$R/licencias" "$T/"; echo "$V" > "$T/version.txt"
rm -f $J; (cd "$T" && zip -qr9X "$R/descargas/$J" .); rm -rf "$T"
F=$(java "$R/android/Firma.java" $J 2>/dev/null); test -n "$F"
peso() { wc -c < "$1" | tr -d ' '; }; huella() { sha256sum "$1" | cut -d' ' -f1; }
printf '{"version":"%s","exe":"%s","peso":%s,"sha256":"%s","apk":"%s","pesoApk":%s,"shaApk":"%s","nucleo":%s,"juego":"%s","pesoJuego":%s,"shaJuego":"%s","firma":"%s"}\n' "$V" $E "$(peso $E)" "$(huella $E)" $A "$(peso $A)" "$(huella $A)" $NUCLEO $J "$(peso $J)" "$(huella $J)" "$F" > version.json
cat version.json
