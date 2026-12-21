# LOCALKIT

**Your browser. Your tools.** A free, privacy-first collection of browser utilities.

## Product principles
- No account, subscription, paywall or artificial usage limit.
- Processing is local in your browser; LOCALKIT does not upload your files to an application server.
- Static frontend, no backend and no paid APIs.
- Open source under the MIT License.

## Tools
1. Image Studio — resize, center-crop, rotate, compress and export WebP/JPEG/PNG.
2. JSON Lab — validate, format, minify and recursively sort object keys.
3. Text Analyzer — character, word, line and unique-word statistics; case transforms and cleanup.
4. Key Generator — cryptographically random passwords with selectable character sets.
5. Base64 Studio — UTF-8-safe Base64 encoding and decoding.
6. URL Encoder — encode/decode URL components or complete URLs.
7. Color Contrast — live color preview and WCAG AA/AAA contrast checks.
8. UUID Forge — generate batches of UUID v4 identifiers.
9. Hash Generator — SHA-1, SHA-256, SHA-384 and SHA-512 via Web Crypto.
10. QR Generator — real scannable QR codes, with PNG export.
11. PDF Workshop — merge, extract page ranges, split pages and rotate selected pages.
12. Markdown Preview — live safe preview and Markdown download.
13. CSV Viewer — parse quoted CSV, search rows and export filtered data.
14. SVG Cleaner — remove script/foreignObject and event-handler attributes, preview and download cleaned SVG.

## Privacy and dependencies
Text, image, CSV, SVG and PDF contents are processed in the browser. QRCode.js and PDF-Lib are open-source libraries loaded from jsDelivr; the service worker attempts to cache them for later offline use. If a dependency has not been cached yet, its tool needs an internet connection for the first load. Google Fonts are optional and fall back to system fonts.

## Run locally
Serve this folder over localhost (for example, `python -m http.server 8000`) and open the local address. Service workers and Web Crypto features require a secure context (HTTPS or localhost).

## Known browser limitations
- Export format support depends on the browser's Canvas implementation.
- Password-protected, malformed or unusual PDFs may fail to load.
- Very large files can exceed device memory, especially on phones. Keep source files reasonably sized.
- Clipboard, PWA installation and offline caching support varies by browser.
- The CSV viewer supports comma-delimited UTF-8 CSV and displays the first 400 filtered rows for responsiveness.

## Deploy
The GitHub Actions workflow validates source files and deploys the static site to GitHub Pages on pushes to `main`.

## License
MIT — see [LICENSE](LICENSE).
