# Autoservis Petr Tuček – web

Prémiový, rychlý web autoservisu (Petr Tuček, IČO 05082731, provozovna Malešovice 113).

**Stack:** [Astro 7](https://astro.build) · Tailwind CSS 4 · TypeScript · Cloudflare Workers (statické stránky + 1 serverový endpoint) · Resend (e-maily z formuláře).

## Spuštění

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # produkční build (.cloudflare/output)
npm run preview    # náhled buildu v runtime Cloudflare Workers
npx astro check    # typová kontrola
```

Vyžaduje Node.js ≥ 22.23.4 (verze pro Cloudflare build je v `.node-version`).

## Struktura

| Cesta | Obsah |
| --- | --- |
| `src/config/site.ts` | **Jediný zdroj údajů o firmě** – kontakty, adresa, otevírací doba, sociální sítě, mapy |
| `src/content/sluzby/*.md` | Služby (texty, fotka, body „v kostce“) – z nich se generují karty i podstránky `/sluzby/…` |
| `src/data/reviews.ts` | Skutečné recenze (prázdné = sekce se na produkci nezobrazí) |
| `src/data/gallery.ts` | Fotky v galerii |
| `src/components/` | Sekce webu (Hero, Services, Specialization, WhyUs, Process, About, Reviews, Gallery, Contact…) |
| `src/styles/global.css` | Design systém – barvy, typografie, tlačítka, animace |
| `src/lib/booking/` | Zpracování objednávek (validace, rozhraní `BookingProvider`, implementace Resend) |
| `src/pages/api/booking.ts` | Serverový endpoint formuláře (běží jako Cloudflare Worker) |
| `cloudflare.config.ts` | Konfigurace Workeru (název, compatibility date, bindingy) |
| `src/assets/brand/` | Logo (SVG, text převedený na křivky; černé části = `currentColor`) |
| `brand/` | Originální podklady od klienta (logo, fotky) |

## Design systém

- Barvy: černá/grafit (`ink-*`), šedé (`steel-*`), světlá sekce (`paper`), akcent z loga `brand` = `#9E1825`
  (světlejší `brand-400/500` pro text a detaily na tmavém pozadí kvůli kontrastu).
- Písma: Barlow Condensed (nadpisy) + Inter (text), self-hosted přes Fontsource.
- Animace: CSS + malý IntersectionObserver skript (`src/scripts/ui.ts`), respektují `prefers-reduced-motion`.

## Objednávkový formulář

Formulář posílá `POST /api/booking` (JSON s JS, klasický POST bez JS → přesměrování na `/dekujeme` nebo `/objednavka-chyba`).
Validace je sdílená (zod na serveru, lehké validátory v prohlížeči), obsahuje honeypot a jednoduchý rate-limit.

**Konfigurace (Cloudflare → Workers & Pages → tucek → Settings → Variables and Secrets)** – viz `.env.example`
(lokálně do `.dev.vars`):
`RESEND_API_KEY`, `BOOKING_TO_EMAIL`, `BOOKING_FROM_EMAIL` (doména odesílatele musí být ověřená v Resendu).
Bez nich formulář **nepředstírá úspěch** – zobrazí, že online objednávky zatím nejsou aktivní, a nabídne telefon.

**Budoucí rezervační systém:** stačí přidat novou implementaci `BookingProvider` v `src/lib/booking/providers/`
(např. Reservio, Cal.com nebo vlastní DB) a zaregistrovat ji v `src/lib/booking/index.ts` + `BOOKING_PROVIDER`.

## SEO

Title/description pro každou stránku, canonical, Open Graph, `sitemap-index.xml`, `robots.txt`,
JSON-LD `AutoRepair` (adresa, GPS, otevírací doba, telefony, IČO/DIČ, oblast působnosti) a `Service` + `BreadcrumbList` na podstránkách.

## Nasazení (Cloudflare Workers)

1. Cloudflare → **Workers & Pages → Create application → Import a repository** a vybrat tento repozitář
   (jde o **Worker**, ne o Cloudflare Pages – Pages už Astro adaptér nepodporuje).
2. Nastavit:
   - **Build command:** `npx cf build`
   - **Deploy command:** `npx cf deploy --prebuilt`
3. V **Settings → Variables and Secrets** přidat jako typ **Secret** (přežijí další deploye):
   `RESEND_API_KEY`, `BOOKING_TO_EMAIL`, `BOOKING_FROM_EMAIL`.
4. Domény jsou v `cloudflare.config.ts` (`domains`) a připojí se při deployi – v DNS pro ně nesmí být jiné A/AAAA/CNAME záznamy.

Ruční nasazení z počítače: `npx cf deploy`.

## TODO – doplnit od klienta

- [ ] **Fotky** – nahradit placeholdery v `src/assets/placeholder/` reálnými fotkami dílny, týmu a prací
      (stačí soubor se stejným názvem, nebo upravit importy). Placeholdery pochází z [Unsplash](https://unsplash.com/license).
- [ ] **E-mail servisu** → `site.email` v `src/config/site.ts`
- [ ] **Otevírací doba** – ověřit (nyní předpoklad Po–Pá 8:00–17:00, víkend zavřeno)
- [ ] **Sociální sítě / Google profil** → `site.social`
- [ ] **Text „O nás“** – skutečný příběh a tým (`src/components/About.astro`)
- [ ] **Rozsah služeb** – ověřit texty v `src/content/sluzby/*.md` (každý soubor má poznámku TODO)
- [ ] **Recenze** – vložit skutečné recenze do `src/data/reviews.ts`
- [x] **Doména** – `https://tucekautoservis.cz` (lze přepsat přes `PUBLIC_SITE_URL`)
- [ ] **Zásady ochrany osobních údajů** – nechat zkontrolovat (`src/pages/ochrana-osobnich-udaju.astro`)
