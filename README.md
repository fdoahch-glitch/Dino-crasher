# Mocha Dinos

Juego de pelea lateral 2D con dinos chilenos. Se juega en horizontal, en el celular o en el computador. No necesita instalación, internet ni librerías: todo el arte, la música y los sonidos se generan por código.

## Cómo probarlo
1. Abre `index.html` con Chrome (o la página jugable).
2. Toca **Jugar**, elige un dino y presiona **¡Pelear!** en la primera etapa.
3. Vence a los raptores con **Golpe** tres veces y luego **Fuerte**.

## Controles
| Acción | Táctil | Teclado | Mando |
|---|---|---|---|
| Moverse | palanca | flechas o WASD | palanca |
| Golpe / Fuerte | botones | J / K | X / Y |
| Salto | botón | Espacio | A |
| Escudo | mantener | L | LT |
| Magia | toque: proyectil; mantener + Golpe: área; + Salto: vuelo | I | RT |
| Usar / cambiar objeto | botones | U / O | B / LB |
| Pausa | II | Enter o Esc | Start |

Hasta 4 jugadores en el mismo aparato, conectando mandos.

## Contenido
36 etapas en 9 mundos, 21 jefes, 31 personajes (5 héroes chilenos y 26 por desbloquear), 70 armas, 27 mascotas, 7 tiendas, 5 arenas, 3 minijuegos, 14 logros, Modo Terrible e historia completa.

## Diferencias con el informe
- **No hay juego en línea**: requiere un servidor. Los varios jugadores son en el mismo aparato.
- **Modo Terrible**: los enemigos tienen 10 veces más vida (2 o 3 veces en los cinco jefes más largos) y pegan 4 veces más fuerte, no 10, para que se pueda terminar.
- La vida de los jefes es la del informe, pero tu daño contra ellos baja según tu nivel, para que la pelea no dure segundos.
- La historia dura menos que las 7 horas del original.

## Archivos
- `src/art.js`, `rig.js`, `personajes.js`, `fondos.js`, `dibujo.js`: arte.
- `src/datos.js`: armas, mascotas, etapas, historia y chistes. Aquí se ajusta casi todo.
- `src/mundo.js`, `jefes.js`: combate y jefes.
- `src/ui.js`, `minijuegos.js`, `entrada.js`, `audio.js`, `principal.js`: menús, controles, sonido y arranque.

## Pruebas (requieren Playwright)
- `node tests/prueba.js`: menús, toques, pelea y pantalla girada.
- `node tests/robot.js 0 35`: un robot juega todas las etapas.

Tipografías Lilita One y Baloo 2, con licencia libre SIL OFL (`licencias/`).
