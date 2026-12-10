# Tarea 9 · Laboratorio de eventos
Daniel Martínez Ferreras · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

## Descripción

En esta carpeta se encuentra la tarea 9 de DWEC, llamada Laboratorio de eventos. En ella se trabajan diferentes formas de gestionar eventos con JavaScript, como los eventos de ratón, teclado, captura, burbujeo y delegación. También se utilizan expresiones regulares para validar datos y cookies para guardar las preferencias del usuario.

Para ejecutar la página, hay que abrir la carpeta en Visual Studio Code, iniciar Live Server pulsando **Go Live** y abrir la página en el navegador. Se recomienda tener abierta la consola del navegador (F12) para comprobar los mensajes de cada ejercicio.

## Capturas

### a) La página recién cargada

![Página recién cargada](capturas/a-pagina.png)

Al abrir la página aparecen las seis tarjetas correspondientes a los ejercicios de la tarea. En la parte superior se muestra el nombre del alumno y el título Laboratorio de eventos. Los ejercicios permiten probar los diferentes eventos de JavaScript. En el ejercicio 6 aparecen las preferencias iniciales, sin cookies guardadas.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

![Ejercicios 1 y 2](capturas/b-ej1-ej2.png)

En el ejercicio 1 se comparan tres formas de gestionar eventos: el atributo `onclick`, la propiedad `.onclick` y `addEventListener()`.

Con `.onclick` solamente aparece una línea porque al asignar un segundo manejador se sustituye el primero. En cambio, con `addEventListener()` se pueden añadir varios manejadores al mismo evento y todos se ejecutan.

El botón «Solo una vez» utiliza `{ once: true }`, por lo que su evento solamente se ejecuta una vez.

En el ejercicio 2 se trabaja con el teclado. `e.key` muestra el carácter o nombre de la tecla pulsada, mientras que `e.code` identifica la posición física de la tecla en el teclado.

También se utiliza `preventDefault()` para impedir que se escriban letras u otros caracteres que no sean cifras en el campo del código postal. Las teclas especiales siguen funcionando.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

![Ejercicios 3 y 4](capturas/c-ej3-ej4.png)

En el ejercicio 3 se comprueba cómo funcionan las fases de captura y burbujeo. Al pulsar en la caja interior, el evento pasa primero por las cajas exteriores durante la captura y después vuelve desde la interior hacia las exteriores durante el burbujeo.

`e.target` indica el elemento donde se ha producido originalmente el clic, mientras que `e.currentTarget` indica el elemento que está ejecutando el manejador en ese momento.

Con `stopPropagation()` se detiene la propagación del evento al llegar a la caja del medio.

En el ejercicio 4 se utiliza la delegación de eventos. En lugar de añadir un evento a cada idea, se añade un único manejador a la lista completa. De esta manera, las ideas nuevas también responden a los clics sin necesidad de asignarles eventos individualmente.

Se pueden tachar las ideas para marcarlas como realizadas o eliminarlas con el botón correspondiente.

### d) Ejercicio 5: expresiones regulares

![Ejercicio 5](capturas/d-ej5-regex.png)

En este ejercicio se utilizan expresiones regulares para comprobar diferentes formatos de datos:

- **DNI:** ocho cifras seguidas de una letra.
- **Código postal:** cinco cifras, empezando por un número de provincia entre 01 y 52.
- **Teléfono:** nueve cifras y comenzando por 6, 7, 8 o 9.
- **Matrícula:** cuatro cifras y tres consonantes.
- **Correo electrónico:** texto, una arroba, un dominio y una extensión de al menos dos letras.

Los campos se muestran en verde cuando el formato es correcto y en rojo cuando es incorrecto.

Los símbolos `^` y `$` sirven para indicar el principio y el final del texto. Así se comprueba que todo el contenido cumple el formato y no solamente una parte.

También se utiliza `match()` para contar los teléfonos encontrados y `replace()` para ocultarlos mediante asteriscos. La letra `g` de la expresión regular permite encontrar y sustituir todas las coincidencias. Si se elimina, solamente se sustituye la primera.

### e) Ejercicio 6: preferencias en cookies

![Ejercicio 6](capturas/e-ej6-cookies.png)

En el último ejercicio se utilizan cookies para guardar el nombre del usuario y su preferencia de tema claro u oscuro.

Al guardar las preferencias, se crean dos cookies llamadas `nombre` y `tema`. Después, al recargar la página, JavaScript lee las cookies y recupera los datos guardados para mostrar el saludo y aplicar el tema seleccionado.

En `document.cookie` se pueden consultar las cookies almacenadas.

Los atributos utilizados son:

- `max-age`: establece cuánto tiempo dura la cookie, en este caso 30 días.
- `path=/`: permite que la cookie esté disponible en toda la página.
- `SameSite=Lax`: establece una política de envío de cookies para reducir ciertos riesgos en solicitudes entre sitios.

Para borrar las cookies se utiliza `max-age=0`. También se puede pulsar el botón «Borrar cookies» para eliminar las preferencias guardadas.

## Reflexión

Con esta tarea he aprendido cómo funcionan los eventos en JavaScript y las diferentes formas de utilizarlos. El burbujeo permite que un evento suba desde el elemento donde se produce hasta sus elementos superiores, y gracias a esto podemos utilizar la delegación de eventos. La delegación es útil porque permite controlar muchos elementos con un único manejador, incluso los que se crean después. También he aprendido a utilizar expresiones regulares para validar datos, aunque esta comprobación en el navegador no es suficiente por sí sola y también debería realizarse en el servidor. Por último, he aprendido a guardar preferencias con cookies. Guardaría datos sencillos, como el nombre o el tema elegido, pero nunca contraseñas, datos bancarios ni información personal sensible.

## Uso de IA

He utilizado la Inteligencia Artificial como herramienta de apoyo para completar y comprobar errores en el código JavaScript de los seis ejercicios. También me ha ayudado a comprender algunos conceptos, como los eventos, la delegación, las expresiones regulares y las cookies. 