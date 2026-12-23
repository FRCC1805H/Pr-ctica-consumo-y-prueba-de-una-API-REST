# Práctica guiada: consumo y prueba de una API REST

Sitio de práctica de Ingeniería Web conectado con [DummyJSON](https://dummyjson.com/docs/products). Incluye un catálogo en tabla, cuatro consultas GET, una prueba POST, una DELETE y la consulta posterior para comprobar que las mutaciones de demostración no persisten. Funciona con HTML, CSS y JavaScript; no necesita instalar paquetes.

## Abrir y ejecutar en Windows

1. Abre la carpeta del proyecto en Visual Studio Code: **Archivo → Abrir carpeta…**.
2. Selecciona `taller-api-rest`.
3. Ejecuta **Terminal → Ejecutar tarea… → Abrir servidor local**.
4. En el navegador visita [http://127.0.0.1:8000/](http://127.0.0.1:8000/) y pulsa **Consultar productos**.
5. Deja abierta la terminal del servidor mientras usas la página. Para detenerlo, vuelve a la terminal y pulsa `Ctrl+C`.

Si Python no está disponible, abre `index.html` directamente. El servidor local es la opción recomendada para tener una URL estable mientras tomas evidencias.

## Contenido de la interfaz

- **Catálogo:** cinco productos en una tabla con ID, imagen, nombre, categoría, precio, valoración y stock. La página informa el estado de carga o el error de conexión.
- **Exploración de endpoints:** botones para ejecutar `GET /products?limit=5`, `GET /products/1`, `GET /products/search?q=phone` y `GET /products/999999`. Se muestran método, URL, estado y campos JSON relevantes.
- **Laboratorio HTTP:** solicita `POST /products/add`, `DELETE /products/1` y vuelve a consultar `GET /products/1`.
- **Interfaz adaptable:** conserva las tablas y controles en pantallas estrechas, con desplazamiento horizontal cuando hace falta.

El contenido externo se incorpora con nodos DOM y `textContent`; no se interpreta como HTML. Si la solicitud de red falla, la página muestra un mensaje sin borrar la interfaz.

## Endpoints y campos que se deben observar

| Método | Endpoint | Qué observar |
|---|---|---|
| GET | `https://dummyjson.com/products?limit=5` | `products`, `total`, `skip`, `limit`; en cada producto `id`, `title`, `category`, `price` |
| GET | `https://dummyjson.com/products/1` | Datos directos de un producto, por ejemplo `id`, `title`, `category` y `price` |
| GET | `https://dummyjson.com/products/search?q=phone` | Arreglo `products`, total y registros coincidentes |
| GET | `https://dummyjson.com/products/999999` | Estado de error 404 y mensaje de recurso no encontrado |
| POST | `https://dummyjson.com/products/add` | JSON ficticio enviado y producto de respuesta con un ID asignado |
| DELETE | `https://dummyjson.com/products/1` | Objeto de respuesta con `isDeleted` y `deletedOn` |
| GET | `https://dummyjson.com/products/1` después de DELETE | El producto se puede volver a consultar; el cambio DELETE es simulado |

La página y la colección de Postman muestran el código realmente recibido al ejecutar. El 404 de un ID inexistente es una respuesta HTTP recibida y no significa por sí mismo que el servidor esté desconectado. DummyJSON indica que las operaciones POST, PUT/PATCH y DELETE de esta API son de ejemplo y no modifican de forma permanente los datos.

## Entregables

| Entregable | Archivo o carpeta |
|---|---|
| Página funcional | `index.html`, `app.js`, `colores/colores.css`, `estilos/estilos.css` |
| Respuestas a cinco preguntas y conclusión de 3–5 líneas | `ANALISIS.md` y `Informe_Analisis_API_REST.docx` |
| Colección importable con siete solicitudes | `postman_collection.json` |
| Capturas tomadas por quien realiza la práctica | `evidencias/` |
| Guía de ejecución y descripción | `README.md` |
| Paquete ZIP del proyecto | [`entregables/Taller_API_REST.zip`](entregables/Taller_API_REST.zip) |

### Organización del diseño

```text
taller-api-rest/
├── index.html
├── app.js
├── colores/
│   └── colores.css       # paleta, superficies y colores semánticos
├── estilos/
│   └── estilos.css       # tipografía, tabla, controles y adaptación móvil
├── ANALISIS.md
├── Informe_Analisis_API_REST.docx
├── postman_collection.json
└── evidencias/
```

## Colección Postman

En Postman selecciona **Import**, arrastra `postman_collection.json` y abre la colección **Taller consumo API REST - DummyJSON**. Ejecuta cada solicitud y toma las capturas con el método, URL, estado y cuerpo de respuesta visibles. La colección lleva datos ficticios y no envía información personal.

Las consultas GET y las pruebas POST/DELETE también se pueden hacer en la página local, aunque la captura de Postman solicitada por el taller se debe realizar en Postman.

## Evidencias pendientes de captura

Las imágenes de Postman deben corresponder a solicitudes reales ejecutadas desde el equipo que entrega el taller. Guarda allí capturas propias del catálogo y de las solicitudes requeridas. La lista recomendada está en [`evidencias/README.md`](evidencias/README.md); no agregues imágenes recreadas ni respuestas inventadas.

## Referencias

- [DummyJSON, productos y ejemplos de mutaciones](https://dummyjson.com/docs/products)
- [MDN, códigos de estado HTTP](https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Status)
- [MDN, métodos de petición HTTP](https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Methods)
- [MDN, introducción a las APIs web](https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction)
