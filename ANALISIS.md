# Análisis de resultados

## 1. Colección y producto específico

`GET /products?limit=5` consulta una colección y devuelve un objeto con `products`, `total`, `skip` y `limit`. `GET /products/1` identifica un recurso por su ID y devuelve los campos de ese único producto.

## 2. Conversión del JSON

La respuesta se recibe como JSON. `response.json()` la convierte en objetos y arreglos de JavaScript para que el programa pueda leer campos como `body.products` y `product.price`, y crear con ellos filas de la tabla.

## 3. Código 404

404 indica que el servidor no encontró el recurso solicitado. La petición sí obtuvo una respuesta HTTP, por lo que ese resultado no significa que todo el servidor haya dejado de funcionar.

## 4. Persistencia de POST

No. DummyJSON explica que POST simula la creación y devuelve un producto ficticio con ID, pero no lo añade de forma permanente al servidor. Una respuesta satisfactoria no demuestra que los datos se hayan guardado.

## 5. Uso de GET para eliminar

GET se usa para recuperar datos. DELETE expresa la intención de eliminar un recurso. Usar GET para borrar mezclaría la consulta con un cambio de estado y haría menos clara la operación.

## Conclusión personal

Aprendí a consultar una API REST y mostrar su JSON en una tabla legible. Observé cómo los métodos y códigos HTTP describen el resultado de cada solicitud. También comprobé que las operaciones de demostración no guardan cambios. El manejo de errores ayuda a informar cuando el recurso no está disponible.

## Fuentes consultadas

- [DummyJSON, endpoints de productos y mutaciones simuladas](https://dummyjson.com/docs/products)
- [MDN, códigos de estado HTTP](https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Status)
- [MDN, métodos de petición HTTP](https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Methods)
- [MDN, introducción a las APIs web](https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction)
