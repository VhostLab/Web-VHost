---
title: "Icono de servidor de Minecraft: cómo ponerlo"
description: "Sube cualquier imagen en la pestaña Icon del panel y se convierte sola en el server-icon.png de 64×64 que pide Minecraft. Formatos y qué imagen elegir."
pubDate: 2026-12-21
updatedDate: 2026-12-21
author: "Equipo de Vhost"
game: "Minecraft"
category: "Configuración"
cover: "../../images/blog/portadas/icono-servidor-minecraft.webp"
level: "Principiante"
summary:
  - "El icono es la imagen cuadrada que sale junto al nombre del servidor en la lista de multijugador."
  - "Minecraft exige un PNG de 64×64 llamado server-icon.png; la pestaña Icon del panel lo recorta y convierte por ti."
  - "Acepta PNG, JPG, GIF y WebP de hasta 5 MB y 4096 píxeles, arrastrando, eligiendo archivo o pegando con Ctrl+V."
  - "Se carga al arrancar: hay que reiniciar el servidor para verlo."
faqs:
  - question: "¿Qué tamaño tiene que tener el icono de un servidor de Minecraft?"
    answer: "Minecraft necesita un PNG de exactamente 64×64 píxeles llamado server-icon.png en la carpeta principal del servidor. Si lo subes desde la pestaña Icon del panel, puedes usar una imagen de cualquier tamaño hasta 4096 píxeles: se recorta y se convierte sola."
  - question: "¿Puedo poner un GIF animado como icono?"
    answer: "Puedes subir un GIF, pero el icono no se moverá: Minecraft solo muestra una imagen fija en la lista de servidores, y el panel lo convierte a PNG."
  - question: "He subido el icono y no aparece, ¿qué hago?"
    answer: "Reinicia el servidor, porque solo lo carga al arrancar. Después, en el juego, pulsa Actualizar en la lista de servidores: el juego guarda el icono que vio la última vez."
---

El icono de un servidor de Minecraft es un **PNG de 64×64 píxeles** llamado
`server-icon.png` en la carpeta principal del servidor, y aparece a la
izquierda del nombre en la lista de multijugador. En el panel de Vhost no hace
falta prepararlo: subes cualquier imagen en la pestaña **Icon**, se recorta y
se convierte sola, y se ve tras reiniciar.

Sin icono, Minecraft pone el suyo por defecto y tu servidor se pierde entre los
demás.

## El requisito de Minecraft

El juego es estricto: el icono tiene que ser un **PNG de 64×64 píxeles**
llamado exactamente `server-icon.png` en la carpeta principal del servidor.
Una imagen de 65×64, un JPG renombrado o un nombre con mayúsculas y el
servidor lo ignora sin avisar.

La pestaña **Icon** del panel se encarga de todo eso.

## Subirlo desde el panel

![Pestaña Icon del panel con la zona para arrastrar la imagen, el botón Choose image, los formatos aceptados y la vista previa de cómo se verá en la lista de servidores](../../images/blog/panel/icono-subir.webp)

Tienes tres formas de subir la imagen:

1. **Arrastrarla** a la zona punteada.
2. Pulsar **Choose image** y elegirla.
3. **Pegarla con Ctrl+V**, por ejemplo después de copiarla de otra web o de un
   editor de imágenes.

Se aceptan **PNG, JPG, GIF y WebP** de hasta **5 MB** y **4096 píxeles**. El
panel la **recorta y la convierte a un PNG de 64×64** por ti, y a la derecha
te enseña cómo quedará junto al nombre y el MOTD en la lista, antes de que
nadie la vea.

Cuando esté a tu gusto, **reinicia el servidor**: el icono se carga al
arrancar.

## Qué imagen funciona a 64×64

A ese tamaño la mayoría de las imágenes se convierten en una mancha. Lo que
funciona:

- **Una sola forma reconocible**: un bloque, una cara, una letra, tu logo.
- **Contraste alto** con el fondo oscuro de la lista.
- **Nada de texto pequeño**: a 64 píxeles no se lee.
- **Cuadrada desde el principio**: si la subes alargada, el recorte decidirá
  por ti qué parte se queda.

Una prueba rápida: reduce la imagen al tamaño de una uña en tu pantalla. Si
sigues sabiendo qué es, servirá.

## Si no se ve

- **Has subido el archivo a mano**: comprueba el nombre exacto
  (`server-icon.png`, en minúsculas), que esté en la carpeta principal y no
  dentro de `world`, y que mida 64×64.
- **Sigue saliendo el antiguo**: pulsa *Actualizar* en la lista de servidores
  del juego.
- **Lo ves tú pero tus amigos no**: también tienen que actualizar su lista.

## Completa la tarjeta

El icono va junto al MOTD, las dos líneas de texto bajo el nombre. Si todavía
dice `A Minecraft Server`, aprende a [ponerle colores al MOTD](/blog/motd-servidor-minecraft-colores/)
desde la pestaña de al lado. Si aún no tienes servidor, mira los planes de
[hosting de Minecraft](/tienda/minecraft/).
