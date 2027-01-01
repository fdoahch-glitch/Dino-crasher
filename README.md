# Mocha Dinos

Juego de pelea lateral 2D con dinos chilenos. Se juega en horizontal, en el celular o en el computador. No necesita instalación, internet ni librerías. El arte y la música se generan por código; los efectos de sonido son grabaciones CC0.

## Cómo probarlo
1. Abre `index.html` con Chrome (o la página jugable).
2. Toca **Jugar**, mira el inicio (o **Omitir**), elige un dino y presiona **¡Pelear!**.
3. Prueba **Golpe, Fuerte** para subir con el enemigo y sigue pegando en el aire.

## Controles
| Acción | Táctil | Teclado y mouse | Mando (nombres de Xbox) |
|---|---|---|---|
| Caminar / correr | palanca a medias / a fondo | WASD o flechas / Shift o doble toque | palanca / RB |
| Golpe / Fuerte | botones | J o clic izquierdo / K o clic derecho | X / Y |
| Salto | botón | Espacio | A |
| Escudo | mantener | L | LT |
| Voltereta | Escudo en movimiento | E | B o palanca derecha |
| Agarrar, lanzar y Fuerza de la Zona | Botón que aparece junto a los demás | G | Apretar la palanca derecha |
| ¡Contra! | Escudo justo a tiempo | L | LT |
| Magia | toque: proyectil; + Golpe: área; + Salto: vuelo | I o clic de la rueda | RT |
| Poder chistoso | ★ | Q | LB o R3 |
| Usar / cambiar objeto | botones | U / O o girar la rueda | cruceta |
| Burla | | T | cruceta |
| Pausa | II | Enter o Esc | Start |

En **Opciones, Controles** se cambian las teclas y los botones. Reconoce mandos de Xbox, PlayStation, Nintendo Switch y genéricos, y muestra los botones del que se esté usando.

Hasta 4 jugadores en el mismo aparato, conectando mandos.

## Jugar en la misma Wi-Fi
Hasta 5 jugadores, cada uno en su equipo (app de Android o programa de Windows, mezclados). No usa internet ni códigos.
- «Jugar en Wi-Fi», «Crear sala»: los demás la ven en su lista y entran. Quien la crea elige la etapa.
- Cada uno juega con sus propios dinos desbloqueados y su propio nivel, y lo que gana queda guardado en su equipo.
- Una sala nueva parte en la etapa que todos ya abrieron y avanza de a una. Quien gana una etapa que todavía no le tocaba en su historia se lleva la experiencia, pero no se la salta en su avance.
- «Recuperar sala anterior»: la levanta cualquiera de los que estaban, en la parte donde quedaron. Los que ya eran de la sala entran directo; alguien nuevo pide permiso y lo acepta cualquiera de los que están adentro.
- Todos deben tener la misma versión del juego.
- Por dentro: `src/red.js`. El equipo que crea la sala lleva la pelea y manda los cambios unas 30 veces por segundo (cerca de 50 KB por segundo a cada uno). La conexión está en `pc/red.js` y `android/.../Red.java`, que hablan igual: puertos 47610 a 47612 TCP, y 47610 y 47619 UDP. Los dibujos de efectos van por nombre en `DIB`: un efecto nuevo con su propio dibujo debe agregarse ahí para que los demás lo vean.

## Calidad de imagen
En **Opciones** se ajusta la calidad de imagen. En Windows y Android se conservan los niveles actuales. En Linux hay tres niveles independientes (Baja, Media y Alta) y un selector de resolución de ventana; 4K es una resolución, no un nivel de calidad. El contenido y los dibujos son iguales en todos; cambian la nitidez y la cantidad de luces y partículas. En automático, el juego mide el equipo la primera vez y, si una pelea va lenta, baja un nivel. Los cuadros por segundo pueden ser 60, 90, 120, 144 o sin límite: el mundo avanza siempre a 60 pasos por segundo, así que la velocidad del juego no cambia. Los menús, los minijuegos y las escenas van a 60.

## Un solo juego, dos versiones
Android y Windows usan el mismo `index.html` y la misma carpeta `src/`. Lo propio de cada uno está en `android/` y `pc/`. Las dos se actualizan solas: al abrir, el juego mira `descargas/version.json`, baja lo nuevo, comprueba su huella y lo abre desde la portada, sin perder la partida ni cortar una pelea. En Android se bajan solo los archivos del juego (`MochaDinos-Juego.zip`), firmados con la llave de la app, y no hay que instalar nada; si una versión no logra abrir dos veces, vuelve la anterior. Solo cuando cambia algo de `android/` hay que instalar la app completa (número `NUCLEO` en `pc/version.sh`). En Opciones queda el botón **Actualizar**. El repositorio tiene que ser público para que funcione.

En `descargas/` están la app de Android, `MochaDinos-Actualizar.exe` (cambia solo el juego de un programa ya instalado) y `version.json`, que se rehace con `sh pc/version.sh 2.N` (también arma y firma el zip del juego). El instalador completo de Windows pesa 105 MB, más de lo que GitHub acepta en el repositorio, y se entrega aparte.

## Programa de Windows
`pc/` tiene el programa: abre el juego en su propia ventana, sin navegador ni internet. F11 o Alt+Enter cambian entre ventana y pantalla completa. Se arma en Linux con `ELECTRON=ruta/electron-win32-x64.zip sh pc/compila.sh salida.exe` y se prueba en Windows con el flujo `.github/workflows/windows.yml`. El instalador no pide permisos de administrador, no está firmado y no toca la partida, que vive en `%APPDATA%\MochaDinos`.

## App de Android
`android/` tiene la app: muestra el juego completo sin internet, en horizontal y a pantalla completa. Se arma con `sh android/compila.sh salida.apk` (los datos que necesita están al inicio del archivo). La última versión compilada está en `descargas/MochaDinos.apk`. Pide Android 8 o más nuevo, con Android System WebView 99 o superior.

## Contenido
36 etapas divididas en 245 partes y repartidas por las 16 regiones de Chile y la Antártica, en orden de Arica al sur, 201 jaulas con aldeanos, 21 jefes con entrada propia, 9 escenarios gigantes que se mueven, 8 animales para montar, 7 poderes chistosos, 31 personajes, 70 armas, 27 mascotas, 7 tiendas, 5 arenas, 3 minijuegos, 15 logros, 4 niveles de dificultad, 6 clases de animales que reaccionan, inicio animado e historia completa.

## Duración
Medida con `tests/robot.js` de corrido, con un solo dino: cerca de 5 horas y 50 minutos de pelea, sin contar menús, tiendas, escenas ni repeticiones. No está medida con personas.

## Diferencias con el informe
- **No hay juego en línea**: requiere un servidor. Los varios jugadores son en el mismo aparato.
- **Dificultad**: Fácil, Normal y Difícil se eligen en el mapa o en la pausa cuando se quiera; Terrible se abre al terminar la historia, como el modo Insane del original. En Difícil y Terrible los enemigos atacan en patota, esquivan más, a veces aguantan un golpe y pegan más si llegas con mucho nivel de ventaja (`ponDif` en `src/mundo.js`). Desde Normal, la vida de enemigos y jefes tiene un mínimo según la fuerza del dino, para que nadie caiga de un golpe (`aguante` en `src/enemigos.js`).
- **Modo Terrible**: los enemigos tienen 10 veces más vida (2 o 3 veces en los cinco jefes más largos) y pegan 4 veces más fuerte, no 10, para que se pueda terminar.
- La vida de los jefes es la del informe, pero tu daño contra ellos baja según tu nivel, para que la pelea no dure segundos.

## Archivos
- `src/art.js`, `rig.js`, `personajes.js`, `fondos.js`, `dibujo.js`: arte.
- `src/ambiente.js`: tono, rayos de luz y reflejos propios de cada escenario.
- `src/regiones.js`: escenarios del norte y la Antártica (tamarugal, quebrada, salar, altiplano). `src/clima.js`: calor, arena, camanchaca, lluvia, truenos y nieve, que llegan de a poco. Las letras del clima se explican en `src/capitulos.js`; solo el viento (v), el hielo (h) y la gravedad (e) afectan la pelea.
- `src/datos.js`: armas, mascotas, etapas, historia y chistes. `src/capitulos.js`: partes, regiones, jaulas y gemas. Aquí se ajusta casi todo.
- `src/combate.js`, `enemigos.js`, `jefes.js`, `poderes.js`, `mundo.js`: combate, enemigos y poderes.
- `src/vida.js`: aldeanos que responden, animales y sus regalos.
- `src/entradas.js`: entradas de los jefes, carteles y huellas. `src/monturas.js`: animales para montar. `src/encierros.js`: qué animal tiene cada mundo, por qué está ahí y qué lo encierra. `src/plataformas.js`: tramos sobre algo gigante que se mueve. `src/sucesos.js`: rescates, rodeos y peleas con trampas.
- `src/miedos.js`: el miedo de cada jefe, el objeto que aparece para lanzárselo y los rumores, que solo salen en Fácil.
- `src/secciones.js`: sucesos de cada parte y color. `src/mapa.js`: las dos vistas del mapa. `src/cine.js`: inicio animado y escenas.
- `src/fuerzas.js`: la Fuerza de la Zona de cada mundo, agarrar y lanzar, las seis mezclas y los enemigos que salen de sorpresa. `src/estragos.js`: lo que cada jefe le hace al lugar a media vida.
- `src/loco.js`: Cuento Loco, ocho peleas al azar con 18 poderes para combinar y 15 locuras.
- `src/cuentos.js`: los cuentos de Fernando, que se abren al terminar el juego: el narrador, lo que cada frase cambia y las pantallas de los libros. `src/cuentos-texto.js`: las tres historias, sus capítulos y giros. `src/cuentos-arte.js`: sus lugares, enemigos, jefes y premios.
- `src/portada.js`: Mi Perfil, Historia y los dibujos de la portada. `src/mitos.js`: 18 leyendas de Chile que se abren al avanzar.
- `src/calidad.js`: niveles de calidad, cuadros por segundo, luces y sombras. `src/camara.js`: corre la vista para que los botones táctiles no tapen la pelea. `src/programa.js`: actualizar, pantalla completa y lo propio de cada versión.
- `src/ui.js`, `minijuegos.js`, `entrada.js`, `audio.js`, `sonidos.js`, `principal.js`: menús, controles, sonido y arranque.

## Pruebas (requieren Playwright)
- `node tests/red.js`: cinco juegos en la misma red (crear, entrar, aceptar, cortes, avance, recuperar). `node tests/copia.js [de] [a]`: lo que ve un invitado es igual a lo que ve quien lleva la pelea.
- `node tests/prueba.js`: menús, toques, pelea y pantalla girada.
- `node tests/vida.js`: aldeanos y animales. `node tests/dificultad.js`: niveles de dificultad. `node tests/camara.js`: botones táctiles que no tapan la pelea.
- `node tests/epico.js`: entradas de jefes, monturas, tramos móviles, rescates y partidas viejas.
- `node tests/mecanicas.js [fuerzas|jefes|loco|poderes]`: fuerzas, sorpresas, lugares que cambian y Cuento Loco.
- `node tests/cuentos.js`: textos, efectos, candado y premios de los cuentos. `CUENTO=queso node tests/robot.js` (o `micro`, `sueno`) juega uno entero y mide cuánto dura.
- `node tests/miedos.js`: miedos de los 24 jefes y pistas.
- `SEGUIDO=1 node tests/robot.js 0 35`: un robot juega todas las etapas y mide la duración.
- `node tests/cuadros.js`: más cuadros por segundo sin cambiar la velocidad del juego. `node tests/inicio.js`: el inicio solo se omite con su botón.
- `node tests/paginas.js`: las páginas del Libro esperan a que se toque Seguir.
- `sh tests/nombres.sh`: busca nombres repetidos entre archivos.

Tipografías Lilita One y Baloo 2, con licencia libre SIL OFL. Sonidos y código de terceros: ver `licencias/`.
