# LOCALKIT

**Your browser. Your tools.** A free, privacy-first collection of utilities that run locally in your browser.

## Principles
- No account, subscription, paywall or artificial usage limit.
- Files and text are processed in the browser; LOCALKIT does not upload them to an application server.
- Static frontend; no backend or paid API required.
- Open source under the MIT License.

## Run locally
Open `index.html` in a modern browser. For service-worker/PWA testing, serve the folder over localhost (for example, `python -m http.server 8000`).

## Modules in v1
Image compression, JSON formatter/validator, text analyzer, password generator, Base64 encoder/decoder, URL encoder/decoder, WCAG contrast checker, UUID v4 generator, SHA-256 generator, QR-like matrix preview.

## Important limitations
- The QR module currently draws a deterministic matrix preview; it is **not a standards-compliant QR encoder** and should not be used for production scanning. A proper QR encoder library should replace it before public launch.
- The service worker caches the app shell. The Google Fonts stylesheet is optional and may require internet access; system fallbacks remain available.
- PDF tools, image resizing and advanced format conversion are not included in this initial build.
- Browser support depends on modern Web APIs such as Canvas, Web Crypto, Clipboard and Service Workers.

## Deploy
This is a static site. Deploy the repository root to Cloudflare Pages, Netlify, or another static host. GitHub hosts the source code.

## License
MIT — see [LICENSE](LICENSE).
