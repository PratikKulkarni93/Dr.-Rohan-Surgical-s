# Dr. Rohan Surgical's – Website

Static site (HTML + CSS + vanilla JS + Three.js from CDN).

## Structure
```
index.html          page markup, SEO/meta tags
css/style.css       all styles (light + dark theme)
js/data.js          product data (PR array), WhatsApp number, product cards
js/main.js          form, theme toggle, menu, filters, scroll effects
js/three-scene.js   3D glove-box viewer in the hero
js/diaper-3d.js     3D diaper in the Diapers section
images/             logo + product thumbnails and box photos
server.js           tiny local server (no npm install needed)
start.bat           Windows: double-click to run locally
```

## Run locally
The 3D viewer loads images as WebGL textures, which browsers block on `file://`.
So don't double-click index.html — use the server:

- Windows: double-click `start.bat`, or run `node server.js`
- Open http://localhost:3000

## Deploy
Upload everything except `server.js`, `start.bat` and `README.md` to any static host
(cPanel public_html, Netlify, Cloudflare Pages, GitHub Pages). Needs internet for the
Three.js CDN and Google Fonts.

## Common edits
- Phone / WhatsApp number: `NUM` in `js/data.js` (also tel:/mailto: links and JSON-LD in `index.html`)
- Products: `PR` array in `js/data.js` (swap images in `images/`)
- Colors: CSS variables at the top of `css/style.css`
