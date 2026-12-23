# Evidencias del taller

Guarda aquí capturas tomadas durante la ejecución de la práctica. Deben ser imágenes reales de tu página y de Postman. No se deben reemplazar con imágenes recreadas.

## Capturas sugeridas

1. `01-catalogo.png`: página local con la tabla de cinco productos y el estado HTTP visible. Ejecuta la actividad con conexión a Internet.
2. `02-get-coleccion.png`: Postman con `GET /products?limit=5`, el estado y el objeto de respuesta visibles.
3. `03-get-detalle.png`: `GET /products/1`, estado y datos del producto.
4. `04-get-busqueda.png`: `GET /products/search?q=phone`, estado y lista de resultados.
5. `05-get-no-encontrado.png`: `GET /products/999999`, estado 404 y cuerpo con el mensaje de error.
6. `06-post.png`: `POST /products/add`, JSON ficticio enviado y respuesta visible.
7. `07-delete-y-consulta.png`: `DELETE /products/1` con la respuesta de eliminación. Si el espacio de la captura lo permite, incluye una segunda pestaña o una captura adicional de `GET /products/1` después del DELETE para demostrar que el producto continúa disponible.

En Postman importa `../postman_collection.json`. Para que las capturas sean legibles, amplía el panel de respuesta y deja a la vista método, URL y código HTTP. El taller permite agrupar solicitudes relacionadas en una captura si cada dato permanece legible.

## Análisis de resultados

### 1. Colección y producto específico

Con `GET /products?limit=5` pido una colección, y la respuesta trae la lista `products` además de los datos `total`, `skip` y `limit`. En cambio, `GET /products/1` apunta a un solo recurso mediante su ID y devuelve únicamente los campos de ese producto.

### 2. Conversión de la respuesta JSON

El método `response.json()` lee el JSON que llega del servidor y lo transforma en objetos y arreglos de JavaScript. Gracias a eso, el programa puede acceder a `body.products` y a `product.price` para armar las filas de la tabla.

### 3. Significado del código 404

Un 404 quiere decir que el servidor no encontró el recurso que se le pidió. Aun así, la petición sí obtuvo una respuesta HTTP, por lo que este código, por sí solo, no significa que el servidor esté caído o desconectado.

### 4. ¿POST garantiza que se guardó el producto?

No. DummyJSON solo simula la creación: responde con un producto ficticio que tiene un ID, pero no lo guarda de forma permanente en el servidor. Que la respuesta sea exitosa no prueba que el dato haya quedado almacenado.

### 5. ¿Por qué no usar GET para eliminar?

Porque GET está pensado para obtener datos, mientras que DELETE deja claro que se quiere eliminar un recurso. Si se usara GET para borrar, una simple consulta terminaría cambiando el estado del servidor y la operación se entendería peor.

### Conclusión personal

Con esta práctica aprendí a consultar una API REST y a mostrar en una tabla los datos que devuelve en JSON. También vi que el método y el código de estado HTTP ayudan a entender qué se pidió y qué pasó con la solicitud. Algo que comprobé es que en DummyJSON los cambios son simulados, así que no quedan guardados. Por último, manejar los errores sirve para avisar al usuario cuando un recurso no está disponible.
