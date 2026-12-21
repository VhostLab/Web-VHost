---
title: "Puertos extra: Simple Voice Chat, Geyser y mapas"
description: "Configura Simple Voice Chat, Geyser para Bedrock o BlueMap con un puerto adicional de la pestaña Network del panel, y evita los errores típicos."
pubDate: 2026-12-21
updatedDate: 2026-12-21
author: "Equipo de Vhost"
game: "Minecraft"
category: "Configuración"
cover: "../../images/blog/portadas/puertos-adicionales-voice-chat-geyser.webp"
level: "Intermedio"
summary:
  - "Algunos plugins y mods abren su propio puerto: Simple Voice Chat, Geyser para Bedrock y los mapas web como BlueMap o Dynmap."
  - "Los puertos de tu servidor están en la pestaña Network; el marcado como Primary es el del juego y no se toca."
  - "El plugin tiene que usar exactamente el número de un puerto que aparezca en Network: uno inventado no llega a tu servidor."
  - "Cada uno necesita el suyo: Geyser y Simple Voice Chat no pueden compartir puerto."
faqs:
  - question: "¿Qué puerto pongo en Simple Voice Chat?"
    answer: "El número de un puerto adicional de la pestaña Network de tu panel, no el 24454 que trae por defecto. En Paper se cambia en plugins/voicechat/voicechat-server.properties, en la línea port, y después hay que reiniciar el servidor."
  - question: "¿Puedo usar el mismo puerto del servidor para Geyser?"
    answer: "Geyser tiene la opción clone-remote-port para reutilizar el puerto del juego, pero no funciona con todas las formas de conexión de Bedrock. Lo fiable es darle un puerto adicional propio y ponerlo en la línea port del apartado bedrock de su config.yml."
  - question: "No me queda ningún puerto libre, ¿qué hago?"
    answer: "La pestaña Network te dice cuántos puertos usas y cuántos permite tu plan. Si los tienes todos ocupados, escríbenos por el Discord de soporte y lo vemos."
  - question: "¿Puedo cambiar el puerto principal del servidor?"
    answer: "No lo cambies en server.properties: el puerto lo asigna el panel y el servidor tiene que escuchar en el marcado como Primary en la pestaña Network. Si lo cambias a mano, nadie podrá conectarse."
---

Simple Voice Chat, Geyser y los mapas web como BlueMap necesitan **un puerto
propio**, distinto del que usa el juego. En el panel de Vhost tus puertos
están en la pestaña **Network**: elige uno que no sea el *Primary* y escribe
ese número exacto en la configuración del plugin. Un puerto inventado no llega
a tu servidor.

El puerto es el número que va detrás de los dos puntos en la dirección
(`123.45.67.89:25565`). Estos plugins abren su propio servicio aparte del
juego:

| Plugin o mod | Para qué abre un puerto |
| --- | --- |
| **Simple Voice Chat** | El audio del chat de voz (UDP) |
| **Geyser** | Que entren jugadores de Bedrock: móvil, consola, Windows (UDP) |
| **BlueMap**, **Dynmap** | La web con el mapa del mundo (TCP) |

Si el plugin no tiene un puerto que llegue a tu servidor, arranca sin quejarse
pero no funciona: el chat de voz no conecta, Bedrock no encuentra el servidor
o el mapa no carga.

## Dónde están tus puertos

En la pestaña **Network** del panel:

![Pestaña Network del panel con dos puertos: el 25565 marcado como Primary y un segundo puerto adicional resaltado con su campo de notas y el botón Make Primary](../../images/blog/panel/red-puertos.webp)

- Cada fila es un puerto: **IP**, **Port** y un campo de **Notes**.
- El marcado como **Primary** es el del juego. **No lo uses para nada más.**
- Los demás son **puertos adicionales**, libres para tus plugins.
- Arriba te dice cuántos usas y cuántos permite tu plan (*You are currently
  using 2 of 2 allowed allocations*).

Usa el campo **Notes** para apuntar qué plugin usa cada puerto. Dentro de
tres meses no te acordarás de por qué el 25566 está ahí.

La regla de oro: **el plugin tiene que usar exactamente uno de esos números.**
Un puerto que te inventes, o el que trae el plugin por defecto, no está
abierto hacia tu servidor.

## Simple Voice Chat

Instala el plugin (en Paper) o el mod (en Fabric o NeoForge), arranca el
servidor una vez para que cree su configuración y páralo. Después, desde el
[gestor de archivos](/blog/gestor-archivos-panel-plugins-mods/), abre:

- Paper, Purpur o Spigot: `plugins/voicechat/voicechat-server.properties`
- Fabric o NeoForge: `config/voicechat/voicechat-server.properties`

Cambia la línea `port` por tu puerto adicional:

```
port=25566
```

Guarda y arranca. Cada jugador necesita además el mod de Simple Voice Chat en
su juego para hablar.

## Geyser: jugadores de Bedrock

Geyser traduce la conexión de Bedrock (móvil, consolas, Minecraft para
Windows) a Java. Instálalo como plugin, arranca una vez, para y abre
`plugins/Geyser-Spigot/config.yml`. En el apartado `bedrock`, pon tu puerto
adicional:

```yaml
bedrock:
  port: 25566
  clone-remote-port: false
```

Los jugadores de Bedrock se conectan con la misma IP del servidor y **ese
puerto**, no el principal. Si además quieres que entren sin cuenta de Java,
Geyser se combina con el plugin Floodgate.

## Mapas web: BlueMap y Dynmap

Los mapas web levantan una pequeña página que se abre en el navegador:

- **BlueMap**: el puerto está en `plugins/BlueMap/webserver.conf`.
- **Dynmap**: en `plugins/dynmap/configuration.txt`, línea `webserver-port`.

Pon tu puerto adicional y el mapa quedará en `http://IP-del-servidor:puerto`.
Si tienes un [subdominio](/blog/subdominio-dominio-propio-servidor/), puedes
usarlo en lugar de la IP.

## Un puerto para cada cosa

Dos servicios no pueden escuchar en el mismo puerto. Si quieres **Geyser y
Simple Voice Chat a la vez**, necesitas dos puertos adicionales. Mira cuántos
te permite tu plan en la pestaña Network y, si te faltan, escríbenos por el
Discord de soporte. Lo que incluye cada plan de
[hosting de Minecraft](/tienda/minecraft/) lo tienes en su ficha.

## Si no funciona

- **El plugin dice que el puerto está en uso**: estás usando el principal o
  el mismo que otro plugin.
- **Arranca bien pero nadie conecta**: el número del archivo no coincide con
  ninguno de la pestaña Network. Revísalo cifra a cifra.
- **Has cambiado el archivo y no hace nada**: los plugins leen su
  configuración al arrancar. Para el servidor antes de editar y arráncalo
  después.
