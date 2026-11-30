# anel-web

Nova web stranica za **Auto servis ANEL d.o.o.** (Split), www.anelservis.hr.

Statična stranica (HTML + CSS + malo JS-a), bez build koraka, deploy na Vercel.

## Struktura
- `index.html`: naslovnica (usluge, Peugeot/Citroën, garancija, o nama, FAQ, kontakt)
- `usluge.html`: detaljno o svim uslugama (`/usluge`)
- `404.html`: stranica za nepostojeće adrese
- `vercel.json`: clean URL-ovi, 301 preusmjeravanja sa starih `.html` adresa, sigurnosna zaglavlja
- `robots.txt`, `sitemap.xml`, `llms.txt`: SEO i AI pretraživači (uz schema.org AutoRepair + FAQPage u `index.html`)

## Lokalno
```
python3 -m http.server 8000
```
Na lokalnom serveru redirecti i clean URL-ovi ne rade (`/usluge` → otvori `/usluge.html`).
Dodaj `?static` na URL da isključiš animacije (za screenshotove).

## Deploy
Vercel → Import Git repository → Framework preset: **Other**, bez build naredbe, output directory `.`.
Zatim u Settings → Domains dodaj `anelservis.hr` i `www.anelservis.hr` (HTTPS dolazi automatski).
