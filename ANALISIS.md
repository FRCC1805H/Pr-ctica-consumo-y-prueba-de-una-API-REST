# Análisis de resultados

**1. ¿Qué diferencia existe entre el endpoint de una colección y el de un producto específico?**  
`GET /products?limit=5` consulta una colección y devuelve un objeto con la lista `products`, además de `total`, `skip` y `limit`. `GET /products/1` identifica un recurso individual mediante su ID y devuelve directamente los campos de ese producto.

**2. ¿Por qué es necesario convertir la respuesta del servicio a un objeto JavaScript antes de utilizar sus campos?**  
La respuesta HTTP llega como texto JSON. `response.json()` analiza ese texto y crea valores JavaScript (objetos y arreglos) que el programa puede recorrer y consultar, por ejemplo `body.products` o `product.price`.

**3. ¿Qué significa recibir un código 404? ¿Implica que el servidor dejó de funcionar?**  
404 significa que el servidor no encontró el recurso solicitado. No implica que el servidor esté caído: el servidor respondió a la petición y comunicó que esa ruta o identificador no existe.

**4. Si una solicitud POST recibe una respuesta de creación, ¿podemos concluir que el producto quedó almacenado permanentemente en DummyJSON? Justifique.**  
No. DummyJSON documenta estas mutaciones como simuladas: POST devuelve una representación creada para practicar, pero no persiste el cambio. Una respuesta HTTP exitosa describe el resultado de esa solicitud, no garantiza almacenamiento permanente.

**5. ¿Por qué no sería apropiado utilizar GET para eliminar un producto?**  
GET se define para recuperar una representación y debe ser seguro, sin cambios intencionales en el estado del servidor. DELETE expresa la solicitud de eliminar el recurso y hace explícita la intención de modificarlo.

**Conclusión personal**  
En esta práctica observé cómo una página puede consultar una API pública y convertir su JSON en tarjetas legibles. También comprobé que el método HTTP y el código de estado ayudan a interpretar cada operación. Las respuestas simuladas de DummyJSON son útiles para aprender, aunque no reemplazan una base de datos persistente. El manejo de errores permite informar al usuario cuando el recurso no está disponible.
