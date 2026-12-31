# Pocket Gamer · Archivo iOS

Extensión de escritorio para Chrome y Edge que permite recorrer el archivo de iOS de Pocket Gamer por fecha y leer los artículos en una vista compacta. Usa Manifest V3 y funciona sin compilación, dependencias ni servidor propio.

[Explorar el archivo](https://www.pocketgamer.com/ios/?page=1987) · [Leer la reseña de Chopper](https://www.pocketgamer.com/chopper/review/)

## Instalación

1. Guarda el proyecto en una carpeta permanente.
2. Abre `chrome://extensions` o `edge://extensions` y activa el modo de desarrollador.
3. Pulsa **Cargar descomprimida** y selecciona la carpeta `extension`, que contiene `manifest.json`.
4. Recarga las pestañas de Pocket Gamer que ya estuvieran abiertas.

Para actualizar, aplica los cambios en la misma carpeta, pulsa **Recargar** en la ficha de la extensión y actualiza las pestañas. Para volver a la web normal en todo el sitio, desactiva la extensión y recarga.

## Buscar un juego

- **Cuadrícula.** Carga hasta diez páginas consecutivas sin esperar al scroll. Cada grupo corresponde a una página de Pocket Gamer. Las reseñas llevan estrellas sobre la imagen. Si se interrumpe una descarga, **Reintentar** continúa desde la página pendiente.
- **Navegación.** Usa **Recientes** y **Antiguos** para moverte por bloques o escribe una página y pulsa **Ir**. Con Ctrl + clic puedes abrir un artículo sin perder la posición en la cuadrícula.
- **Fecha.** Selecciona un día y pulsa **Buscar fecha**. La extensión compara las fechas de distintas páginas y descarta la mitad del intervalo en cada paso. Para unas 2.000 páginas suele necesitar unas doce consultas. Respeta el día publicado sin convertir la zona horaria.
- **Resultados.** Las coincidencias se resaltan en el bloque. Si no encuentra el día exacto, muestra una página cercana. La búsqueda presupone orden cronológico descendente. Las actualizaciones del índice pueden desplazar resultados, por lo que conviene guardar el enlace permanente del artículo.

## Leer un artículo

La versión 1.2 reúne en una columna el título, la fecha, la firma, las plataformas, las imágenes y el texto. Las reseñas incluyen estrellas y veredicto cuando Pocket Gamer los publica. Si el artículo contiene un identificador de iOS, se muestra un enlace a la App Store. Los juegos antiguos pueden haber sido retirados.

**Archivo iOS** vuelve al bloque de origen si el navegador comunica su dirección. En caso contrario abre el inicio del índice. El botón Atrás del navegador permite recuperar la navegación anterior.

**Ver original** abre el artículo con `?page=1`. Resulta útil para consultar galerías, vídeos o listas que dependen de JavaScript. El lector conserva las entradas presentes en el HTML y convierte los vídeos compatibles en enlaces. La vista original puede mostrar publicidad.

## Alcance y privacidad

La extensión solicita acceso a `https://www.pocketgamer.com/*` para leer el HTML y aplicar una política de seguridad al documento principal. La regla limita scripts, marcos y objetos en el índice `/ios/` y en rutas de dos segmentos con barra final y sin consulta, como `/chopper/review/`.

El lector solo sustituye la página cuando detecta una estructura de artículo con título y cuerpo. La regla de seguridad se aplica antes de conocer el HTML, así que también puede afectar a funciones interactivas de otras páginas con ese patrón de URL. Los artículos de otras plataformas que compartan el formato también se simplifican.

La extensión no guarda historial ni incorpora analítica. Las consultas de páginas se dirigen a Pocket Gamer. Las imágenes se solicitan a sus servidores de origen, que pueden ser de terceros.

## Estructura

| Archivo | Función |
| --- | --- |
| `extension/manifest.json` | Versión, permisos y registro de scripts |
| `extension/rules.json` | Política de seguridad por ruta |
| `extension/archivo.js` | Cuadrícula, navegación y búsqueda por fecha |
| `extension/articulo.js` | Lectura de noticias, reseñas y listas |

## Comprobación manual

1. Abre el archivo y comprueba que carga las páginas del bloque sin desplazarte.
2. Busca una fecha visible y comprueba el resaltado.
3. Abre **Chopper Review**. Comprueba la fecha del 22 de julio de 2008, la puntuación de 4 sobre 5, la imagen, el veredicto y el identificador de App Store `284896685`.
4. Prueba **Ver original** y vuelve atrás. Comprueba que **Archivo iOS** regresa al índice.
5. Abre una noticia y verifica que se mantienen el subtítulo y los enlaces del texto.

Proyecto independiente de Pocket Gamer. El contenido editorial y las imágenes se consultan en la web original y pertenecen a sus respectivos titulares.
