---
title: "Base de datos MySQL para tu servidor de Minecraft"
description: "Crea una base de datos MySQL desde el panel de Vhost y conéctala a LuckPerms o CoreProtect: dónde están los datos de conexión, el JDBC y cómo cambiar la clave."
pubDate: 2026-12-22
updatedDate: 2026-12-22
author: "Equipo de Vhost"
game: "Minecraft"
category: "Panel"
cover: "../../images/blog/portadas/base-datos-mysql-servidor-minecraft.webp"
level: "Intermedio"
summary:
  - "La pestaña Databases del panel crea una base de datos MySQL para tu servidor en unos segundos."
  - "Database Details muestra el endpoint, el usuario, la contraseña y la cadena JDBC lista para copiar."
  - "LuckPerms, CoreProtect y otros plugins la usan cambiando unas líneas de su config.yml."
  - "Rotate Password cambia la clave; borrar una base de datos no se puede deshacer."
faqs:
  - question: "¿Necesito una base de datos para mi servidor de Minecraft?"
    answer: "Para un servidor normal, no: Minecraft guarda todo en archivos. Te hace falta cuando un plugin la pide, como LuckPerms o CoreProtect, o cuando varios servidores de una red tienen que compartir los mismos datos."
  - question: "¿Qué pongo en el campo Connection From?"
    answer: "Déjalo vacío. Así la base acepta conexiones desde cualquier IP, que es lo que necesita tu servidor. Si pones una IP concreta, todo lo que conecte desde otra será rechazado, incluido el propio servidor si no es su IP."
  - question: "¿Por qué el nombre de mi base de datos empieza por s y un número?"
    answer: "El panel añade un prefijo único a cada base de datos y a cada usuario, del tipo s123_ y u123_. En los plugins tienes que poner el nombre completo, con el prefijo, tal como aparece en Database Details."
  - question: "¿Qué hago si he compartido la contraseña sin querer?"
    answer: "Abre Database Details y pulsa Rotate Password. El panel genera una contraseña nueva y la antigua deja de funcionar. Después cámbiala en los config.yml de los plugins que la usen y reinicia el servidor."
---

Para crear una base de datos MySQL para tu servidor de Minecraft en Vhost, ve
a la pestaña **Databases** del panel, pulsa **New Database**, ponle un nombre y
confirma. En unos segundos tienes el host, el usuario, la contraseña y la
cadena JDBC en **Database Details**, listos para pegar en LuckPerms,
CoreProtect o cualquier plugin que pida MySQL.

Minecraft no necesita base de datos para funcionar: el mundo y los jugadores
se guardan en archivos. Te hace falta cuando un plugin trabaja con muchos datos
o cuando varios servidores tienen que compartirlos, por ejemplo los rangos de
LuckPerms en toda una red.

## Crear la base de datos

En la pestaña **Databases**, pulsa **New Database**. Encima de la lista verás
cuántas llevas usadas del límite de tu servidor.

![Ventana Create new database del panel con el nombre luckperms escrito y el campo Connection From vacío](../../images/blog/panel/bd-crear.webp)

- **Database name**: un nombre que te diga para qué es, como `luckperms` o
  `coreprotect`. Una base por plugin es más fácil de mantener.
- **Connection From**: desde dónde se permite conectar. **Déjalo vacío** para
  aceptar conexiones desde cualquier sitio.

Pulsa **Create Database** y aparecerá en la lista con su nombre, su usuario y
su endpoint. El panel añade un prefijo al nombre y al usuario (del tipo
`s123_luckperms` y `u123_…`): en los plugins hay que poner el nombre completo,
prefijo incluido.

## Los datos de conexión

Pulsa **Database Details** en la fila de la base de datos:

![Ventana Database connection details con el endpoint, Connections from con el símbolo %, el usuario, la contraseña y la cadena JDBC, y los botones Rotate Password y Close](../../images/blog/panel/bd-detalles.webp)

| Campo | Qué es | Dónde se usa |
| --- | --- | --- |
| **Endpoint** | IP y puerto (`3306`) del servidor MySQL | El *host* o *address* del plugin |
| **Connections from** | `%` significa «desde cualquier IP» | Solo informativo |
| **Username** | El usuario, con su prefijo | El *username* del plugin |
| **Password** | La contraseña generada por el panel | El *password* del plugin |
| **JDBC Connection String** | Todo lo anterior en una línea | Plugins que piden una URL JDBC |

Si un plugin pide el host y el puerto por separado, el endpoint
`123.45.67.89:3306` se reparte en host `123.45.67.89` y puerto `3306`.

## Conectar LuckPerms

LuckPerms guarda los rangos en un archivo local (H2) por defecto. Para pasarlo
a MySQL, abre `plugins/LuckPerms/config.yml` en el
[gestor de archivos](/blog/gestor-archivos-panel-plugins-mods/) y cambia estas
líneas con tus datos:

```yaml
storage-method: MySQL

data:
  address: 123.45.67.89:3306
  database: s123_luckperms
  username: u123_Ab12Cd34Ef
  password: 'tu-contraseña'
```

Pon la contraseña entre comillas simples: las generadas llevan símbolos que, sin
comillas, pueden romper el YAML. Guarda y reinicia el servidor. Si usas una red
con Velocity o BungeeCord, poner los mismos datos en el LuckPerms de cada
servidor hace que todos compartan los rangos.

Si ya tenías rangos creados, expórtalos antes de cambiar con `lp export
rangos` y, tras reiniciar con MySQL, impórtalos con `lp import rangos`.

## Conectar CoreProtect

CoreProtect registra cada bloque puesto y roto, y en un servidor con mucha
gente su base local crece rápido. En `plugins/CoreProtect/config.yml`:

```yaml
use-mysql: true
mysql-host: 123.45.67.89
mysql-port: 3306
mysql-database: s123_coreprotect
mysql-username: u123_Ab12Cd34Ef
mysql-password: tu-contraseña
```

Aquí el host y el puerto van por separado. Reinicia el servidor y mira la
[consola](/blog/comandos-consola-servidor-minecraft/): CoreProtect avisa al
arrancar si no consigue conectar.

## Cambiar la contraseña o borrar la base

- **Rotate Password**, dentro de Database Details, genera una contraseña nueva
  y deja inservible la anterior. Úsalo si la has compartido sin querer, por
  ejemplo en una captura. Después actualízala en cada `config.yml` que la use.
- El **icono de la papelera** borra la base de datos. El panel pide escribir su
  nombre para confirmar y avisa de que es **permanente**: se pierden todos los
  datos y no se pueden recuperar.

## Errores al conectar

- **Access denied for user**: el usuario o la contraseña no coinciden. Copia los
  dos otra vez desde Database Details, con el prefijo, y revisa las comillas de
  la contraseña.
- **Unknown database**: falta el prefijo en el nombre (`luckperms` en vez de
  `s123_luckperms`).
- **Host is not allowed to connect**: pusiste una IP en Connection From y el
  servidor conecta desde otra. Lo más rápido es crear la base de nuevo con ese
  campo vacío.
- **Connection refused o timeout**: el host o el puerto están mal. Copia el
  endpoint tal cual desde Database Details.

Si el servidor deja de arrancar tras el cambio, la guía de
[servidor de Minecraft que no arranca](/blog/servidor-minecraft-no-arranca/)
explica cómo leer el error. ¿Todavía sin servidor? Mira los planes de
[hosting de Minecraft](/tienda/minecraft/).
