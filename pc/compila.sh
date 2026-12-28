#!/bin/sh
# Arma el instalador de Windows con el juego completo adentro.
# Necesita node, npm, makensis (paquete nsis) y el Electron oficial para Windows:
#   ELECTRON=ruta/electron-vXX-win32-x64.zip sh pc/compila.sh salida.exe
# Junto al instalador deja MochaDinos-Actualizar.exe, que trae solo el juego y va en descargas/ con su version.json.
# Con CARPETA=ruta además deja ahí el programa sin instalar.
set -e
D=$(cd "$(dirname "$0")" && pwd); R=$(dirname "$D"); T=$(mktemp -d); O=${1:-MochaDinos-Instalar.exe}
case $O in /*) ;; *) O=$PWD/$O;; esac
VC=${VC:-$(git -C "$R" rev-list --count HEAD)}; VN=${VN:-2.$VC}; P=$T/p; A=$P/resources/app
mkdir -p "$P"; unzip -q "$ELECTRON" -d "$P"
rm -f "$P/resources/default_app.asar"
find "$P/locales" -name '*.pak' ! -name 'es*.pak' ! -name 'en-US.pak' -delete
mkdir -p "$A/juego"; cp "$D/principal.js" "$D/puente.js" "$D/red.js" "$A/"
sed "s/\"0.0.0\"/\"$VN.0\"/" "$D/package.json" > "$A/package.json"
cp -r "$R/index.html" "$R/estilo.css" "$R/manifest.json" "$R/src" "$R/licencias" "$A/juego/"
mv "$P/electron.exe" "$P/MochaDinos.exe"
(cd "$T" && npm init -y >/dev/null && npm i --silent --no-audit --no-fund resedit@3.1.1)
cp "$D/marca.mjs" "$T/"; node "$T/marca.mjs" "$P/MochaDinos.exe" "$D/icono.ico" "$VN"
makensis -V2 -DSALIDA="$O" -DCARPETA="$P" -DVERSION="$VN" -DICONO="$D/icono.ico" "$D/instalador.nsi"
U=$(dirname "$O")/MochaDinos-Actualizar.exe
makensis -V2 -DSOLOJUEGO -DSALIDA="$U" -DCARPETA="$P" -DVERSION="$VN" -DICONO="$D/icono.ico" "$D/instalador.nsi"
if [ -n "$CARPETA" ]; then mkdir -p "$CARPETA"; cp -r "$P/." "$CARPETA/"; fi
rm -rf "$T"; echo "OK $O versión $VN"
