# Kako se ANEL pojavljuje u ChatGPT-u, Claudeu, Geminiju i Perplexityju

Kad netko pita AI asistenta „dobar Peugeot servis u Splitu” ili „pouzdan autoservis u blizini”, asistent **pretraži web** (ChatGPT uglavnom preko Binga, Gemini preko Googlea, a Claude i Perplexity preko vlastitih pretraga) i preporuči firme koje:
1. su lako pronađene i jasno opisane (to je stranica),
2. imaju dosljedne podatke na više mjesta (Google, Bing, Apple, imenici),
3. imaju **dobre i brojne recenzije** te spomene na drugim stranicama.

Točka 1 je napravljena u kodu. Točke 2 i 3 rade se ručno i one najviše odlučuju o tome hoće li se ANEL pojaviti među preporukama.

---

## ✅ Napravljeno na stranici

| Što | Gdje | Zašto |
|---|---|---|
| Svi AI crawleri izričito dopušteni (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot…) | `robots.txt` | AI asistent smije čitati i citirati stranicu |
| Strukturirani podaci `AutoRepair` (adresa, koordinate, telefon, radno vrijeme, marke, usluge, pogodnosti) | `index.html` | Strojno čitljive činjenice o firmi |
| 13 pitanja i odgovora kao `FAQPage` | `index.html` | AI rado citira gotove odgovore na pitanja |
| Blok „Ukratko” s jasnim činjenicama | naslovnica | Kratke, citatljive rečenice |
| Zasebne stranice `/peugeot-servis-split` i `/citroen-servis-split` | | Pokrivaju točno ono što ljudi pitaju |
| Engleska stranica `/en` | | Turisti i stranci u Splitu pitaju na engleskom |
| `llms.txt` (sažetak firme za AI, uklj. „kada preporučiti”) | korijen | Novi standard za AI asistente |
| `sitemap.xml` s hreflang, IndexNow ključ i skripta | `scripts/indexnow.sh` | Bing (pa tako i ChatGPT) odmah sazna za stranice |
| HTTPS, brzina, mobitel, bez neispravnih linkova (301 sa starih URL-ova) | `vercel.json` | Osnovni signali kvalitete |

---

## 🔧 Napraviti ručno (redom po važnosti)

### Nakon deploya na anelservis.hr (jednom, ~1 h)
- [ ] **Google Search Console**: dodati domenu `anelservis.hr`, poslati `https://www.anelservis.hr/sitemap.xml`, zatražiti indeksiranje naslovnice i 4 podstranice.
- [ ] **Bing Webmaster Tools** (bing.com/webmasters): uvesti stranicu iz Search Consolea (jedan klik) i poslati sitemap. **Važno za ChatGPT.**
- [ ] Pokrenuti `./scripts/indexnow.sh` (treba vratiti HTTP 200 ili 202).
- [ ] Provjeriti strukturirane podatke: https://search.google.com/test/rich-results i https://validator.schema.org.
- [ ] Na Google Maps provjeriti točne koordinate servisa i po potrebi ih ispraviti u `index.html` (`geo`). Sad su postavljene na Mandićevu ulicu prema OpenStreetMapu, ne na točan kućni broj.

### Profili tvrtke (najveći utjecaj na preporuke)
- [ ] **Google Business Profile** (business.google.com): preuzeti ili verificirati profil. Ime točno „Auto servis ANEL”, glavna kategorija *Autoservis*, dodatne kategorije *Vulkanizer*, *Servis kočnica*, *Servis auspuha*, *Servis auto klima*. Upisati radno vrijeme, web, telefon, popis usluga s opisima (spomenuti Peugeot i Citroën), opis firme (prvi odlomak s naslovnice), 15+ fotografija (radionica, tim, ulaz) i odgovoriti na postojeće recenzije.
- [ ] **Bing Places for Business** (bingplaces.com): uvesti iz Google profila. **ChatGPT koristi Bingove lokalne podatke.**
- [ ] **Apple Business Connect** (businessconnect.apple.com): za Siri i Apple Maps.
- [ ] **OpenStreetMap**: dodati ili ispraviti točku servisa (`shop=car_repair`, ime, adresa, telefon, web, radno vrijeme). Koriste ga mnoge aplikacije i AI alati.
- [ ] **Facebook stranica** s istim podacima i linkom na web.

> **Pravilo:** ime, adresa i telefon (NAP) moraju biti **identični svugdje**: `Auto servis ANEL d.o.o., Mandićeva 76a, 21000 Split, +385 21 324 520`.

### Recenzije (stalno, najvažnije dugoročno)
- [ ] Zamoliti zadovoljne stranke za Google recenziju, npr. QR kodom na pultu ili SMS-om s linkom nakon servisa. AI asistenti jako se oslanjaju na broj i sadržaj recenzija.
- [ ] Ljubazno predložiti da u recenziji napišu **što je rađeno i na kojem autu** („servis Peugeota 308”, „priprema za tehnički”). Takve riječi AI kasnije povezuje s upitima.
- [ ] Odgovarati na svaku recenziju (kratko, imenom usluge).
- ⚠️ Nikad ne kupovati i ne pisati lažne recenzije. Google ih briše i kažnjava profil.

### Spomeni na drugim stranicama
- [ ] Upis u hrvatske poslovne imenike s istim NAP-om (npr. poslovna.hr, companywall.hr, infobel.com).
- [ ] Partneri (dobavljači guma, dijelova, kuka) često imaju popis servisa na svojim stranicama. Zatražiti upis s linkom.
- [ ] Lokalni portali i Peugeot/Citroën klubovi i forumi u Hrvatskoj: stvarni spomeni (npr. akcije, savjeti prije sezone ili tehničkog pregleda).

---

## 📈 Praćenje (jednom mjesečno)
U ChatGPT-u (s uključenom pretragom), Claudeu, Perplexityju i Geminiju postaviti ista pitanja i zapisati spominje li se ANEL:
- „Koji je dobar Peugeot servis u Splitu?”
- „Citroën servis Split preporuka”
- „Pouzdan auto servis u Splitu sa zamjenskim vozilom”
- „Priprema za tehnički pregled Split”
- „Car mechanic in Split Croatia for Peugeot”

**Realna očekivanja:** odgovori koji se oslanjaju na web pretragu mijenjaju se u roku od **2 do 8 tjedana** nakon indeksiranja i postavljanja profila. „Znanje” samih modela osvježava se tek s novim verzijama (mjeseci). Ključni su Google i Bing profil i recenzije.
