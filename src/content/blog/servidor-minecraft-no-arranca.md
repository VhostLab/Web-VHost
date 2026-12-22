---
title: "Servidor de Minecraft no arranca: causas y arreglos"
description: "Si tu servidor de Minecraft no enciende o se cierra solo: la EULA, la versión de Java, la falta de RAM, mods incompatibles y cuándo reinstalar."
pubDate: 2026-12-21
updatedDate: 2026-12-21
author: "Equipo de Vhost"
game: "Minecraft"
category: "Errores"
cover: "../../images/blog/portadas/servidor-minecraft-no-arranca.webp"
level: "Principiante"
summary:
  - "La respuesta casi siempre está en la consola: busca las últimas líneas en rojo antes de que el servidor se pare."
  - "En el primer arranque el panel pide aceptar la EULA de Minecraft; sin eso el servidor no enciende."
  - "Los cuatro culpables habituales: la EULA, la versión de Java, la falta de RAM y un mod o plugin incompatible."
  - "Reinstalar es el último recurso: vuelve a ejecutar la instalación y puede borrar o cambiar archivos. Haz una copia antes."
faqs:
  - question: "¿Por qué mi servidor de Minecraft se apaga nada más encenderlo?"
    answer: "Las causas más comunes son no haber aceptado la EULA, usar una versión de Java que no corresponde a tu versión de Minecraft, quedarse sin memoria o tener un mod o plugin incompatible. La consola del panel dice cuál es en las últimas líneas antes de pararse."
  - question: "¿Qué es la EULA de Minecraft y por qué hay que aceptarla?"
    answer: "Es el acuerdo de licencia de Mojang para usar el software del servidor. Minecraft no arranca hasta que se acepta. En el panel de Vhost aparece una ventana Accept Minecraft EULA la primera vez que enciendes el servidor: al pulsar I Accept se acepta y el servidor sigue arrancando."
  - question: "¿Dónde veo por qué ha fallado el servidor?"
    answer: "En la pestaña Console del panel, en las últimas líneas antes de que se pare. Si el servidor se ha cerrado por un fallo grave, el informe completo está en la carpeta crash-reports del gestor de archivos, y el registro entero en logs/latest.log."
  - question: "¿Reinstalar el servidor borra mi mundo?"
    answer: "Reinstalar vuelve a ejecutar el script de instalación y el propio panel avisa de que puede borrar o modificar archivos. No lo hagas sin una copia de seguridad reciente: con ella, aunque algo se pierda, lo recuperas en un minuto."
---

Cuando un servidor de Minecraft no arranca, la causa casi siempre es una de
estas cuatro: **la EULA sin aceptar**, **una versión de Java que no
corresponde**, **falta de RAM** o **un mod o plugin incompatible**. La consola
del panel de Vhost dice cuál es en las últimas líneas antes de que el servidor
se pare.

Esta guía te enseña a leerla y a arreglar cada caso, del más fácil al más
drástico.

## Primero: lee la consola

Abre la pestaña **Console** y enciende el servidor. Si se para, sube hasta
las **últimas líneas antes de que se detenga**: ahí está el motivo. Encima del
registro hay pestañas que filtran por tipo de mensaje; cuando hay errores,
puedes verlos solos.

Si el servidor se ha caído por un fallo grave, hay dos sitios más en el
[gestor de archivos](/blog/gestor-archivos-panel-plugins-mods/):

- `crash-reports/`: un informe por cada caída, con fecha en el nombre.
- `logs/latest.log`: el registro completo del último arranque.

Con eso delante, busca tu caso.

## 1. Falta aceptar la EULA

La primera vez que enciendes un servidor de Minecraft, el panel te muestra
esta ventana:

![Ventana Accept Minecraft EULA del panel con el enlace al acuerdo de Mojang y los botones Cancel e I Accept](../../images/blog/panel/errores-eula.webp)

La **EULA** es el acuerdo de licencia de Mojang, y el servidor no arranca sin
aceptarla. Léela con el enlace de la ventana y pulsa **I Accept**: el panel
lo guarda y el servidor sigue arrancando. Si pulsas **Cancel**, se queda
parado. Solo se pregunta una vez.

## 2. Versión de Java equivocada

Si en la consola ves **UnsupportedClassVersionError** o **Unsupported class
file major version**, el Java no corresponde a tu versión de Minecraft. Pasa
mucho después de cambiar de versión o instalar un modpack. Se arregla en un
minuto desde la pestaña Startup: lo tienes paso a paso en
[qué versión de Java necesita tu servidor](/blog/version-java-servidor-minecraft/).

## 3. Se queda sin memoria

Señales en la consola:

```
java.lang.OutOfMemoryError: Java heap space
```

o el servidor se para de golpe sin error, con el contador de memoria de la
consola pegado al máximo justo antes. Pasa con modpacks grandes o muchos
jugadores a la vez. Las opciones:

- Quitar mods o plugins que no uses.
- Pregenerar el mundo y reducir la distancia de visión.
- Subir de plan. Para saber cuánta necesitas, mira la
  [tabla de RAM por jugadores y mods](/blog/cuanta-ram-servidor-minecraft/).

## 4. Un mod o plugin roto o incompatible

Los mensajes típicos:

- **Missing or unsupported mandatory dependencies** o *requires … which is
  missing*: a un mod le falta otro del que depende, como Fabric API o
  Architectury. La consola dice cuál.
- **Mod X requires Minecraft 1.20.1**: el mod es para otra versión.
- **Could not load 'plugins/…jar'**: un plugin no es compatible con tu
  versión de Paper.

El arreglo es quitar o cambiar el culpable desde el gestor de archivos. Si
no sabes cuál es, mueve la mitad de los mods fuera de la carpeta `mods`,
arranca y repite con la mitad que falla hasta dar con él. Nuestro
[comprobador de mods](/utilidades/comprobador-mods/) te dice antes de
instalarlos si les falta alguna dependencia.

## 5. El mundo está dañado

Si el error menciona `region`, `chunk` o `level.dat` después de un apagón o
de una caída en mitad de un guardado, el mundo puede estar dañado. Lo más
rápido es [restaurar la última copia de seguridad](/blog/copias-seguridad-backups-panel/).
Por eso conviene tener [copias automáticas programadas](/blog/tareas-programadas-reinicios-automaticos/):
el día que haga falta, ya estará hecha.

## Último recurso: reinstalar

En la pestaña **Settings**, el botón **Reinstall Server** para el servidor y
vuelve a ejecutar el script de instalación que lo montó al principio. Sirve
cuando los archivos base del servidor están rotos y nada de lo anterior
funciona.

El propio panel avisa de que **algunos archivos pueden borrarse o
modificarse**. Antes de pulsarlo:

1. Crea una copia de seguridad y **bloquéala**.
2. Descarga el mundo si es importante para ti.
3. Reinstala, arranca y comprueba.

## Si nada de esto es

Copia las últimas líneas de la consola y escríbenos por el Discord de soporte.
Con el error delante es mucho más fácil dar con la causa. Y si el problema
es que el servidor se queda corto, compara los planes de
[hosting de Minecraft](/tienda/minecraft/).
