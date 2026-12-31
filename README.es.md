<p align="center"><img src="./docs/icon.svg" width="104" height="104" alt="Pocket Gamer · iOS"></p>

<h1 align="center">Pocket Gamer · Archivo de iOS</h1>

<p align="center">Explora la historia de los juegos de iOS por fecha, desde las primeras reseñas del iPhone.</p>

<p align="center"><a href="./README.md"><img src="./docs/en.svg" alt="Read in English" align="middle"></a> &nbsp; <strong>✓ Español</strong></p>

<p align="center">
  <a href="https://github.com/stranno/PocketGamer-iOS/releases/latest"><strong>↓ Descargar extensión</strong></a>
  &nbsp; · &nbsp; <a href="https://www.pocketgamer.com/ios/?page=1987">Explorar el archivo</a>
  &nbsp; · &nbsp; <a href="https://www.pocketgamer.com/chopper/review/">Reseña de Chopper</a>
</p>

Esta extensión para Chrome y Edge permite buscar juegos en Pocket Gamer por fecha de publicación, copiar títulos desde la cuadrícula y leer reseñas en una vista compacta. La interfaz está en español.

## Instalación y actualizaciones

1. Descarga **Source code (zip)** desde la [versión 1.3.0](https://github.com/stranno/PocketGamer-iOS/releases/tag/v1.3.0) y descomprímelo en una carpeta permanente. También puedes usar el repositorio directamente. No necesitas compilar ni instalar dependencias.
2. Abre `chrome://extensions` o `edge://extensions` y activa el **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y selecciona la carpeta `extension`, donde está `manifest.json`.
4. Recarga las pestañas de Pocket Gamer que tengas abiertas.

Para actualizar, sustituye los archivos en la misma carpeta, pulsa **Recargar** en la ficha de la extensión y actualiza la página.

## Activar y desactivar desde la barra

Abre el menú de extensiones y fija el icono del móvil con la cruceta turquesa. Pulsa una vez para volver a la web original y otra para recuperar la vista simplificada. **OFF** indica que la vista simplificada está apagada.

El cambio es global y recarga las pestañas abiertas del archivo y los artículos compatibles. La extensión utiliza el permiso de almacenamiento para recordar esta preferencia en el navegador, incluso después de reiniciarlo.

## Copiar el nombre de un juego

Desde la versión 1.2.1, solo el título abre el artículo. Arrastra el ratón sobre las palabras que te interesen y pulsa **Ctrl+C**. Puedes empezar a seleccionar desde el margen del título o sobre el propio texto. Si pulsas en la imagen, las estrellas, la fecha, la categoría o un espacio vacío, seguirás en la cuadrícula. Para abrir el artículo en otra pestaña, usa **Ctrl+clic** sobre el título.

## Navegar por página o por fecha

La cuadrícula carga hasta diez páginas consecutivas sin esperar a que te desplaces. Cada grupo corresponde a una página del índice original. Las estrellas doradas identifican las reseñas y muestran la puntuación cuando está disponible. Si se interrumpe la carga, pulsa **Reintentar** para continuar desde la página pendiente.

- **Recientes** retrocede diez números de página hacia las publicaciones más nuevas. **Antiguos** abre el siguiente bloque de artículos anteriores. También puedes escribir un número y pulsar **Ir**.
- **Buscar fecha** reduce el intervalo de búsqueda a la mitad en cada paso. Para un archivo de unas 2.000 páginas suele necesitar unas doce consultas. Respeta el día de publicación sin convertir la zona horaria.
- La extensión resalta los artículos del día elegido. Si no encuentra una coincidencia exacta, muestra una página cercana. La búsqueda presupone un orden cronológico descendente. Las publicaciones nuevas y las ediciones pueden desplazar los resultados, así que guarda el enlace al artículo para localizarlo más adelante.

## Leer un artículo

El lector conserva el título, la firma, la fecha, las plataformas, las imágenes y el texto. Las reseñas pueden incluir la puntuación y el veredicto. Si la página proporciona un identificador de iOS, verás un enlace a la App Store. Algunos juegos antiguos ya no están disponibles.

**Archivo iOS** vuelve al bloque de origen si el navegador proporciona su dirección. En caso contrario, abre la primera página del índice. También puedes usar el botón Atrás del navegador.

**Ver original** abre el artículo con `?page=1`. Resulta útil para consultar galerías interactivas, vídeos y listas. El lector muestra las entradas disponibles en el HTML y convierte los vídeos compatibles en enlaces. La vista original puede mostrar publicidad.

## Alcance y privacidad

La extensión utiliza Manifest V3 y solicita acceso a `https://www.pocketgamer.com/*`. Restringe los scripts, marcos y objetos en el documento principal del índice de iOS y en las rutas de dos segmentos con barra final y sin parámetros de consulta, como `/chopper/review/`.

El lector comprueba que haya un título y un cuerpo de artículo antes de sustituir el diseño. El navegador aplica la política de seguridad antes de conocer la estructura de la página. Por eso, otras páginas con ese patrón de dirección pueden perder funciones interactivas, incluso fuera del archivo de iOS. Los artículos de otras plataformas con el mismo formato también se simplifican.

La extensión no guarda el historial de navegación ni incorpora herramientas de analítica. Las consultas del archivo se dirigen a Pocket Gamer. Las imágenes se descargan desde sus servidores de origen, que pueden ser de terceros.

## Archivos del proyecto

| Archivo | Función |
| --- | --- |
| `extension/manifest.json` | Metadatos, permisos y registro de scripts |
| `extension/background.js` | Interruptor de la barra y estado de la vista |
| `extension/rules.json` | Patrones de URL y política de seguridad |
| `extension/archivo.js` | Cuadrícula, selección de títulos, paginación y búsqueda por fecha |
| `extension/articulo.js` | Vista de lectura de noticias, reseñas y listas |

## Comprobaciones manuales

1. Abre una página numerada del archivo y espera a que se cargue el bloque sin desplazarte.
2. Selecciona parte de un título, cópiala y pégala en un editor de texto. Comprueba que solo aparecen las palabras seleccionadas y que el archivo sigue abierto.
3. Pulsa sobre la miniatura, la fecha y las estrellas. Comprueba que la dirección se mantiene. Pulsa el título para abrir el artículo.
4. Busca una fecha visible y comprueba que las tarjetas correspondientes quedan resaltadas.
5. Abre **Chopper Review**. Comprueba la fecha del 22 de julio de 2008, la puntuación de 4 sobre 5, la imagen, el veredicto y el identificador de la App Store `284896685`.
6. Prueba **Ver original**, vuelve atrás y pulsa **Archivo iOS**. Abre una noticia y comprueba que conserva el subtítulo y los enlaces del texto.

Este proyecto es independiente de Pocket Gamer. El contenido editorial y las imágenes pertenecen a sus respectivos titulares.
