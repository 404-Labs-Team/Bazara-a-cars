# AutoParts Pro

A bilingual, RTL-ready spare-parts storefront MVP built with plain HTML, CSS, and JavaScript. Catalog, cart, customer profile, and demo orders use local mock data and `localStorage`; no backend or payment gateway is connected.

## Run locally

Serve this directory from a static web server (rather than opening `index.html` directly). Catalog and cart links load the app through `index.html?route=...`, so adding a part and checking out do not depend on SPA fallback rules. Directly opening pretty routes such as `/parts/:id` or `/checkout` still requires the server to serve `index.html` for unknown paths.

## Routes

- `/` — Home and recently added parts
- `/pages/login.html`, `/pages/signup.html` — Demo authentication forms
- `/pages/parts.html` — Part-type-first catalog with brand, quality-type, and grade filters
- `/pages/my-orders.html` — Order history
- `/pages/account.html` — Customer profile
- `/pages/cart.html` — Cart and quantity controls
- `/parts/:id` — Part details and add-to-cart
- `/checkout` — Demo checkout
- `/order-confirmation/:orderId` — Saved order confirmation
- `/parts`, `/cart`, `/profile`, `/my-orders`, `/login`, and `/signup` redirect to their corresponding pages in `pages/`.

## Mock data and state

- `JavaScript/parts-data.js` contains categories and part records, including part number, OEM/Commercial quality type, Grade 1–3, stock, compatibility, and manufacturer data. OEM parts use Grade 1; Commercial parts use Grade 2 or 3.
- `JavaScript/app.js` provides home, part-detail, checkout, confirmation, and authentication routing.
- `pages/` contains the separate page HTML files. Their page styles and scripts are kept in `CSS/` and `JavaScript/`, respectively, with a shared page shell.
- User profile, cart, selected language, and orders are stored in browser `localStorage`. Replace these boundaries with API calls when connecting a backend.

Part types are displayed in catalog order first; company/brand, quality type, and grade filters refine the listing. The home page also provides direct links to each grade. The storefront supports Arabic RTL and English LTR using the language toggle.
