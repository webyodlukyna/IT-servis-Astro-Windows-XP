# XP IT pomoc

Šablona webu pro IT servis a technickou pomoc ve stylu plochy Windows XP. Postavená v [Astru](https://astro.build), bez UI frameworku, s jedním malým JavaScriptem a jedním CSS souborem.

Obsah v repozitáři je ukázkový (název „IT Pomoc“, e-mail `info@example.com`, ceny, reference, články). Nahraď ho vlastním.

Návštěvník dostane plochu s ikonami, okny, která lze přetahovat, Start menu a hlavní panel s hodinami. Pod tím je normální obsah firemního webu: služby, ceník, reference, blog, časté dotazy a kontakt.

> Projekt je fanouškovská stylizace. S Microsoftem nijak nesouvisí a nepoužívá žádné jeho soubory, písma ani zvuky. Ikony jsou emoji, vzhled je čisté CSS a úvodní zvuk se generuje přes WebAudio.

## Co v tom je

- **Plocha ve stylu XP:** okna s přetahováním, minimalizací, maximalizací (i dvojklikem na titulek) a zavíráním, tlačítka oken na hlavním panelu, Start menu, hodiny a „vypnutí počítače“.
- **Průvodce „Co se stalo?“:** klikací průvodce (zařízení, příznaky, výsledek) s animací ve stylu defragmentace. Na konci nabídne související články a předvyplněný e-mail.
- **Centrum zabezpečení:** pět otázek, barevné stavy a souhrnné hodnocení s radami.
- **Správce úloh:** parodie s živě se měnícími hodnotami. Otevře se ze Start menu nebo pravým kliknutím na hlavní panel.
- **Příkazový řádek:** příkazy otevírají okna webu, plus pár vtipných (`help`, `dir`, `ping`, `format c:` a další), historie šipkami.
- **Blog:** články v Markdownu, každý se otevře ve vlastním okně. Odkazy z článků na `/kontakt/`, `/sluzby/` a podobně otevírají příslušná okna.
- **Mobil:** okna se na úzké obrazovce řadí na střed, Start menu se vejde a posouvá se uvnitř, vstupy mají 16 px proti zoomu v iOS.
- **Přístupnost a pohyb:** animace respektují `prefers-reduced-motion`. Obsah (služby, ceník) je v HTML, takže ho vidí i vyhledávače.
- **Stránka 404** ve stylu modré obrazovky.

## Rychlý start

```bash
npm install
npm run dev
```

Web poběží na `http://localhost:4321`. Produkční build vytvoříš příkazem `npm run build` (výstup v `dist/`) a lokálně ho zkontroluješ příkazem `npm run preview`. Potřebuješ aktuální LTS verzi Node.js.

## Struktura

```
src/
  components/Window.astro   okno (titulek, tlačítka, obsah ve slotu)
  content/blog/*.md         články
  data/
    site.ts                 název, popisy, e-mail, město
    services.ts             služby a časté dotazy
    cenik.ts                ceník
    references.ts           reference
    home.ts                 úvodní okno: typické problémy, důvody, postup
    pruvodce.ts             zařízení a příznaky pro průvodce
    zabezpeceni.ts          otázky pro Centrum zabezpečení
    ulohy.ts                procesy ve Správci úloh
  lib/posts.ts              načtení článků
  pages/
    index.astro             plocha a všechna okna
    404.astro               modrá obrazovka
    blog/[slug].astro       samostatná stránka článku
    sitemap.xml.ts          generovaná sitemapa
    robots.txt.ts           generovaný robots.txt
    llms.txt.ts             generovaný llms.txt
  scripts/desktop.js        chování plochy, průvodce, příkazový řádek, zvuk
  styles/xp.css             veškerý vzhled
public/                     favicon.svg, og.png
```

## Úprava obsahu

Texty žijí hlavně v `src/data`. Úpravou polí se změní obsah oken, nikde není potřeba sahat do HTML.

- **Základní údaje:** `site.ts` (název, popisy pro vyhledávače, kontaktní e-mail, město). Z e-mailu se skládá odkaz `mailto:` i formulář v okně Kontakt.
- **Úvodní okno:** nadpis a odstavce jsou přímo v okně `vitejte` v `src/pages/index.astro`. Seznam „Znáte to?“ je v `home.ts`.
- **Služby a dotazy:** `services.ts`. Ikona služby je klíč, jehož emoji je v objektu `emoji` v `index.astro`.
- **Ceník:** `cenik.ts` (přehled, skupiny s řádky `[název, cena]` a důležité informace).
- **Reference:** `references.ts`, každá se skupinou `client`, `tool` nebo `demo`, tagy a popisem.
- **Blog:** přidej soubor `.md` do `src/content/blog`:

  ```md
  ---
  title: 'Název článku'
  description: 'Krátký popis'
  date: 2026-01-01
  tags:
    - Poradna
  draft: false
  ---
  ```

  Odkazy na okna píšeš jako `[Kontakt](/kontakt/)` nebo `[článek](/blog/slug-clanku/)`.
- **Průvodce:** v `pruvodce.ts` přidej zařízení (`id`, `icon`, `title`, volitelný `post`) a jeho příznaky (`text`, `causes`, `tip`, volitelný `post` se slugem článku).
- **Centrum zabezpečení:** `zabezpeceni.ts`.
- **Správce úloh:** `ulohy.ts` (`name`, `cpu`, `mem`, `desc`, `msg`).
- **Příkazy v konzoli:** objekty `cmdWindows` a `cmdCommands` v `src/scripts/desktop.js`.

### Nové okno

V `src/pages/index.astro` přidej:

```astro
<Window id="moje-okno" title="Název" icon="📄" w={480} h={360} x={200} y={60}>
  Obsah okna
</Window>
```

a řádek do pole `apps`, aby k němu vznikla ikona na ploše i položka ve Start menu:

```js
['moje-okno', '📄', 'Název'],
```

Okno otevře kterékoli tlačítko nebo odkaz s atributem `data-open="moje-okno"`.

## SEO

- V `<head>` každé stránky je titulek, popis, canonical, robots, Open Graph, Twitter Card a strukturovaná data JSON-LD (`ProfessionalService`, `WebSite` a `FAQPage` na hlavní stránce, `BlogPosting` a `BreadcrumbList` u článků). Zajišťuje to komponenta `src/components/Seo.astro`.
- Každý článek má kromě okna na ploše i vlastní stránku `/blog/slug/`, kterou umí indexovat vyhledávače.
- Při buildu se generují `sitemap.xml`, `robots.txt` a `llms.txt` (soubory `src/pages/*.ts`). Seznam článků se do nich doplní sám.
- V `src/data/site.ts` nastav `SITE_URL` na ostrou doménu, jinak budou canonical odkazy a sitemap mířit na ukázkovou adresu.
- Sdílecí obrázek je `public/og.png` (1200×630), nahraď ho vlastním.

## Nasazení

Výstup je statický web, nasadí se na jakýkoli static hosting (Netlify, Cloudflare Pages, vlastní server). Na vlastní doméně bez podadresáře funguje bez úprav. Pro nasazení do podadresáře (třeba GitHub Pages s adresou `uzivatel.github.io/repo`) je potřeba nastavit `base` v `astro.config.mjs` a upravit absolutní odkazy (`/favicon.svg`, `/` na stránce 404).

Na hostingu nastav `404.html` jako chybovou stránku.

## Kontaktní formulář

Formulář nemá backend. Po odeslání otevře e-mailového klienta s předvyplněnou zprávou na adresu z `site.ts`. Pokud chceš odesílání přímo z webu, napoj ho na vlastní službu.

## Použití jako šablona na GitHubu

V repozitáři otevři Settings, v části General zaškrtni „Template repository“. Pak půjde tlačítkem „Use this template“ vytvořit nový repozitář. Před zveřejněním nahraď ukázkový obsah svým (viz výše).

## Autor

Vytvořil Lukáš z [OpravWeb](https://opravweb.cz), e-mail [info@opravweb.cz](mailto:info@opravweb.cz).

## Licence

Šablona je volně ke stažení a k jakékoli úpravě i dalšímu použití, včetně komerčního, bez povinnosti odkazu. Licence MIT, viz soubor [LICENSE](LICENSE).
