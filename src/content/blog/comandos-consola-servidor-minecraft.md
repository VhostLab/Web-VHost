---
title: "Comandos de consola en Minecraft: OP, gamemode y más"
description: "Usa la consola del panel de Vhost para dar OP, cambiar el modo de juego, banear y guardar el mundo con los comandos de Minecraft que de verdad se usan."
pubDate: 2026-12-21
updatedDate: 2026-12-21
author: "Equipo de Vhost"
game: "Minecraft"
category: "Administración"
cover: "../../images/blog/portadas/comandos-consola-servidor-minecraft.webp"
level: "Principiante"
summary:
  - "La consola está en la pestaña Console del panel; los comandos se escriben sin la barra / delante."
  - "op <jugador> da permisos de administrador; deop <jugador> los quita."
  - "Cada comando responde en la propia consola con un mensaje System chat, así sabes si ha funcionado."
  - "Para parar el servidor, mejor el botón rojo del panel que el comando stop: hace lo mismo y no hay erratas posibles."
faqs:
  - question: "¿Cómo me doy OP en mi servidor de Minecraft?"
    answer: "Entra en la pestaña Console del panel y escribe op seguido de tu nombre de jugador, por ejemplo op Steve, sin barra delante. La consola responde Made Steve a server operator. A partir de ese momento puedes usar comandos de administrador dentro del juego."
  - question: "¿Hay que poner la barra / en la consola?"
    answer: "No. Dentro del juego los comandos empiezan por /, pero en la consola del servidor se escriben sin ella: gamemode creative Steve, no /gamemode creative Steve."
  - question: "¿Puedo usar la consola con el servidor apagado?"
    answer: "No. Los comandos los ejecuta el propio servidor, así que tiene que estar encendido. Con el servidor parado, la consola solo muestra el registro del último arranque."
  - question: "¿Qué diferencia hay entre kick y ban?"
    answer: "kick echa al jugador en ese momento, pero puede volver a entrar. ban lo echa y le impide volver hasta que lo desbanees con pardon. Para errores puntuales usa kick; para alguien que no quieres ver más, ban."
---

Los comandos de un servidor de Minecraft se escriben en la **consola**, sin la
barra `/` delante: `op Steve` da permisos de administrador, `gamemode creative
Steve` cambia el modo de juego y `save-all` guarda el mundo. En el panel de
Vhost la consola está en la pestaña **Console** y solo ejecuta comandos con el
servidor encendido.

Todo lo que escribas ahí lo ejecuta el servidor con permisos totales, así que
conviene saber qué hace cada comando antes de pulsar Intro.

![Pestaña Console del panel con el uso de CPU, memoria y disco arriba, el registro del arranque y las respuestas a los comandos whitelist add Steve y op Steve](../../images/blog/panel/consola-comandos.webp)

Arriba tienes tres contadores en directo: **CPU**, **memoria** (con el máximo
de tu plan) y **disco**. Debajo, el registro del servidor con pestañas que lo
filtran por tipo de mensaje (**View All**, **Info** y, cuando los hay, los
avisos y errores), y abajo del todo la caja **Type a command...** donde
escribes.

## La regla más importante: sin barra

Dentro del juego los comandos empiezan por `/`. **En la consola, no.** Se
escriben tal cual:

```
op Steve
```

Cuando pulsas Intro, la consola repite el comando y, debajo, el servidor
contesta con un mensaje **System chat**. Ese mensaje es tu confirmación: si dice
`Made Steve a server operator`, ha funcionado; si sale en rojo, algo no le ha
gustado.

## Los comandos que más vas a usar

### Permisos de administrador

| Comando | Qué hace |
| --- | --- |
| `op Steve` | Da permisos de administrador (OP) a Steve |
| `deop Steve` | Se los quita |

Un jugador con OP puede usar los comandos de esta guía desde el chat del juego,
con barra. Dáselo solo a gente de confianza: puede banear, cambiar el modo de
juego de cualquiera o parar el servidor.

### Modo de juego y teletransporte

| Comando | Qué hace |
| --- | --- |
| `gamemode creative Steve` | Pone a Steve en creativo |
| `gamemode survival Steve` | Lo devuelve a supervivencia |
| `gamemode spectator Steve` | Modo espectador: vuela y atraviesa bloques |
| `tp Steve Alex` | Lleva a Steve hasta donde está Alex |
| `tp Steve 0 80 0` | Lleva a Steve a esas coordenadas |

### Moderación

| Comando | Qué hace |
| --- | --- |
| `kick Steve Spam en el chat` | Lo echa, con un motivo opcional |
| `ban Steve Hacks` | Lo echa y no le deja volver |
| `pardon Steve` | Le quita el ban |
| `banlist` | Lista de baneados |

### Mundo y servidor

| Comando | Qué hace |
| --- | --- |
| `say Reinicio en 5 minutos` | Mensaje a todos los jugadores |
| `list` | Quién está conectado y cuántas plazas hay |
| `time set day` | Pone el día |
| `weather clear` | Quita la lluvia |
| `difficulty hard` | Cambia la dificultad |
| `save-all` | Guarda el mundo en disco ahora mismo |

`save-all` merece la pena antes de tocar archivos del mundo o hacer una copia
a mano: así te aseguras de que lo último que ha pasado está guardado.

## Encender, reiniciar y apagar

Los tres botones de colores bajo el nombre del servidor, en el menú lateral,
son **arrancar** (verde), **reiniciar** y **parar** (rojo). Existe el comando
`stop`, pero el botón hace lo mismo y es más difícil equivocarse. Si el
servidor se queda colgado y no se apaga, escríbenos por el Discord de soporte
antes de forzar nada: lo que no se haya guardado se perdería.

## Cuando un comando no funciona

- **Unknown or incomplete command**: está mal escrito o le falta una parte.
  Revisa el orden: primero el modo, luego el jugador (`gamemode creative Steve`).
- **No player was found**: el jugador no está conectado o el nombre no coincide.
  Los nombres distinguen mayúsculas.
- **No pasa nada**: mira que el servidor esté encendido. Con el servidor
  parado, la caja de comandos no ejecuta nada.

## Siguiente paso

Si quieres que solo entre gente concreta, el siguiente paso es la
[whitelist](/blog/whitelist-servidor-minecraft/). Y si vas a repetir un comando
cada día, como un `save-all` o un aviso antes de reiniciar, programa una
[tarea automática](/blog/tareas-programadas-reinicios-automaticos/) en vez de
escribirlo a mano. Si aún no tienes servidor, mira los planes de
[hosting de Minecraft](/tienda/minecraft/).
