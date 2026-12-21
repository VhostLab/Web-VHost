---
title: "Cómo instalar datapacks en tu servidor de Minecraft"
description: "Instala datapacks de Modrinth en tu servidor desde el panel o sube tu .zip: diferencia con los mods y por qué algunos solo cambian las zonas nuevas."
pubDate: 2026-12-21
updatedDate: 2026-12-21
author: "Equipo de Vhost"
game: "Minecraft"
category: "Mods y plugins"
cover: "../../images/blog/portadas/instalar-datapacks-servidor.webp"
level: "Principiante"
summary:
  - "Los datapacks cambian el juego sin mods: funcionan en Vanilla y en Paper y los jugadores no tienen que instalar nada."
  - "La pestaña Datapacks del panel busca en Modrinth, filtra por versión y los instala en world/datapacks."
  - "Si ya tienes el .zip, el botón Upload .zip lo sube directamente."
  - "Los datapacks de estructuras o generación de terreno solo cambian los chunks nuevos, no lo que ya habéis explorado."
faqs:
  - question: "¿Qué diferencia hay entre un datapack y un mod?"
    answer: "Un datapack usa las herramientas del propio Minecraft (recetas, estructuras, generación de mundo) y funciona en Vanilla o Paper sin que los jugadores instalen nada. Un mod cambia el código del juego, necesita Forge, Fabric o NeoForge y cada jugador debe tenerlo."
  - question: "¿Dónde se instalan los datapacks en un servidor?"
    answer: "En la carpeta datapacks dentro de la carpeta del mundo, normalmente world/datapacks. Cada mundo tiene la suya, así que un datapack solo afecta al mundo en el que lo instales."
  - question: "He instalado un datapack de estructuras y no veo ninguna, ¿por qué?"
    answer: "Porque Minecraft solo genera estructuras en los chunks nuevos. Las zonas que ya estaban exploradas no cambian. Aléjate hacia terreno que nadie haya pisado, o instala el datapack antes de crear el mundo si quieres que lo cubra entero."
  - question: "¿Cómo compruebo que un datapack está activo?"
    answer: "Escribe datapack list en la consola del panel. Muestra los datapacks activos y los disponibles. Si el tuyo no aparece como activo, reinicia el servidor o actívalo con datapack enable seguido de su nombre."
---

Para instalar un datapack en un servidor de Minecraft hay que dejar su `.zip`
en la carpeta `world/datapacks` y reiniciar. En el panel de Vhost lo hace la
pestaña **Datapacks**: buscas en Modrinth, eliges la versión y se instala solo,
o subes tu propio `.zip`.

Los datapacks cambian el juego sin mods (estructuras nuevas, recetas,
generación de terreno, mecánicas extra) y los lee el propio Minecraft:
funcionan en **Vanilla y Paper** y tus amigos entran sin instalar nada.

## Datapack, mod o plugin

| | Datapack | Plugin | Mod |
| --- | --- | --- | --- |
| Servidor | Vanilla, Paper y derivados | Paper, Spigot, Purpur | Forge, Fabric, NeoForge |
| Jugadores | No instalan nada | No instalan nada | Necesitan los mismos mods |
| Qué puede cambiar | Lo que permiten los datos del juego | Reglas y comandos del servidor | Cualquier cosa, incluido el contenido |

Si dudas qué software usar, lo explicamos en
[Paper, Spigot, Forge o Fabric](/blog/paper-spigot-forge-fabric-cual-elegir/).

## Buscar e instalar desde el panel

Abre la pestaña **Datapacks**:

![Pestaña Datapacks del panel con el buscador, el filtro Modrinth con la versión del servidor, el botón Upload .zip y tarjetas de datapacks con su autor, descargas y el botón Select version](../../images/blog/panel/datapacks-buscador.webp)

- **Browse datapacks**: el buscador, con resultados de **Modrinth**. Al lado
  del buscador ves la versión de Minecraft con la que filtra; en **Filters**
  puedes cambiarla.
- Cada tarjeta muestra el autor, la descripción, cuándo se actualizó, las
  descargas y los favoritos. El icono junto al nombre abre su página en
  Modrinth.
- **Select version**: eliges la versión del datapack y se instala.
- **Installed datapacks**: los que ya tienes, para revisarlos o quitarlos.

La etiqueta `world/datapacks` de arriba te dice dónde se instalan: en la
carpeta del mundo principal.

## Subir tu propio .zip

Si el datapack no está en Modrinth (uno que te ha pasado un amigo o que has
hecho tú), pulsa **Upload .zip** y súbelo tal cual, **sin descomprimir**. Un
datapack es un `.zip` con un archivo `pack.mcmeta` dentro; si al abrirlo ves
una carpeta y el `pack.mcmeta` dentro de ella, está mal empaquetado y
Minecraft no lo reconocerá.

## Activarlo

Los datapacks se cargan al arrancar el mundo. Después de instalar,
**reinicia el servidor**. Para comprobar que está activo, escribe en la
[consola](/blog/comandos-consola-servidor-minecraft/):

```
datapack list
```

Te dirá cuáles están activos (*enabled*) y cuáles disponibles. Si el tuyo
aparece como disponible pero no activo, actívalo con
`datapack enable "file/nombre.zip"` usando el nombre exacto que muestra la
lista.

## La trampa de los datapacks de mundo

Los datapacks que añaden **estructuras** o cambian la **generación del
terreno** (biomas, cuevas, montañas) solo afectan a los **chunks nuevos**.
Las zonas que ya habéis explorado se quedan como estaban.

Tienes dos opciones:

- **Mundo nuevo**: instala el datapack antes de generar el mundo y lo cubre
  entero.
- **Mundo existente**: funciona, pero tendréis que alejaros a terreno virgen
  para ver los cambios.

Antes de probar un datapack que toque la generación en un mundo que te
importa, haz una [copia de seguridad](/blog/copias-seguridad-backups-panel/).

## Elige bien la versión

Un datapack hecho para una versión de Minecraft puede no cargar en otra. El
filtro del buscador ya usa la versión de tu servidor; si lo cambias a mano o
subes un `.zip`, comprueba que coincida. Si actualizas el servidor, revisa
que tus datapacks tengan versión para la nueva antes de hacerlo. Si aún no
tienes servidor, mira los planes de [hosting de Minecraft](/tienda/minecraft/).
