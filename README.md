# Laboratorio 6: Node.js

## Descripción

En este laboratorio se trabajó sobre un servidor base con errores (`servidor-malo.js`).
El objetivo fue identificar, corregir fallos y extender su funcionalidad con nuevas rutas.

---

## Parte 1: Corrección del servidor

Se realizaron las siguientes correcciones:

1. **Configuración de módulos**

   * Se definió `"type": "module"` en el `package.json` para permitir el uso de `import`.

2. **Corrección de sintaxis**

   * Se corrigieron errores de paréntesis en `http.createServer` y en `server.listen`.

3. **Corrección de encoding en `/info`**

   * Se añadió `charset=utf-8` en los headers para evitar problemas con caracteres especiales.

4. **Respuesta en formato JSON en `/info`**

   * Se modificó la ruta para devolver un objeto JSON en lugar de texto plano.

5. **Lectura asíncrona en `/api/student`**

   * Se implementó `fs.readFile` con `await` para leer el archivo `datos.json`.

6. **Creación de archivo `datos.json`**

   * Se añadió un archivo con información de un estudiante para ser consumido por la API.

7. **Corrección del manejo del JSON**

   * Se evitó el uso innecesario de `JSON.stringify` sobre datos que ya estaban en formato JSON.

---

## Parte 2: Mejora del servidor

Se extendió la funcionalidad del servidor con nuevas rutas:

1. **Mejora de `/info`**

   * Ahora devuelve un JSON con las propiedades:

     * Mensaje
     * Curso
     * Tecnología

2. **Nueva ruta `/saludo`**

   * Devuelve un mensaje de bienvenida en texto plano.

3. **Nueva ruta `/api/status`**

   * Devuelve un JSON con:

     * Estado del servidor
     * Puerto en uso
     * Indicador de funcionamiento (ok)

4. **Manejo de errores 404**

   * Se implementó una respuesta que indica la ruta no encontrada e incluye la URL solicitada.

---

## Conclusión

Este laboratorio permitió comprender mejor:

* El manejo de módulos en Node.js
* El uso de servidores HTTP nativos
* Manejo de rutas
* Trabajo con archivos y JSON
* Depuración de errores comunes
