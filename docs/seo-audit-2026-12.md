# SEO audit: El Janko Mont (el-janko-mont.si)

Datum: 10. 12. 2026 · Obseg: lokalna koda (Next.js 16), renderiran HTML na `localhost:3000`, sitemap, robots, JSON-LD.
Ni pregledano: Search Console, dejanski promet, Google Business Profile, hitrost na produkciji (PageSpeed). Te podatke rabimo za naslednji krog.

Cilj: biti prvi zadetek za električarska dela v Mariboru in okolici.

---

## Povzetek

Tehnična osnova je čista: SSR, en H1 na stran, canonical, sitemap, robots, `lang="sl"`, `ElectricalContractor` schema, ključna beseda "Električar Maribor" v title in H1 domače strani. Za "ne-delam-napak" stran je to dovolj.

Za **vodilno** pozicijo pa stran trenutno nima dovolj površine. Ima samo 3 indeksirane URL-je. Vseh 11 storitev živi na eni strani v horizontalnem drsniku, zato za iskanja tipa "meritve elektroinštalacij Maribor" ali "montaža polnilnice Maribor" ni strani, ki bi lahko rangirala. Pri lokalnih obrtnikih največ prometa pride iz **zemljevida (map pack)**, ta pa je odvisen od Google Business Profila in ocen, ne od same strani.

### Top 5 prioritet

| # | Kaj | Vpliv | Trud |
|---|-----|-------|------|
| 1 | Google Business Profile + sistem za zbiranje ocen | Zelo visok | Nizek |
| 2 | Lastna stran za vsako ključno storitev (`/storitve/...`) | Visok | Srednji |
| 3 | Enotno ime podjetja, naslov in telefon (NAP) povsod | Visok | Nizek |
| 4 | Reference z resničnimi fotografijami in opisi projektov | Visok | Srednji |
| 5 | Tehnični popravki (og:url, favicon, schema, H1-ji) | Srednji | Nizek |

---

## 1. Tehnični SEO

| Problem | Vpliv | Dokaz | Popravek |
|---|---|---|---|
| **Ni favicona** | Srednji | V `<head>` ni `<link rel="icon">`, v `app/` ni `icon.*` ali `favicon.ico`. Google v mobilnih rezultatih prikaže favicon ob imenu strani. | Dodaj `app/icon.png` (npr. 512×512) in `app/apple-icon.png` iz `public/brand`. |
| **`og:url` na podstraneh kaže na domačo stran** | Nizek–srednji | `/o-nas` in `/kontakt` imata `og:url = https://www.el-janko-mont.si`. Podedovano iz `app/layout.tsx`. | Odstrani `url` iz layout `openGraph` ali ga nastavi v vsaki strani. |
| **OG slika je WebP, ni 1200×630** | Nizek | `og:image = about-electrician-cabinet.webp`. Nekateri odjemalci (Viber, starejši FB/LinkedIn) WebP ne prikažejo zanesljivo. | `app/opengraph-image.jpg` 1200×630 z logotipom in "Električar Maribor". |
| **Schema je minimalna in samo na domači** | Srednji | JSON-LD vsebuje samo name, telephone, email, `areaServed: "Maribor in okolica"`, `addressLocality`. | Razširi (glej spodaj) in premakni v layout, da je na vseh straneh. |
| **`/storitve` preusmerja na `/#storitve`** | Srednji | `next.config.ts`, 301. Zavržen URL, ki bi lahko nosil ključno besedo. | Ko nastane stran storitev, preusmeritev odstrani. |
| **`/reference` 302 na `/`** | Nizek | `next.config.ts`. | Ob objavi referenc spet zgradi `/reference`. |
| **`/redesign` je javno dostopen** | Nizek | Vrne 200, ima `noindex`. Ni v sitemapu. | Pred produkcijo ga izbriši, sicer ga lahko kdo deli. |
| **Sitemap `lastmod` = čas builda** | Nizek | Vsi URL-ji imajo enak `lastmod`. Google takšen signal ignorira. | Fiksni datumi zadnje dejanske spremembe ali `lastmod` izpusti. |
| Hero video | OK | Poster ima `priority`, video `preload="metadata"`. Na produkciji preveri LCP v PageSpeed Insights. | Preveri po deployu. |

### Predlagana schema (v `app/layout.tsx`)

```json
{
  "@context": "https://schema.org",
  "@type": "ElectricalContractor",
  "@id": "https://www.el-janko-mont.si/#business",
  "name": "El Janko Mont",
  "url": "https://www.el-janko-mont.si",
  "logo": "https://www.el-janko-mont.si/brand/el-janko-mont-stacked.png",
  "image": "https://www.el-janko-mont.si/opengraph-image.jpg",
  "telephone": "+38640536395",
  "email": "info@el-janko-mont.si",
  "priceRange": "€€",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "<ulica in številka>",
    "postalCode": "2000",
    "addressLocality": "Maribor",
    "addressCountry": "SI"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 46.55, "longitude": 15.64 },
  "areaServed": [
    { "@type": "City", "name": "Maribor" },
    { "@type": "City", "name": "Ruše" },
    { "@type": "City", "name": "Hoče" },
    { "@type": "City", "name": "Pesnica" },
    { "@type": "City", "name": "Duplek" },
    { "@type": "City", "name": "Lenart" },
    { "@type": "City", "name": "Slovenska Bistrica" }
  ],
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
    "opens": "07:00", "closes": "16:00"
  }],
  "sameAs": ["<URL Google Business Profila>", "<Facebook>", "<bizi.si profil>"]
}
```

Plus `FAQPage` za sekcijo vprašanj. Google od 2023 FAQ rich resultov za obrtnike ne prikazuje več, ampak AI odgovori (AI Overviews, ChatGPT) to strukturo berejo. Na straneh storitev dodaj še `Service` z `provider` → `@id` zgoraj.

---

## 2. On-page

| Stran | Title | H1 | Ocena |
|---|---|---|---|
| `/` | Električar Maribor in okolica \| Elektro storitve \| El Janko Mont (~65 znakov) | Električar za Maribor in okolico | Dobro. Title je za las predolg, "Elektro storitve" lahko odpade. |
| `/o-nas` | O nas \| Električar Maribor in okolica \| El Janko Mont | Elektro podjetje, ki stavi na zanesljivost | H1 brez kraja in poklica. Npr. "Električar iz Maribora, ki stavi na zanesljivost". |
| `/kontakt` | Kontakt \| Električar Maribor in okolica \| El Janko Mont | Kontaktirajte nas | Šibak H1. Npr. "Kontakt: električar v Mariboru in okolici". |

Ostalo:

- **Slike storitev imajo `alt=""`**. Ker so dekorativne, to ni napaka, je pa izgubljena priložnost. Opisni alt ("Montaža električne polnilnice v garaži") pomaga pri Google Images in dostopnosti.
- **Fotografije so generirane / stock.** Google in stranke vedno bolj ločijo pristne fotografije od generičnih. Resnične slike del (z dovoljenjem strank) so močan signal zaupanja (E-E-A-T) in hkrati vsebina za GBP.
- **Besedila so splošna.** "Varno, natančno, zanesljivo" piše vsak konkurent. Manjkajo konkretni podatki, ki jih nihče drug ne more napisati: kdo je Janko, izobrazba/licence, s katerimi proizvajalci delate, koliko časa tipično traja prenova stanovanja, okvirne cene, odzivni čas.
- **Ni podatkov o podjetju.** Polno ime pravne osebe, matična/davčna, naslov sedeža. Za zaupanje in za ujemanje z bizi.si/AJPES.
- **Ni politike zasebnosti**, čeprav obrazec zbira osebne podatke. Pravno (GDPR) in signal zaupanja.

---

## 3. Lokalni SEO (največji vzvod)

1. **Google Business Profile.** Kategorija "Električar" (primarna), dodatne: "Elektro inštalater", "Servis polnilnih postaj za EV" (če obstaja). Če nimate poslovnih prostorov za stranke, nastavite kot *service-area business* z naštetimi kraji. Dodajte vse storitve, fotografije del, delovni čas, link na stran.
2. **Ocene.** Po vsakem zaključenem delu pošljite stranki SMS z direktno povezavo za oceno. Cilj: 20+ ocen v prvem letu, odgovor na vsako. To je najpomembnejši faktor v map packu, ki ga lahko neposredno vplivate.
3. **NAP doslednost.** Trenutno se pojavljajo tri različice imena: "El Janko Mont" (`lib/site.ts`), "El-Janko Mont" (`/redesign`), "El-mont Janko" (ime repozitorija), domena in e-pošta sta od 10. 12. `el-janko-mont.si` (prej `elektro-lab.si`), v `public/brand` sta dva logotipa (El Janko Mont in Elektro Lab). Določite **eno** uradno ime, ki se ujema z registracijo v AJPES, in ga uporabljajte povsod: stran, GBP, bizi.si, Facebook, imeniki. Neskladja zmanjšujejo zaupanje Googla, da gre za isto podjetje.
4. **Imeniki (citations):** bizi.si, ePodjetniki/Itis, najdi.si, Mojster.net, Obrtniška zbornica (OOZ Maribor), Facebook stran. Povsod isti NAP.
5. **Naslov.** Na strani je samo "Maribor". Za schema in GBP rabite vsaj poštno številko; ulico lahko v GBP skrijete, če ste service-area.

---

## 4. Ključne besede in struktura strani

Brez dostopa do orodja za obseg iskanj (Ahrefs/Semrush/GSC) je spodnje hipoteza na podlagi tipičnega lokalnega iskanja. Ko je Search Console povezan, jo preverimo s pravimi poizvedbami.

Hiter pregled spleta kaže, da je organska konkurenca za "električar Maribor" šibka. Med zadetki so večinoma registri podjetij (bizi.si) in dokumenti, ne optimizirane strani obrtnikov. To je dobra priložnost.

### Predlagana struktura

```
/                                  električar Maribor (glavna)
/storitve                          elektro storitve Maribor (pregled + povezave)
/storitve/elektroinstalacije       elektroinštalacije Maribor, novogradnja, adaptacija
/storitve/prenova-elektroinstalacij  prenova elektroinštalacije stara hiša / stanovanje
/storitve/polnilnice               montaža polnilnice za električni avto Maribor
/storitve/meritve                  meritve elektroinštalacij Maribor, merilni protokol
/storitve/elektro-omarice          zamenjava elektro omarice / varovalk
/storitve/razsvetljava             (lahko združeno s pametnimi inštalacijami)
/storitve/za-podjetja              industrijske inštalacije + vzdrževanje
/reference                         projekti s fotografijami, krajem, obsegom
/obmocje/<kraj>                    šele ko imate po kraju resnične reference
/o-nas, /kontakt, /zasebnost
```

Vsaka stran storitve naj ima: H1 s storitvijo + Maribor, 500–900 besed resnične vsebine (kdaj jo potrebujete, kako poteka, okvirni čas in cena, kaj pripravi stranka), 2–4 lastne fotografije, 3–5 FAQ, povezavo na referenco in obrazec s predizbrano storitvijo.

### Ključne besede po prioriteti

| Skupina | Primeri | Ciljna stran |
|---|---|---|
| Glavna | električar Maribor, elektricar maribor, elektroinštalater Maribor, elektro storitve Maribor | `/` |
| Polnilnice | montaža polnilnice Maribor, polnilnica za električni avto doma, subvencija za polnilnico | `/storitve/polnilnice` |
| Prenova | prenova elektroinštalacije, zamenjava stare elektroinštalacije, aluminijasta napeljava | `/storitve/prenova-...` |
| Meritve | meritve elektroinštalacij Maribor, merilni protokol, meritve za tehnični pregled | `/storitve/meritve` |
| Omarice | zamenjava elektro omarice, menjava varovalk, FID stikalo | `/storitve/elektro-omarice` |
| Novogradnje | elektroinštalacije novogradnja cena, elektroinštalacija hiša cena | `/storitve/elektroinstalacije` |
| Kraji | električar Ruše / Hoče / Lenart / Slovenska Bistrica / Pesnica / Duplek | GBP + kasneje `/obmocje/...` |

Opomba o straneh krajev: 7 skoraj enakih strani z zamenjanim imenom kraja Google šteje za *doorway pages*. Naredite jih samo, ko imate za kraj konkreten projekt, fotografije in kaj specifičnega povedati.

---

## 5. Vsebina za prihodnost

Teme, ki jih ljudje dejansko iščejo, preden pokličejo električarja. Vsaka lahko živi kot članek (`/nasveti/...`) in linka na stran storitve:

- Koliko stane elektroinštalacija za hišo (okvirni razponi, kaj vpliva na ceno)
- Subvencije za domačo polnilnico (Eko sklad / PPEV) in kako se pripraviti
- Kdaj je treba zamenjati staro elektro omarico (znaki, varnost)
- Kaj so meritve elektroinštalacij in kdaj jih potrebujete (tehnični prevzem, prodaja, zavarovanje)
- Priprava na elektro dela pri adaptaciji stanovanja (vrstni red z drugimi obrtniki)
- Pametna hiša: kaj se splača napeljati že med gradnjo

Pišite iz izkušenj ("pri hišah iz 70-ih v Mariboru pogosto najdemo ..."). Takšna vsebina se dobro uvršča in jo AI iskalniki citirajo.

---

## 6. Lokalni SEO po metodologiji claude-seo (`seo-local`)

Ocena po rubriki claude-seo, po tehničnih popravkih 10. 12. Ocena je groba, ker GBP, ocen in povratnih povezav ni bilo mogoče preveriti.

| Dimenzija | Utež | Ocena | Zakaj |
|---|---|---|---|
| GBP signali | 25 | 4 | Na strani ni sledi GBP (ni zemljevida, place ID, ocen, delovnega časa) |
| Ocene in ugled | 20 | 1 | Ocen ni nikjer; ni `aggregateRating` |
| Lokalni on-page | 20 | 10 | Kraj v title in H1 vseh strani, `tel:` povezave. Manjkajo strani storitev in polni naslov |
| NAP doslednost | 15 | 6 | Telefon in e-pošta se ujemata s schema. Ime: logotip "El-Janko Mont", besedilo "El Janko Mont", domena `el-janko-mont.si` (usklajena 10. 12.). Ni naslova |
| Lokalna schema | 10 | 6 | Pravilni podtip `ElectricalContractor`, `areaServed` s kraji. Manjkajo `geo`, `openingHoursSpecification`, poštna številka, `aggregateRating` |
| Lokalne povezave | 10 | 1 | Ni vidnih signalov (OOZ, mediji, partnerji) |
| **Skupaj** | 100 | **~28** | Tip: *service-area business*, panoga: home services |

Dodatna priporočila iz claude-seo, ki jih prvi del ni imel:

- **Bing Places for Business.** ChatGPT, Copilot in Alexa lokalne podatke jemljejo iz Binga, ne iz GBP. Hitro in brezplačno.
- **Apple Business Connect** (Apple Maps), za uporabnike iPhonov.
- **Ritem ocen je pomembnejši od števila.** Daljše vrzeli (2–3 tedne brez nove ocene) lahko znižajo pozicijo. Prvi prag je 10 ocen.
- **Prepovedano "filtriranje" ocen:** ne sprašujte najprej "Ste bili zadovoljni?" in pošljite na Google samo zadovoljnih. To krši Googlova pravila. Povezavo pošljite vsem.
- **Test zamenjave za strani krajev:** če lahko na strani zamenjaš "Lenart" z "Ruše" in besedilo še vedno drži, je to doorway stran. Ciljajte vsaj 60 % unikatne vsebine.
- **Delovni čas na strani in v schema.** Podjetja, ki so ob času iskanja odprta, se uvrščajo višje.
- **`geo` koordinate** s 5+ decimalkami, ko bo znan naslov.
- **Seznami "najboljši električarji v Mariboru"** in omembe v lokalnih medijih so po claude-seo najmočnejši signal za AI iskalnike.

Plugin claude-seo je dodan v nastavitve Claude Code (`~/.claude/settings.json`) in bo na voljo v naslednji seji kot `/seo`, `/seo local`, `/seo geo` itd. Njegove Python skripte (crawl, PageSpeed, PDF poročila) potrebujejo Python 3.7+, ki ga na tem računalniku ni.

---

## 7. AEO / GEO (AI iskalniki)

Cilj: da ChatGPT, Perplexity, Copilot, Gemini in Google AI Overviews na vprašanje "kateri električar v Mariboru ..." omenijo in citirajo El Janko Mont.

### Narejeno v kodi (10. 12.)

- **`/llms.txt`** in **`/llms-full.txt`**: povzetek podjetja in celotna vsebina vseh strani storitev (opis, kdaj, kaj vključuje, postopek, FAQ) v čistem tekstu. Generirano iz `lib/services.ts`, zato se ne more razhajati s stranmi. Google tega ne uporablja; ChatGPT, Claude in Perplexity ga lahko.
- **Schema**: `ElectricalContractor` ima zdaj `hasOfferCatalog`, ki ga poveže z vsako stranjo storitve (isti `@id` kot `Service` na strani). Dodan `WebSite` entiteta, `AboutPage` na `/o-nas`, `ContactPage` na `/kontakt`.
- **FAQ na domači strani**: odgovori zdaj začnejo z direktnim odgovorom in naštejejo dejanske storitve in kraje (prej "primarno Maribor in okolica"). Dodano vprašanje "Katere elektro storitve izvajate?".
- `robots.txt` dovoljuje vse crawlerje (`*`), tudi `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`. Preveri, da gostitelj/CDN (Vercel firewall, Cloudflare) AI botov ne blokira.

### Kar mora narediti naročnik (največji vpliv)

1. **Bing Places for Business** in **Bing Webmaster Tools**. ChatGPT in Copilot iščeta po Bingovem indeksu; brez Binga podjetja tam praktično ni.
2. **Google Business Profile** z ocenami (glej poglavje 3). Gemini in AI Overviews jemljeta lokalna podjetja iz GBP.
3. **Enako ime in opis povsod** (bizi.si, Facebook, imeniki, GBP): "El Janko Mont, električar iz Maribora: elektroinštalacije, prenove, omarice, razsvetljava ...". AI modeli iščejo soglasje več virov.
4. **Omembe na tujih straneh**: lokalni mediji, seznami obrtnikov, partnerji (arhitekti, trgovine z elektro materialom), Mojster.net. Priporočila ("koga priporočate?") AI sestavi iz teh virov, ne iz naše strani.
5. **Konkretna dejstva na strani**, ki jih AI rad citira: okvirne cene ali razponi, tipično trajanje (npr. prenova stanovanja), odzivni čas, licence, delovni čas, leto ustanovitve. Trenutno jih ni, ker jih ne poznamo; ne izmišljujemo jih.
6. **Številke na domači strani** ("5+ let", "100+ projektov") naj bodo resnične. AI in stranke jih jemljejo dobesedno.

### Mesečno spremljanje (brez orodij)

Vsak mesec vsako poizvedbo poženi 3-krat v ChatGPT (z iskanjem), Perplexity in Googlu ter zapiši, ali je El Janko Mont omenjen (npr. "2/3"):

- električar Maribor
- dober električar v Mariboru priporočilo
- prenova elektroinštalacije stanovanje Maribor
- zamenjava elektro omarice Maribor
- elektroinštalacije novogradnja Maribor cena
- električar Lenart / Slovenska Bistrica / Ruše
- elektro vzdrževanje za podjetja Maribor

Ko te ne omenijo, poglej, katere vire AI citira. Tisti viri so seznam, kamor se je treba vpisati.

---

## Akcijski načrt

**Takoj (ta teden, večinoma koda)**
1. ~~Favicon in apple-icon~~ (narejeno 10. 12.)
2. ~~Popravi `og:url`, dodaj JPG OG sliko 1200×630~~ (narejeno)
3. ~~Razširi schema in jo premakni v layout, dodaj FAQPage~~ (narejeno; manjkajo naslov, geo, delovni čas, ko jih dobimo)
4. ~~Boljša H1 na `/o-nas` in `/kontakt`, krajši title domače strani~~ (narejeno)
5. ~~`/redesign` v produkciji vrne 404~~ (narejeno; v dev načinu ostaja)
6. Odloči uradno ime podjetja in ga poenoti v kodi

**Ta mesec**
7. Ustvari/uredi Google Business Profile, Bing Places in Apple Business Connect; poveži Search Console in Bing Webmaster Tools, oddaj sitemap
8. Začni zbirati ocene po vsakem delu
9. Stran politike zasebnosti, podatki o podjetju v nogi
10. Prve 3 strani storitev: polnilnice, prenova, meritve

**Naslednje 3 mesece**
11. Preostale strani storitev in `/storitve` pregled
12. `/reference` z 6–10 resničnimi projekti
13. Vnosi v imenike z enakim NAP
14. 1–2 članka na mesec iz seznama zgoraj

**Kasneje**
15. Strani krajev, kjer imate reference
16. Povezave: lokalni partnerji (arhitekti, gradbinci, trgovine z elektro materialom), OOZ Maribor, lokalni mediji
17. Po 3 mesecih v Search Console poišči poizvedbe na pozicijah 8–20 in jih ciljno izboljšaj

## Kaj potrebujemo od naročnika

- Uradno ime podjetja in naslov sedeža (AJPES)
- Ali obstaja Google Business Profile in kdo ima dostop
- Dostop do Search Console (ali ga postavimo)
- Fotografije resničnih del in dovoljenje za objavo
- Izobrazba, licence, partnerji/proizvajalci, delovni čas, ali izvajajo nujne intervencije
