# Eetcafé Lio — frontend-only website

Een volledig statische React-website (Home + Over ons). Geen backend, geen database, geen API-calls.

## Lokaal draaien / builden

De app staat in de map `frontend/`.

```bash
cd frontend
npm install
npm run build
```

De productiebestanden komen in `frontend/build/`.

## Hosten op TransIP (statisch)

Upload de **volledige inhoud** van `frontend/build/` naar de webroot (bijv. `public_html/`) van je TransIP webhosting.

De meegeleverde `.htaccess` (zit al in `build/` na de build) zorgt dat deep links zoals `/over-ons` correct werken op de Apache-server van TransIP.

> Tip: host je de site in een submap? Voeg dan in `frontend/package.json` een `"homepage": "https://jouwdomein.nl/submap"` toe vóór het builden.
