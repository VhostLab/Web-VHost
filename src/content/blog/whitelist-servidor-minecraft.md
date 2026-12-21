---
title: "Whitelist de Minecraft: haz privado tu servidor"
description: "Activa la whitelist para que solo entren tus amigos: los comandos, cómo comprobarla en la pestaña Players y qué hacer si alguien no puede entrar."
pubDate: 2026-12-21
updatedDate: 2026-12-21
author: "Equipo de Vhost"
game: "Minecraft"
category: "Administración"
cover: "../../images/blog/portadas/whitelist-servidor-minecraft.webp"
level: "Principiante"
summary:
  - "La whitelist es una lista de invitados: si está activada, solo entran los jugadores que hayas añadido."
  - "Se gestiona desde la consola con whitelist on, whitelist add <jugador> y whitelist remove <jugador>."
  - "La pestaña Players del panel muestra quién está en la whitelist, quién es OP y quién está baneado."
  - "Activa enforce-whitelist si quieres que el servidor eche al momento a quien quites de la lista."
faqs:
  - question: "¿Qué es la whitelist de un servidor de Minecraft?"
    answer: "Es una lista de jugadores autorizados. Con la whitelist activada, el servidor rechaza a cualquiera que no esté en ella con el mensaje You are not white-listed on this server. Es la forma más sencilla de tener un servidor privado para tus amigos."
  - question: "¿Cómo añado a un amigo a la whitelist?"
    answer: "Con el servidor encendido, escribe en la consola del panel whitelist add seguido de su nombre de jugador exacto, por ejemplo whitelist add Steve. La consola responde Added Steve to the whitelist y ya puede entrar."
  - question: "Mi amigo está en la whitelist y no puede entrar, ¿por qué?"
    answer: "Casi siempre es el nombre: tiene que coincidir con el de su cuenta de Minecraft, incluidas las mayúsculas. Compruébalo en la pestaña Players del panel. Si juega desde móvil o consola, necesita además que el servidor acepte Bedrock, que es otra configuración."
  - question: "¿Los OP necesitan estar en la whitelist?"
    answer: "No. Los operadores pueden entrar aunque no estén en la lista. Aun así, conviene añadirlos también: si un día les quitas el OP, seguirán pudiendo entrar."
---

La **whitelist** de Minecraft es una lista de jugadores autorizados: con ella
activada, solo entra en tu servidor quien hayas añadido, y el resto ve el
mensaje *You are not white-listed on this server*. Se activa con
`whitelist on` y se añade a cada amigo con `whitelist add <nombre>` desde la
consola del panel de Vhost.

Es la forma más sencilla de tener un servidor privado: corta de raíz a los
bots que recorren internet buscando servidores abiertos y a quien encuentre tu
IP en una lista.

## Activarla y añadir jugadores

Con el servidor encendido, ve a la pestaña **Console** y escribe, sin barra
delante:

```
whitelist on
whitelist add Steve
whitelist add Alex
```

Cada línea tiene su respuesta en la consola: `Whitelist is now turned on`
(o `Whitelist is already turned on` si ya lo estaba) y
`Added Steve to the whitelist`. Si quieres repasar cómo funciona la consola,
lo tienes en la [guía de comandos](/blog/comandos-consola-servidor-minecraft/).

Los comandos que necesitas:

| Comando | Qué hace |
| --- | --- |
| `whitelist on` | Activa la whitelist |
| `whitelist off` | La desactiva: vuelve a entrar cualquiera |
| `whitelist add Steve` | Añade a Steve |
| `whitelist remove Steve` | Quita a Steve |
| `whitelist list` | Muestra quién está en la lista |
| `whitelist reload` | Vuelve a leer el archivo si lo has editado a mano |

El nombre tiene que ser **exactamente** el de su cuenta de Minecraft, con sus
mayúsculas. Si no existe, la consola te lo dice y no añade a nadie.

## Comprobarlo en la pestaña Players

La pestaña **Players** del panel te enseña el estado de cada jugador sin
escribir nada:

![Pestaña Players del panel con el estado del servidor a la izquierda, los filtros All, Online, Offline, Banned, Whitelist y Operators, y el jugador Steve con las etiquetas OFFLINE, OPERATOR y WHITELISTED](../../images/blog/panel/jugadores-lista.webp)

- A la izquierda, **Server Info**: si está encendido, jugadores conectados
  sobre el máximo y el pico de conexiones.
- Arriba, un buscador y filtros: **All**, **Online**, **Offline**, **Banned**,
  **Whitelist** y **Operators**, cada uno con su número.
- En cada jugador, etiquetas como **OPERATOR** o **WHITELISTED**, y su UUID
  debajo del nombre.

El filtro **Whitelist** es la forma más rápida de revisar la lista entera de
un vistazo. Si acabas de añadir a alguien y no aparece, pulsa el botón de
recargar que hay junto al buscador.

## Echar al momento a quien quites

Por defecto, quitar a alguien de la whitelist no lo echa si ya está dentro:
simplemente no podrá volver a entrar. Si quieres que salga en el acto, activa
la opción `enforce-whitelist` en `server.properties`. Puedes cambiarla desde el
[gestor de archivos](/blog/gestor-archivos-panel-plugins-mods/) y reiniciar
el servidor:

```
enforce-whitelist=true
```

## Si alguien no puede entrar

- **You are not white-listed on this server**: no está en la lista o el nombre
  no coincide. Revisa el filtro **Whitelist** en Players.
- **Juega desde móvil, consola o Windows 10/11 Bedrock**: la whitelist no es el
  problema. Un servidor Java solo acepta Bedrock con Geyser, que necesita su
  propio puerto. Lo explicamos en la [guía de puertos adicionales](/blog/puertos-adicionales-voice-chat-geyser/).
- **Ha cambiado de nombre en Minecraft**: el servidor guarda a cada jugador por
  su UUID, así que normalmente sigue dentro. Si no, quítalo y vuelve a añadirlo.

## Whitelist o contraseña

Minecraft no tiene contraseña de servidor como otros juegos: la whitelist es
el equivalente. Si además quieres que tus amigos puedan gestionar el servidor
desde el panel sin darles tu cuenta, añádelos como
[subusuarios](/blog/subusuarios-dar-acceso-panel/) con los permisos justos.
Si aún no tienes servidor, mira los planes de
[hosting de Minecraft](/tienda/minecraft/).
