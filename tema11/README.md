# Tarea 11 · Escribe menos: de JavaScript a jQuery

**Autor:** Daniel Martinez Ferreras · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta se encuentra la práctica del tablón de avisos realizada con JavaScript y jQuery. Para probarla, hay que abrir `index.html` (versión jQuery) o `vanilla.html` (versión JavaScript) con Live Server.


## Capturas

### a) La página con jQuery

![El tablón con jQuery recién cargado](capturas/a-pagina.png)

La página muestra el tablón de avisos, el contador y los controles. Visualmente es prácticamente igual que la versión realizada con JavaScript normal, ya que ambas utilizan la misma estructura HTML y los mismos estilos.

### b) jQuery en la consola

![La consola con las selecciones](capturas/b-consola.png)

La página carga jQuery desde la versión indicada en el archivo HTML. `jQuery.fn.jquery` permite consultar la versión de jQuery. `$(".aviso")` devuelve una colección de elementos jQuery, mientras que `document.querySelectorAll(".aviso")` devuelve una NodeList de JavaScript con los elementos que tienen esa clase.

### c) Ejercicio 2: eventos

![El tamaño del texto y el buscador](capturas/c-eventos.png)

Se ha probado el botón A+ para aumentar el tamaño del texto y el buscador para filtrar los avisos. En jQuery se utiliza `on()` para gestionar los eventos de los botones de tamaño, mientras que en JavaScript normal se utiliza `addEventListener()`.

### d) Ejercicio 3: el formulario

![El formulario abierto con el error del título](capturas/d-formulario.png)

El panel permite añadir nuevos avisos. Si se intenta publicar sin escribir un título, el campo se marca como inválido y aparece el aviso correspondiente. En jQuery se utiliza `slideToggle()` para abrir y cerrar el panel, mientras que en JavaScript normal se modifica la clase `d-none`.

### e) Ejercicio 4: las preguntas frecuentes

![Una pregunta frecuente abierta](capturas/e-faq.png)

Al pulsar una pregunta frecuente, se comprueba su estado mediante el atributo `aria-expanded`. Según ese estado, se muestra u oculta la respuesta correspondiente.

## Reflexión

Con esta práctica he aprendido a utilizar jQuery para realizar las mismas tareas que con JavaScript normal, pero con una sintaxis más sencilla y compacta.

Donde más se nota la diferencia es al seleccionar elementos, gestionar eventos y modificar clases. También resulta cómodo utilizar métodos como `slideToggle()`, `slideDown()` y `fadeOut()` para realizar efectos de animación.

En algunos bloques la diferencia de líneas no es tan grande, porque la lógica del programa sigue siendo la misma. Sin embargo, jQuery facilita la escritura del código y permite trabajar con los elementos del HTML de una forma más directa.

La práctica me ha servido para comparar las dos formas de trabajar y entender mejor cómo funciona jQuery.


## Uso de IA

Se ha utilizado la IA como herramienta de apoyo para comprender las instrucciones de la práctica.