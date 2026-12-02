# Mittioy — landing page

Live (temporary): https://darkgrey-rabbit-290117.hostingersite.com

## Structure
- `src/index.html` — the source: markup, Russian text, Uzbek translations (`I18N.uz`), all JS. Edit here.
- `src/assets/` — images that ship with the site (WebP photos, share image `og.jpg`, `apple-touch-icon.png`).
- `src/raw/` — full-size originals of the photos (not deployed).
- `build.mjs` — production build into `dist/` (compiled Tailwind, inline icons, absolute URLs, robots/sitemap).
- `dist/` — what gets uploaded. Never edit by hand.

## Build
```bash
npm install
SITE_URL=https://darkgrey-rabbit-290117.hostingersite.com npm run build
```
Change `SITE_URL` when the real domain is connected (it fills canonical, share image and sitemap links).

## Settings to know (top of the script in `src/index.html`)
- `CONFIG.phone / telegram / whatsapp` — where leads go.
- `CONFIG.webhookUrl` — optional Telegram-bot webhook. Point it at your own serverless function; never put the bot token in the page.

## Before going fully live
- Photos are AI-generated examples (Gemini). Replace with real photos of the center when available.
- Reviews section shows the one real client message (belly massager). Add more only from real messages/screenshots.
- Prices for mom services and orthopedics show "on request" — fill in when known.
- Booking time slots are 08:00–20:00; adjust in `fillTimes()` if the closing time differs.
- 2GIS / Yandex buttons search by name; replace with the exact map links of the center.
- Temporary Hostinger domains are hidden from Google by Hostinger itself; that ends once a real domain is attached.
