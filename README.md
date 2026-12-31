<p align="center"><img src="./docs/icon.svg" width="104" height="104" alt="Pocket Gamer · iOS"></p>

<h1 align="center">Pocket Gamer · iOS Archive</h1>

<p align="center">Explore iOS gaming history by date, all the way back to the earliest iPhone reviews.</p>

<p align="center"><strong>✓ English</strong> &nbsp; <a href="./README.es.md"><img src="./docs/es.svg" alt="Leer en español" align="middle"></a></p>

<p align="center">
  <a href="https://github.com/stranno/PocketGamer-iOS/releases/latest"><strong>↓ Download extension</strong></a>
  &nbsp; · &nbsp; <a href="https://www.pocketgamer.com/ios/?page=1987">Browse the archive</a>
  &nbsp; · &nbsp; <a href="https://www.pocketgamer.com/chopper/review/">Chopper review</a>
</p>

This Chrome and Edge extension lets you search Pocket Gamer by publication date, copy game titles from a grid and read reviews in a compact layout. The extension interface is in Spanish.

## Install or update

1. Download **Source code (zip)** from the [v1.3.0 release](https://github.com/stranno/PocketGamer-iOS/releases/tag/v1.3.0) and extract it to a permanent folder. You can also use the repository directly. No build step or external packages are required.
2. Open `chrome://extensions` or `edge://extensions` and enable **Developer mode**.
3. Choose **Load unpacked** and select the `extension` folder containing `manifest.json`.
4. Refresh any open Pocket Gamer tabs.

After updating the files in place, click **Reload** on the extension card and refresh the site.

## Switch views from the toolbar

Open the extensions menu and pin the phone icon with the turquoise D-pad. Click once to restore the original site and again to switch back to the reader. **OFF** means the reader is paused.

Switching views reloads open archive and supported article tabs. The setting applies across tabs. The extension uses the storage permission to remember this preference locally across browser restarts.

## Copy a game name

In version 1.2.1, only the title opens an article. Drag across the words you want and press **Ctrl+C**. You can start in the space beside the title or directly on the text. Clicking the image, stars, date, category or empty space leaves the grid open. Click the title to read the article or use **Ctrl+click** to open a new tab.

## Browse by page or date

The grid loads up to ten consecutive pages without waiting for scrolling. Each group represents one original page. Gold stars identify reviews and show the original rating when available. Choose **Reintentar** to resume an interrupted batch.

- **Recientes** moves back ten page numbers toward newer posts. **Antiguos** opens the next batch of older posts. Enter a page number and choose **Ir** to jump directly.
- **Buscar fecha** narrows the search by half at each step. An archive of roughly 2,000 pages usually takes about twelve requests. The search uses the publication date as printed, without time zone conversion.
- Matching cards are highlighted. If there is no exact match, the reader shows a nearby page. Results rely on reverse chronological order. New posts and edits can shift page numbers, so bookmark the article URL for a lasting reference.

## Read an article

The reader keeps the headline, byline, date, platforms, images and article text. Reviews can include a rating and verdict. An App Store link appears when the page provides an iOS identifier. Older games may no longer be available.

**Archivo iOS** returns to the source batch when the browser supplies its URL. Otherwise it opens the first archive page. Use the browser Back button to return through your history.

**Ver original** opens the article with `?page=1`. Use it for interactive galleries, videos and lists. The reader shows the list entries available in the HTML and converts supported video embeds into links. The original view may display ads.

## Scope and privacy

The extension uses Manifest V3 and requests access to `https://www.pocketgamer.com/*`. It restricts scripts, frames and objects in the main document of the iOS index and on two-segment paths with a trailing slash and no query string, such as `/chopper/review/`.

The reader checks for an article heading and body before replacing the layout. The browser applies the security policy before the page structure is known, so other pages matching that URL pattern may lose interactive features. This includes pages outside the iOS archive. Articles on other platforms with the same layout also use the reader.

The extension stores no browsing history and includes no analytics. Archive queries go to Pocket Gamer. Images are fetched from their original hosts, which may include third parties.

## Source files

| File | Purpose |
| --- | --- |
| `extension/manifest.json` | Extension metadata, permissions and content scripts |
| `extension/background.js` | Toolbar toggle and reader state |
| `extension/rules.json` | URL matching and content security policy |
| `extension/archivo.js` | Grid, title selection, pagination and date search |
| `extension/articulo.js` | Reading view for news, reviews and lists |

## Manual checks

1. Open a numbered archive page and wait for the batch to load without scrolling.
2. Drag over part of a title, copy it and paste it into a text editor. Verify that only the selected words appear and the archive stays open.
3. Click the thumbnail, date and stars. Check that the URL stays unchanged. Click the title and verify that the article opens.
4. Search for a visible date and confirm that matching cards are highlighted.
5. Open **Chopper Review**. Check the publication date of 22 July 2008, the 4/5 rating, image, verdict and App Store ID `284896685`.
6. Try **Ver original**, go back and follow **Archivo iOS**. Open a news article and check its subtitle and inline links.

This independent project is unaffiliated with Pocket Gamer. Editorial content and images remain the property of their respective owners.
