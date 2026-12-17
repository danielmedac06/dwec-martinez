# Tarea 10 · Cafetería con patrones

**Autor:** Daniel Martínez Ferreras · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Aplicación de cafetería hecha con HTML, Bootstrap y módulos JavaScript. Para probarla, abre la carpeta `tema10` en Visual Studio Code, inicia Live Server desde `index.html` y añade o quita bebidas del pedido.

## Organización

- `index.html`: carta de bebidas y extras, pedido, total, firma y registro de avisos.
- `js/app.js`: controlador que conecta la carta con el pedido.
- `js/bebidas.js`: factoría de bebidas y decoradores de extras.
- `js/pedido.js`: modelo del pedido con Singleton y Observador.
- `js/vista.js`: funciones que muestran el pedido y actualizan sus observadores.
- `capturas/`: capturas de pantalla de los tres ejercicios.

## Ejercicio 1: módulos

`app.js` carga como módulo e importa las funciones y la clase que necesita. Si escribo `crearBebida("cafe")` directamente en la consola del navegador, aparece `ReferenceError: crearBebida is not defined`: la función está dentro de un módulo y no se convierte automáticamente en una variable global.

![Cafetería y consola del navegador](capturas/a-modulos.png)

## Ejercicio 2: bebida especial y extra

La bebida especial se llama **Especial Daniel**. Como Daniel tiene seis letras, cuesta 1,00 € + 0,10 € × 6 = **1,60 €**. El extra de canela suma 0,30 €, así que Especial Daniel con canela cuesta **1,90 €**.

![Carta y pedido con la bebida especial y canela](capturas/b-especial.png)

## Ejercicio 3: el pedido avisa

El pedido avisa a cuatro observadores cuando cambia:

- `pintarPedido` actualiza las bebidas y el total.
- `pintarContador` actualiza el número de bebidas.
- `anotar` añade una línea al registro.
- `firmar` actualiza el mensaje de atención.

![Pedido actualizado con firma y registro](capturas/c-firma.png)

## Uso de IA

Utilicé IA como apoyo para entender el enunciado y localizar errores en los módulos.