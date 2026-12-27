#!/bin/sh
# Arma el APK de Android con el juego completo adentro.
# Necesita Java, ANDROID_HOME con build-tools 35.0.0 y platforms/android-35, y la llave de firma:
#   LLAVE=ruta/mocha.jks CLAVE=ruta/clave.txt sh android/compila.sh salida.apk
# La llave no va en el repositorio. Sin la misma llave, Android no deja actualizar la app encima de la anterior.
set -e
D=$(cd "$(dirname "$0")" && pwd); R=$(dirname "$D"); T=$(mktemp -d); O=${1:-MochaDinos.apk}
B=$ANDROID_HOME/build-tools/35.0.0; P=$ANDROID_HOME/platforms/android-35/android.jar
VC=${VC:-$(git -C "$R" rev-list --count HEAD)}; VN=${VN:-2.$VC}
mkdir -p "$T/assets/juego" "$T/c" "$T/dex"
cp -r "$R/index.html" "$R/estilo.css" "$R/manifest.json" "$R/src" "$R/licencias" "$T/assets/juego/"
"$B/aapt2" compile --dir "$D/res" -o "$T/res.zip"
"$B/aapt2" link -o "$T/a.apk" -I "$P" --manifest "$D/AndroidManifest.xml" -A "$T/assets" --min-sdk-version 26 --target-sdk-version 35 --version-code "$VC" --version-name "$VN" "$T/res.zip"
javac -nowarn --release 11 -cp "$P" -d "$T/c" $(find "$D/java" -name '*.java')
"$B/d8" --release --min-api 26 --lib "$P" --output "$T/dex" $(find "$T/c" -name '*.class')
(cd "$T/dex" && zip -q "$T/a.apk" classes.dex)
"$B/zipalign" -f -p 4 "$T/a.apk" "$T/b.apk"
"$B/apksigner" sign --ks "$LLAVE" --ks-pass "file:$CLAVE" --out "$O" "$T/b.apk"
"$B/apksigner" verify "$O"; rm -rf "$T" "$O.idsig"; echo "OK $O versión $VN ($VC)"
