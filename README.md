# Práctica guiada: consumo y prueba de una API REST

Interfaz académica en HTML, CSS y JavaScript que consulta DummyJSON, presenta cinco productos y permite probar GET, POST y DELETE desde el navegador. No requiere instalación de dependencias.

## Ejecutar

Abre `index.html` en un navegador con conexión a Internet. Presiona **Consultar productos**. Para evitar restricciones del navegador con archivos locales, también puedes iniciar un servidor estático desde esta carpeta:

```powershell
python -m http.server 8000
```

Después abre `http://localhost:8000`.

## Actividades y resultados de referencia

| Método | Endpoint | Resultado observado | Campos de interés |
|---|---|---|---|
| GET | `/products?limit=5` | 200 OK | `products` (arreglo), `total`, `skip`, `limit`; cada producto contiene `id`, `title`, `category`, `price` |
| GET | `/products/1` | 200 OK | Objeto individual con `id`, `title`, `category`, `price`, entre otros |
| GET | `/products/search?q=phone` | 200 OK | `products`, `total`, `skip`, `limit`; lista filtrada por búsqueda |
| GET | `/products/999999` | 404 Not Found esperado | Mensaje de recurso no encontrado; el servidor sigue respondiendo |
| POST | `/products/add` | 201 Created esperado | La documentación muestra la representación ficticia del producto y un ID asignado |
| DELETE | `/products/1` | 200 OK esperado | La documentación muestra la respuesta simulada con `isDeleted` y `deletedOn` |
| GET | `/products/1` después de DELETE | 200 OK esperado | El producto original continúa presente porque la mutación no se persiste |

La documentación advierte que POST, PUT/PATCH y DELETE simulan las operaciones y no guardan cambios de forma permanente. Las pruebas POST y DELETE no envían información personal. La zona **Prueba una solicitud** del sitio permite repetir POST, DELETE y GET y muestra el estado real recibido al momento de la prueba. Los códigos POST y DELETE de la tabla son los esperados según la semántica HTTP; deben verificarse y capturarse en Postman al ejecutar la colección.

## Archivos de entrega

- `index.html`, `styles.css`, `app.js`: interfaz funcional. Los valores recibidos se incorporan con `textContent` y nodos DOM, no con `innerHTML`.
- `ANALISIS.md`: respuestas a las cinco preguntas y conclusión personal breve.
- `postman_collection.json`: colección importable con las cuatro consultas GET y las pruebas POST/DELETE/GET posterior.
- `evidencias/`: instrucciones para guardar capturas reales. No se incluyen capturas inventadas.

## Referencias

- [DummyJSON, productos](https://dummyjson.com/docs/products)
- [MDN, códigos de estado HTTP](https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Status)
- [MDN, métodos HTTP](https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Methods)
- [MDN, introducción a las APIs web](https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction)
