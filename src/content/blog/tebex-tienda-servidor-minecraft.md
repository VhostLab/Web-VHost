---
title: "Conectar tu tienda Tebex al servidor de Minecraft"
description: "Vincula tu tienda Tebex con el servidor desde el panel de Vhost: dónde está la clave secreta, cómo se protege y qué normas de Mojang respetar al vender."
pubDate: 2026-12-21
updatedDate: 2026-12-21
author: "Equipo de Vhost"
game: "Minecraft"
category: "Administración"
cover: "../../images/blog/portadas/tebex-tienda-servidor-minecraft.webp"
level: "Intermedio"
summary:
  - "Tebex es la plataforma de tiendas más usada en servidores de Minecraft: rangos, cosméticos y donaciones."
  - "En la pestaña Tebex del panel se conecta la tienda con la clave secreta del game server de Tebex."
  - "La clave se guarda cifrada, no se vuelve a mostrar y el panel la comprueba con Tebex antes de guardarla."
  - "Las normas de uso comercial de Mojang no permiten vender ventajas que afecten al juego: vende cosméticos y apoyo."
faqs:
  - question: "¿Dónde encuentro la clave secreta de Tebex?"
    answer: "En el panel de creador de Tebex, en creator.tebex.io, apartado Game Servers. Edita el servidor que corresponde al tuyo, o créalo si no existe, y copia su Secret Key: un código largo de letras y números."
  - question: "¿Es seguro pegar la clave de Tebex en el panel?"
    answer: "La clave se guarda cifrada, no se vuelve a mostrar nunca y el panel solo la usa para hablar con Tebex en nombre de ese servidor. Aun así, trátala como una contraseña: no la compartas ni la pegues en capturas."
  - question: "¿Puedo vender rangos con ventajas en mi servidor de Minecraft?"
    answer: "Las normas de uso comercial de Mojang no permiten vender ventajas que den superioridad en el juego. Lo habitual y permitido es vender cosméticos, accesos que no afecten al equilibrio o aceptar donaciones. Revisa las normas oficiales de Minecraft antes de montar la tienda."
---

Para conectar una tienda de **Tebex** con tu servidor de Minecraft necesitas
la *Secret Key* de su game server, que está en creator.tebex.io → Game
Servers. En el panel de Vhost se pega en la pestaña **Tebex**, que la comprueba
con Tebex y la guarda cifrada.

Tebex es la plataforma con la que muchos servidores de Minecraft montan su
tienda: rangos cosméticos, accesos a eventos o donaciones para pagar el
servidor.

## Antes de empezar

Necesitas una tienda creada en Tebex y, dentro de ella, un **game server**
que represente a tu servidor. Si aún no lo tienes, créalo desde el panel de
creador de Tebex: te pedirá un nombre y te dará una **clave secreta**.

## Conectar la tienda

Abre la pestaña **Tebex** del panel:

![Pestaña Tebex del panel con los cuatro pasos para conectar la tienda, el campo Secret key y el botón Connect](../../images/blog/panel/tebex-conectar.webp)

Los pasos vienen escritos en la propia pantalla:

1. Abre el panel de creador de Tebex: **creator.tebex.io → Game Servers**.
2. Edita el game server que corresponde a este servidor, o créalo.
3. Copia su **Secret Key**, un código largo de letras y números.
4. Pégalo en el campo **Secret key** y pulsa **Connect**.

El panel **comprueba la clave con Tebex antes de guardarla**, así que si te
has dejado un carácter al copiarla, te lo dirá en el momento.

Una vez conectada, según indica la propia pestaña, desde ahí se gestionan
las ventas, los jugadores y la tienda vinculada a ese servidor sin salir del
panel.

## Tu clave, a salvo

La clave secreta da acceso a tu tienda, así que el panel la trata como una
contraseña:

- Se guarda **cifrada**.
- **No se vuelve a mostrar** una vez guardada, ni a ti.
- Solo se usa para hablar con Tebex **en nombre de ese servidor**.

Si das acceso al panel a otras personas, el grupo de permisos **TEBEX** de
los [subusuarios](/blog/subusuarios-dar-acceso-panel/) decide quién puede
ver la tienda y quién puede gestionarla.

## Entregar las compras dentro del juego

Para que lo que alguien compra le llegue dentro del juego (un rango, un
objeto cosmético), el servidor necesita además el **plugin oficial de Tebex**
con la misma clave. Instálalo como cualquier
[plugin desde el panel](/blog/instalar-plugins-panel/) o subiéndolo a
`plugins`, y vincúlalo desde la [consola](/blog/comandos-consola-servidor-minecraft/):

```
tebex secret TU_CLAVE_SECRETA
```

## Qué puedes vender

Minecraft tiene **normas de uso comercial**: puedes cobrar, pero no vender
ventajas que den superioridad en el juego frente a quien no paga. En la
práctica, lo que funciona y está permitido:

- **Cosméticos**: partículas, sombreros, colores de nombre en el chat.
- **Accesos** que no rompen el equilibrio: un evento especial, una zona
  decorativa.
- **Donaciones** para mantener el servidor, con un agradecimiento visible.

Antes de abrir la tienda, léete las normas oficiales de Minecraft sobre uso
comercial: un servidor que las incumple se arriesga a problemas con Mojang.

## Aparte: el plan del servidor

Una tienda no hace un servidor rentable si el servidor va a tirones. Si estás
empezando a cobrar, revisa que tu plan de [hosting de Minecraft](/tienda/minecraft/) da
para los jugadores que esperas.
