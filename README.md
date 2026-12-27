# Mocha Dinos

Juego de pelea lateral 2D con dinos chilenos. Se juega en horizontal, en el celular o en el computador. No necesita instalación, internet ni librerías. El arte y la música se generan por código; los efectos de sonido son grabaciones CC0.

## Cómo probarlo
1. Abre `index.html` con Chrome (o la página jugable).
2. Toca **Jugar**, mira el inicio (o **Saltar**), elige un dino y presiona **¡Pelear!**.
3. Prueba **Golpe, Fuerte** para subir con el enemigo y sigue pegando en el aire.

## Controles
| Acción | Táctil | Teclado | Mando Xbox |
|---|---|---|---|
| Caminar / correr | palanca a medias / a fondo | WASD o flechas / Shift o doble toque | palanca / RB |
| Golpe / Fuerte | botones | J / K | X / Y |
| Salto | botón | Espacio | A |
| Escudo | mantener | L | LT |
| Voltereta | Escudo en movimiento | E | B o palanca derecha |
| ¡Contra! | Escudo justo a tiempo | L | LT |
| Magia | toque: proyectil; + Golpe: área; + Salto: vuelo | I | RT |
| Poder chistoso | ★ | Q | LB o R3 |
| Usar / cambiar objeto | botones | U / O | cruceta |
| Burla | | T | cruceta |
| Pausa | II | Enter o Esc | Start |

Hasta 4 jugadores en el mismo aparato, conectando mandos.

## App de Android
`android/` tiene la app: muestra el juego completo sin internet, en horizontal y a pantalla completa. Se arma con `sh android/compila.sh salida.apk` (los datos que necesita están al inicio del archivo). La última versión compilada está en `descargas/MochaDinos.apk`. Pide Android 8 o más nuevo, con Android System WebView 99 o superior.

## Contenido
36 etapas divididas en 245 partes y repartidas por las 16 regiones de Chile, 201 jaulas con aldeanos, 21 jefes con entrada propia, 9 escenarios gigantes que se mueven, 8 animales para montar, 7 poderes chistosos, 31 personajes, 70 armas, 27 mascotas, 7 tiendas, 5 arenas, 3 minijuegos, 15 logros, 4 niveles de dificultad, 6 clases de animales que reaccionan, inicio animado e historia completa.

## Duración
Medida con `tests/robot.js` de corrido, con un solo dino: cerca de 5 horas y 50 minutos de pelea, sin contar menús, tiendas, escenas ni repeticiones. No está medida con personas.

## Diferencias con el informe
- **No hay juego en línea**: requiere un servidor. Los varios jugadores son en el mismo aparato.
- **Dificultad**: Fácil, Normal y Difícil se eligen en el mapa o en la pausa cuando se quiera; Terrible se abre al terminar la historia, como el modo Insane del original.
- **Modo Terrible**: los enemigos tienen 10 veces más vida (2 o 3 veces en los cinco jefes más largos) y pegan 4 veces más fuerte, no 10, para que se pueda terminar.
- La vida de los jefes es la del informe, pero tu daño contra ellos baja según tu nivel, para que la pelea no dure segundos.

## Archivos
- `src/art.js`, `rig.js`, `personajes.js`, `fondos.js`, `dibujo.js`: arte.
- `src/datos.js`: armas, mascotas, etapas, historia y chistes. `src/capitulos.js`: partes, regiones, jaulas y gemas. Aquí se ajusta casi todo.
- `src/combate.js`, `enemigos.js`, `jefes.js`, `poderes.js`, `mundo.js`: combate, enemigos y poderes.
- `src/vida.js`: aldeanos que responden, animales y sus regalos.
- `src/entradas.js`: entradas de los jefes, carteles y huellas. `src/monturas.js`: animales para montar. `src/encierros.js`: qué animal tiene cada mundo, por qué está ahí y qué lo encierra. `src/plataformas.js`: tramos sobre algo gigante que se mueve. `src/sucesos.js`: rescates, rodeos y peleas con trampas.
- `src/miedos.js`: el miedo de cada jefe, el objeto que aparece para lanzárselo y los rumores, que solo salen en Fácil.
- `src/secciones.js`: sucesos de cada parte, color y clima. `src/mapa.js`: las dos vistas del mapa. `src/cine.js`: inicio animado y escenas.
- `src/ui.js`, `minijuegos.js`, `entrada.js`, `audio.js`, `sonidos.js`, `principal.js`: menús, controles, sonido y arranque.

## Pruebas (requieren Playwright)
- `node tests/prueba.js`: menús, toques, pelea y pantalla girada.
- `node tests/vida.js`: aldeanos y animales. `node tests/dificultad.js`: niveles de dificultad.
- `node tests/epico.js`: entradas de jefes, monturas, tramos móviles, rescates y partidas viejas.
- `node tests/miedos.js`: miedos de los 21 jefes y pistas.
- `SEGUIDO=1 node tests/robot.js 0 35`: un robot juega todas las etapas y mide la duración.
- `sh tests/nombres.sh`: busca nombres repetidos entre archivos.

Tipografías Lilita One y Baloo 2, con licencia libre SIL OFL. Sonidos y código de terceros: ver `licencias/`.
