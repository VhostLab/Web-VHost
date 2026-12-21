---
title: "MOTD de Minecraft: colores y dos líneas paso a paso"
description: "Cambia el MOTD de tu servidor de Minecraft con colores, negrita y vista previa desde el panel, sin tocar server.properties. Con tabla de códigos &."
pubDate: 2026-12-21
updatedDate: 2026-12-21
author: "Equipo de Vhost"
game: "Minecraft"
category: "Configuración"
cover: "../../images/blog/portadas/motd-servidor-minecraft-colores.webp"
level: "Principiante"
summary:
  - "El MOTD es el texto que sale bajo el nombre del servidor en la lista de multijugador: dos líneas de hasta 45 caracteres visibles."
  - "La pestaña MOTD del panel tiene botones de colores y estilos que insertan los códigos & por ti, con vista previa en directo."
  - "El estilo va después del color: &6&l es dorado en negrita, pero &l&6 pierde la negrita."
  - "El servidor lee el MOTD al arrancar, así que hay que reiniciar para verlo en el juego."
faqs:
  - question: "¿Qué es el MOTD en Minecraft?"
    answer: "Son las siglas de Message of the Day. Es el texto de dos líneas que aparece debajo del nombre de tu servidor en la lista de multijugador, y es lo primero que ve un jugador antes de entrar. Se guarda en la línea motd del archivo server.properties."
  - question: "¿Cómo pongo colores en el MOTD?"
    answer: "Con códigos de color: & seguido de un número o una letra, por ejemplo &a para verde o &6 para dorado. En la pestaña MOTD del panel no hace falta memorizarlos: pulsas el color y el código se inserta donde está el cursor."
  - question: "He cambiado el MOTD y sigue saliendo el antiguo, ¿por qué?"
    answer: "Porque el servidor solo lee el MOTD al arrancar. Guarda el cambio y reinicia el servidor. Si aun así no cambia, actualiza la lista de servidores en tu juego, que guarda la última versión que vio."
  - question: "¿Por qué se me quita la negrita al cambiar de color?"
    answer: "Porque en Minecraft cada código de color borra los estilos que llevaba antes. Pon siempre primero el color y después el estilo: &6&lTexto sale dorado y en negrita; &l&6Texto sale solo dorado."
---

El **MOTD** (*Message of the Day*) es el texto de dos líneas que sale bajo el
nombre de tu servidor en la lista de multijugador. Se colorea con códigos `&`:
`&6` es dorado, `&a` verde y `&l` negrita, siempre con el color antes del
estilo. En el panel de Vhost se edita en la pestaña **MOTD**, con vista previa,
y se aplica al reiniciar el servidor.

Por defecto pone `A Minecraft Server`, que no le dice nada a nadie. Cambiarlo
cuesta un minuto y es lo primero que ve cualquier jugador.

## La pestaña MOTD

En el panel, abre **MOTD**. Tienes el editor a la izquierda y una vista
previa de cómo se verá en la lista a la derecha:

![Pestaña MOTD del panel con el editor de dos líneas, los botones de colores y estilos, y la vista previa en la lista de multijugador mostrando el texto en dorado, verde y amarillo](../../images/blog/panel/motd-editor.webp)

- **Line 1** y **Line 2**: las dos líneas del MOTD, con un contador de
  caracteres visibles. Caben **45 por línea**; los códigos de color no cuentan.
- **Colors** y **Styles**: cada botón inserta su código donde está el cursor.
- **Templates…**: plantillas ya hechas (bienvenida, evento, mantenimiento,
  título arcoíris…) para partir de algo.
- **Preview**: la vista previa con fondo oscuro (**Dark**) o con el fondo de
  tierra clásico (**Dirt**).
- **Undo** y **Save**: el aviso *Unsaved changes* te recuerda que no has
  guardado.

La etiqueta de arriba a la derecha te dice dónde se guarda. En servidores
Vanilla y Paper es la línea `motd` de `server.properties`, así que no tienes
que abrir el archivo.

## Códigos de color y estilo

Los botones los escriben por ti, pero conviene saber leerlos:

| Código | Color | Código | Color |
| --- | --- | --- | --- |
| `&0` | Negro | `&8` | Gris oscuro |
| `&1` | Azul oscuro | `&9` | Azul |
| `&2` | Verde oscuro | `&a` | Verde |
| `&3` | Turquesa oscuro | `&b` | Turquesa |
| `&4` | Rojo oscuro | `&c` | Rojo |
| `&5` | Morado | `&d` | Rosa |
| `&6` | Dorado | `&e` | Amarillo |
| `&7` | Gris | `&f` | Blanco |

| Código | Estilo |
| --- | --- |
| `&l` | Negrita |
| `&o` | Cursiva |
| `&n` | Subrayado |
| `&m` | Tachado |
| `&k` | Texto que cambia sin parar (ofuscado) |
| `&r` | Quita todo y vuelve al texto normal |

**Primero el color, después el estilo.** Cada color borra los estilos que
llevaba antes, así que `&6&lMi servidor` sale dorado y en negrita, pero
`&l&6Mi servidor` pierde la negrita. El propio panel lo recuerda debajo de los
botones.

## Un ejemplo que funciona

```
Line 1: &6&lMi servidor &8| &aSurvival 1.21
Line 2: &eEvento cada viernes &7- &fentra ya
```

La primera línea dice qué es el servidor; la segunda, por qué entrar hoy.
Cambia la segunda cuando haya novedades: es tu escaparate.

## Guardar y reiniciar

Pulsa **Save** y **reinicia el servidor**: Minecraft solo lee el MOTD al
arrancar, y el panel te lo avisa debajo de la vista previa. Si después de
reiniciar sigues viendo el antiguo, pulsa *Actualizar* en la lista de
servidores del juego.

## Consejos rápidos

- **No llenes las 45 posiciones.** En pantallas pequeñas se corta. Treinta y
  pocos caracteres se leen bien en todas partes.
- **Dos o tres colores como mucho.** Un MOTD arcoíris cansa y se lee peor.
- **Evita `&k`** salvo para un detalle: es ilegible por diseño.
- **Completa la imagen con un icono.** El MOTD va al lado del
  [icono del servidor](/blog/icono-servidor-minecraft/), y juntos son lo que
  hace que alguien elija tu servidor en la lista.

¿Quieres diseñarlo con calma antes de tocar el servidor? Nuestro
[generador de MOTD](/utilidades/generador-motd/) hace lo mismo en el navegador.

¿Todavía sin servidor? Mira los planes de
[hosting de Minecraft](/tienda/minecraft/).
