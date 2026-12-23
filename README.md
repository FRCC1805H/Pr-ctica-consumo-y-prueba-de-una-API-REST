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
