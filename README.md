# Responsors

Where Creators Meet Sponsors. Single-page app hosted on GitHub Pages.

## Structure
```
responsors-site/
├── index.html                 <- page markup (lowercase, at repo root)
├── 404.html
├── manifest.webmanifest
├── robots.txt
├── sitemap.xml
├── css/style.css              <- app styles
├── js/tailwind-config.js      <- Tailwind theme (colors, fonts, animations)
├── js/app.js                  <- all app logic
├── images/hero.svg, og-image.svg
├── logo/logo.svg, favicon.svg
├── fonts/README.txt           <- how to self-host fonts (optional)
├── download/responsors-media-kit.pdf
├── .nojekyll
├── .gitignore
└── .github/workflows/pages.yml
```

## Deploy
1. Create a GitHub repo and upload the CONTENTS of this folder (index.html at the root).
2. Settings -> Pages -> Source: "Deploy from a branch" -> `main` / `(root)` -> Save.
3. Open https://USERNAME.github.io/REPO-NAME/ after 1-2 minutes.

## After deploying
Replace `YOUR-USERNAME` and `YOUR-REPO-NAME` in `robots.txt` and `sitemap.xml`.

## Notes
- Tailwind, Inter font and Font Awesome load from CDNs, so internet is required.
- Data is saved in each visitor's browser (localStorage), not shared between users.

## Owner tools
- Owner accounts are listed in `OWNER_EMAILS` (js/app.js).
- Owners see Remove / Set Offline buttons on every want and offer card, plus the Owner panel.
- **Revenue** page: total revenue, plans bought (daily / weekly / monthly), payment log, and the payout address form (UPI, PayPal, bank, wallet).
- Revenue page also has Logs & storage switches (payment log on/off, save payout details on/off), plus erase log, reset revenue and wipe-all buttons.
- Payments are simulated and everything is stored in the browser (localStorage). A backend + real gateway is needed for real money and site-wide removals.
