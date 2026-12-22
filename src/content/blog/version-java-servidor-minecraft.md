---
title: "Qué versión de Java necesita tu servidor Minecraft"
description: "Java 8, 17, 21 o 25 según tu versión de Minecraft: cómo cambiarla en la pestaña Startup y cómo arreglar el error Unsupported class file major version."
pubDate: 2026-12-21
updatedDate: 2026-12-21
author: "Equipo de Vhost"
game: "Minecraft"
category: "Errores"
cover: "../../images/blog/portadas/version-java-servidor-minecraft.webp"
level: "Intermedio"
summary:
  - "Cada versión de Minecraft pide una versión de Java concreta: 8 para las antiguas, 17, 21 y 25 para las de 2026."
  - "Se cambia en la pestaña Startup del panel, en el desplegable Docker Image, sin instalar nada."
  - "Los errores UnsupportedClassVersionError y Unsupported class file major version casi siempre significan Java equivocado."
  - "El número del error te dice qué Java hace falta: 61 es Java 17, 65 es Java 21 y 69 es Java 25."
faqs:
  - question: "¿Qué versión de Java necesita Minecraft 26?"
    answer: "Las versiones de Minecraft de 2026, desde la 26.1, necesitan Java 25. Con Java 21 o anterior el servidor no arranca."
  - question: "¿Qué Java necesita Minecraft 1.20 o 1.21?"
    answer: "Hasta la 1.20.4 basta con Java 17. Desde la 1.20.5 y en toda la 1.21 hace falta Java 21."
  - question: "¿Qué significa Unsupported class file major version 65?"
    answer: "Que algo del servidor está compilado para Java 21 y lo estás ejecutando con un Java más antiguo, o al revés: un mod o un Forge antiguo no entiende un Java demasiado nuevo. Mira la tabla de esta guía, elige el Java que corresponde a tu versión en la pestaña Startup y reinicia."
  - question: "¿Puedo usar siempre la versión de Java más nueva?"
    answer: "No. Las versiones antiguas de Minecraft, y sobre todo las de Forge, fallan con un Java demasiado nuevo. Usa la que toca para tu versión, no la más reciente."
---

Cada versión de Minecraft necesita una versión de Java concreta: **Java 8**
hasta la 1.16.5, **Java 17** de la 1.18 a la 1.20.4, **Java 21** desde la
1.20.5 y en toda la 1.21, y **Java 25** en las versiones de 2026, desde la
26.1. En el panel de Vhost se cambia en la pestaña **Startup**, en el
desplegable *Docker Image*.

Si no coinciden, el servidor se para al arrancar con un error que asusta pero
se arregla en un minuto.

## Qué Java necesita cada versión

| Versión de Minecraft | Java |
| --- | --- |
| 1.16.5 y anteriores | Java 8 |
| 1.17 | Java 16 (en el panel, Java 17) |
| 1.18 a 1.20.4 | Java 17 |
| 1.20.5 a 1.21.x | Java 21 |
| 26.1 y posteriores (2026) | Java 25 |

Los **modpacks** siguen la versión de Minecraft en la que están hechos: uno
de la 1.12.2 necesita Java 8 aunque sea de este año. Algunos Forge antiguos
de la 1.16.5 funcionan también con Java 11.

## Dónde se cambia

En la pestaña **Startup** del panel:

![Pestaña Startup del panel con el comando de arranque a la izquierda y, resaltado a la derecha, el desplegable Docker Image con Java 25 seleccionado](../../images/blog/panel/startup-java.webp)

El desplegable **Docker Image** es la versión de Java. Las opciones son
**Java 8, 11, 17, 21 y 25**. Para cambiarla:

1. **Para el servidor.**
2. Elige la versión en **Docker Image**.
3. **Arráncalo** y mira la consola.

No hay que instalar nada: el panel arranca el servidor con esa versión de
Java la próxima vez.

Cuando [cambias de versión de Minecraft](/blog/cambiar-version-software-servidor/)
o [instalas un modpack](/blog/instalar-modpack-panel/), revisa este
desplegable: es el motivo número uno de que un servidor deje de arrancar
después de cambiarlo.

## Cómo reconocer el error

Si el Java no es el correcto, en la consola verás algo así al arrancar:

```
java.lang.UnsupportedClassVersionError: ... has been compiled by a more
recent version of the Java Runtime (class file version 65.0), this version
of the Java Runtime only recognizes class file versions up to 61.0
```

o, con Forge y mods:

```
Unsupported class file major version 65
```

El número es la pista. Cada versión de Java tiene el suyo:

| Número | Java |
| --- | --- |
| 52 | Java 8 |
| 55 | Java 11 |
| 61 | Java 17 |
| 65 | Java 21 |
| 69 | Java 25 |

- **UnsupportedClassVersionError** con *more recent version*: tu Java es
  **demasiado viejo**. Sube al que indica el primer número.
- **Unsupported class file major version** con Forge o mods antiguos: tu Java
  es **demasiado nuevo** para ese Forge. Baja al de la tabla de versiones.

Las versiones de 2026 lo dicen aún más claro: *Minecraft 26.1 and newer
requires running the server with Java 25 or above*.

## El resto de la pestaña Startup

- **Startup Command**: el comando con el que arranca el servidor. Ya viene con
  los ajustes de memoria y los flags de Aikar, la configuración recomendada
  por la comunidad para que el recolector de basura de Java no provoque
  tirones. No hace falta tocarlo.
- **Variables**: debajo, campos como **Minecraft Version**, **Server Jar
  File** o **Build Number**. Para cambiar de versión es más cómodo hacerlo
  desde la pestaña **Versions**.

Un detalle del comando que conviene saber: el servidor no usa toda la RAM del
plan. Deja un margen para el propio Java y el sistema, así que en un plan de
4 GB el mundo dispone de unos 3,4 GB. Es lo normal y evita que el servidor se
cierre por falta de memoria. Si te preguntas cuánta necesitas, tienes la
[tabla de RAM por jugadores](/blog/cuanta-ram-servidor-minecraft/).

## Si sigue sin arrancar

Si el Java ya es el correcto y el servidor sigue parándose, el problema es
otro. Repasa los [errores más comunes cuando un servidor no arranca](/blog/servidor-minecraft-no-arranca/).

En cualquier caso, el panel de nuestro [hosting de Minecraft](/tienda/minecraft/)
incluye todas las versiones de Java de la tabla, de la 8 a la 25.
