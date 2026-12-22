---
title: "Dar acceso al panel a un amigo: subusuarios"
description: "Añade subusuarios a tu servidor sin compartir tu contraseña: permisos por grupos, plantillas reutilizables y acceso que caduca solo cuando tú digas."
pubDate: 2026-12-21
updatedDate: 2026-12-21
author: "Equipo de Vhost"
game: "Minecraft"
category: "Panel"
cover: "../../images/blog/portadas/subusuarios-dar-acceso-panel.webp"
level: "Principiante"
summary:
  - "Los subusuarios entran al panel con su propia cuenta y solo ven lo que tú les permitas."
  - "Se añaden en la pestaña Users con su correo y una lista de permisos agrupados por sección."
  - "La fecha de caducidad opcional retira el acceso sola: ideal para un ayudante temporal."
  - "Los presets guardan combinaciones de permisos para no marcarlas una a una cada vez."
faqs:
  - question: "¿Mi amigo necesita una cuenta en Vhost para ser subusuario?"
    answer: "No hace falta que la tenga antes. Pones su correo en la pestaña Users y, si no tiene cuenta, el panel le envía un email para crear su contraseña. Si ya la tenía, el servidor aparece directamente en su lista."
  - question: "¿Qué permisos le doy a alguien que solo tiene que reiniciar el servidor?"
    answer: "Los del grupo CONTROL: console, start, stop y restart. Con eso puede encender, apagar, reiniciar y escribir comandos, pero no tocar archivos, copias de seguridad ni la configuración."
  - question: "¿Un subusuario puede quitarme el servidor o darse más permisos?"
    answer: "No. Un subusuario nunca puede editar su propia cuenta ni dar permisos que él no tenga. Tú sigues siendo el dueño, y puedes cambiar o quitar su acceso en cualquier momento desde la pestaña Users."
  - question: "¿Puedo ver qué ha hecho un subusuario?"
    answer: "Sí. La pestaña Activity registra las acciones hechas en el servidor con el usuario que las hizo, el evento, la IP y la hora, y se puede filtrar."
---

Para dar acceso a tu servidor a un amigo sin pasarle tu contraseña, añádelo
como **subusuario** en la pestaña **Users** del panel de Vhost: entra con su
propia cuenta y solo puede tocar lo que marques, por ejemplo encender y
reiniciar el servidor. Puedes ponerle fecha de caducidad y quitarle el acceso
cuando quieras.

Compartir tu contraseña es peor en todo: da acceso a todo, incluida la
facturación, y no deja saber quién hizo qué.

## Añadir un subusuario

Ve a la pestaña **Users** y pulsa **New user**:

![Ventana Create new subuser del panel con el correo del amigo, la fecha de caducidad opcional, el buscador de permisos y el grupo CONTROL marcado con console, start, stop y restart](../../images/blog/panel/subusuario-crear.webp)

- **User Email**: el correo de tu amigo. Si no tiene cuenta en el panel, le
  llegará un email para crear su contraseña.
- **Expiration Date (Optional)**: el día en que el panel le quitará el acceso
  solo. Déjalo vacío si es permanente.
- **Permisos**: marca los que necesite y pulsa **Invite User**.

## Los permisos, por grupos

Los permisos vienen agrupados por la sección del panel que controlan. Cada
grupo tiene una casilla que lo marca entero, y arriba hay un buscador y un
**Select all permissions**.

| Grupo | Qué permite |
| --- | --- |
| **CONTROL** | Escribir en la consola, encender, apagar y reiniciar |
| **USER** | Ver, crear, editar y borrar otros subusuarios |
| **FILE** | Ver, crear, editar, borrar y comprimir archivos, y entrar por SFTP |
| **BACKUP** | Crear, descargar, restaurar y borrar copias |
| **ALLOCATION** | Gestionar los puertos de la pestaña Network |
| **STARTUP** | Ver y cambiar el arranque, incluida la versión de Java |
| **DATABASE** | Gestionar bases de datos |
| **SCHEDULE** | Gestionar tareas programadas |
| **SETTINGS** | Renombrar y reinstalar el servidor |
| **ACTIVITY** | Ver el registro de actividad |
| **PLAYERS** | Ver jugadores y actuar sobre ellos |
| **MCMOTD**, **MCICON**, **DATAPACKS**, **TEBEX** | Las pestañas de MOTD, icono, datapacks y Tebex |

Los permisos de **USER** tienen un límite de seguridad: un subusuario nunca
puede editar su propia cuenta ni dar permisos que él no tenga. No hay forma
de que se suba de rango.

## Tres perfiles que funcionan

- **Ayudante de reinicios**: solo **CONTROL**. Puede encender, apagar,
  reiniciar y usar la consola, y nada más.
- **Moderador**: **CONTROL** y **PLAYERS**. Gestiona jugadores sin tocar
  archivos.
- **Co-administrador de confianza**: **CONTROL**, **FILE**, **BACKUP** y
  **SCHEDULE**. Puede instalar plugins y hacer copias. Antes de darle **FILE**,
  piensa que podrá borrar el mundo.

**SETTINGS** incluye reinstalar el servidor, que puede borrar archivos. Es el
permiso que menos conviene repartir.

## Presets: plantillas de permisos

Si sueles dar los mismos permisos, el botón **Presets** de la pestaña Users
te deja guardarlos como plantilla (*Create preset*) y aplicarlos al crear el
siguiente subusuario sin marcar las casillas una a una.

## Revisar y quitar accesos

La lista de la pestaña Users muestra cada subusuario con su correo, la fecha
de alta, la de **caducidad** y si tiene activada la **verificación en dos
pasos (2FA)**. Desde **Modify permissions** cambias lo que puede hacer, y
desde ahí mismo lo eliminas.

Para saber quién ha hecho qué, abre la pestaña **Activity**: registra cada
acción con el usuario, el evento, la IP y la hora, con filtros para buscar.

## Y los jugadores, aparte

Los subusuarios son para gestionar el **panel**. Para decidir quién puede
**entrar a jugar**, lo que buscas es la [whitelist](/blog/whitelist-servidor-minecraft/).
Si tu amigo necesita subir archivos con FileZilla, con el permiso **sftp** del
grupo FILE puede [conectarse por SFTP](/blog/conectar-sftp-filezilla-winscp/)
con su propia cuenta. Si aún no tienes servidor, mira los planes de
[hosting de Minecraft](/tienda/minecraft/).
