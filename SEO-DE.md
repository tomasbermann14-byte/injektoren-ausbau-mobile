# SEO pro německý trh – větev `seo-de`

Připraveno 29. 11. 2026 (Europe/Prague). **Tato větev není sloučená do `main` a nic živého se nezměnilo.**

Náhled dál běží z `main`: https://tomasbermann14-byte.github.io/injektoren-ausbau-mobile/

## Co je v této větvi

- Zkrácené popisy (meta description) u úvodu (180 → 153 znaků) a u stránky o injektorech (176 → 159). Titulky sjednocené na značku RENOVO. Žádná nová fakta, ceny, recenze ani otevírací doba.
- Doplněné značky `twitter:title`, `twitter:description`, `twitter:image` a `og:image:alt` na všech stránkách včetně Impressum, Datenschutz a 404. Tělo právních stránek je beze změny (jen alternativní text loga, viz níže).
- `hreflang="de"` a `x-default` na kanonických stránkách (ne na 404). Na úvodu navíc odkaz `hreflang="cs"` na https://vytazeni-vstriku.cz/ (stejně jako už je v menu). Aby byl pár kompletní, měl by český web odkazovat zpět – to v tomto commitu není.
- JSON-LD: na úvodu `WebSite` + `WebPage` (`inLanguage: de`) + `AutoRepair` s NAP (Renovo Servis / Tomáš Bermann, Na Příkopech 1468/2, 408 01 Rumburk, CZ, +420 728 227 803, info@renovoservis.cz). `alternateName` doplněno o „Renovo Servis“. `knowsLanguage` je u zakladatele `"cs"` (na webu je výslovně „Ich spreche Tschechisch“; němčina jako mluvený jazyk se nedoplňuje). Na servisních stránkách je `Service`, v galerii `ImageGallery`.
- H1 na úvodu změněno z hesla „Wir ziehen auch, was abgerissen ist“ na „Ausbau von Injektoren und Glühkerzen“. Původní heslo je první větou perexu. **Doporučena kontrola rodilým mluvčím** (viditelná změna).
- Alternativní text loga „Logo Renovoservis“ → „Logo RENOVO“ (8 výskytů). V galerii drobně upraven jeden kostrbatý alt. **Doporučena kontrola rodilým mluvčím.**
- České slugy souborů (`vytahovani-vstrikovacu.html` atd.) a kotvy (`#sluzby`, `#realizace`, `#vyjezd`, `#o-mne`) se **nepřejmenovávají**. Návrh německých URL je v reportu, až po schválení a s přesměrováním.

Nepřidáváno: CNAME, custom domain, změna `robots.txt` / `sitemap.xml` v repozitáři (canonical zůstává na .de). Připravené sitemapy jsou mimo repo: `/workspace/seo-prep/`.

## Kontrolovat rodilým mluvčím / právně

- Nové H1 a přesun hesla do perexu na úvodu.
- Formulace meta popisů a alternativních textů (zejména „Verbrannte Glühkerze oder Zündkerze…“).
- Impressum a Datenschutz se v obsahu neměnily, ale před ostrým provozem na .de je i tak vhodná právní kontrola (už dříve poznamenáno).
- `hreflang` na český web: jen úvod ↔ úvod; podstránky nemají 1:1 protějšky.

## Sloučení do main (až Tomáš schválí)

```bash
git checkout main
git merge --ff-only seo-de
git push origin main
```

Po sloučení GitHub Pages nasadí změny z `main`. Canonical, sitemap a robots dál ukazují na injektoren-ausbau-mobile.de, která zatím vrací 403, dokud neschválíte přepnutí DNS u Webglobe.

## Vrácení zpět

Na tag výchozího v2 buildu:

```bash
git checkout main
git reset --hard v2-baseline
git push --force-with-lease origin main
```

Nebo jen na poslední živý commit `main` před touto větví (`a5b3970`):

```bash
git checkout main
git reset --hard a5b3970
git push --force-with-lease origin main
```

`v2-baseline` je starší (62344ec) než současný obsah z Drive na `main` (11d3e6f / a5b3970). Pro vrácení jen SEO změn použijte `a5b3970`.


## Druhá vlna (zkrácení textů)

Další commit na stejné větvi `seo-de`: kratší německé H2/H3 a zhuštěné odstavce, bez nových faktů. Právní stránky beze změny. Podrobný před/po záznam je v `/workspace/seo-prep/CHANGES-2.md` (mimo repo, nepublikováno).
