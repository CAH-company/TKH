# CLAUDE.md — Nowa strona TMHiZK

## O projekcie

Przebudowa strony **Towarzystwa Miłośników Historii i Zabytków Krakowa** (TMHiZK), obecnie `https://www.tmhzk.krakow.pl` (stary Joomla). Towarzystwo wydaje m.in. _Rocznik Krakowski_. Siedziba: ul. św. Jana 12, 31-018 Kraków.

Cel: nowoczesna, szybka, czytelna strona + wygodny i **bezpieczny** panel do edycji aktualności i sponsorów dla nietechnicznych redaktorów.

Odbiorcą jest stowarzyszenie non-profit: liczy się zerowy lub minimalny koszt utrzymania i minimum rzeczy do pilnowania w przyszłości.

## Kluczowe decyzje architektoniczne (nie zmieniać bez uzgodnienia)

1. **Headless CMS: Sanity (plan Free).** Nie budujemy własnego logowania ani własnego panelu. Logowanie, hasła, 2FA i role obsługuje Sanity.
2. **Frontend: Next.js (App Router, TypeScript) ze statycznym eksportem** (`output: 'export'`). Publiczna strona to wyłącznie HTML/CSS/JS/obrazki: bez bazy danych, bez API routes, bez formularza logowania na stronie.
3. **Sanity Studio wdrażane na hosting Sanity** (`sanity deploy` → `*.sanity.studio`), nie na serwer Towarzystwa. Panel nie leży na tym samym hostingu co strona.
4. **Hosting nie jest jeszcze wybrany.** Kod musi być niezależny od hostingu. Wynik builda (`out/`) ma dać się wrzucić na zwykły hosting współdzielony (SFTP), Cloudflare Pages, Netlify albo VPS. Nie używaj funkcji wymagających serwera Node w runtime (ISR, middleware, Server Actions, route handlers, `next/image` z domyślnym optymalizatorem).
5. **Aktualizacja treści:** publikacja w Sanity → webhook → GitHub Actions (`repository_dispatch`) → build → deploy. Krok deploy na razie jako placeholder/TODO do uzupełnienia po wyborze hostingu.

## Stack

- Next.js (najnowsza stabilna), React, TypeScript (strict)
- Tailwind CSS
- Sanity v3: `sanity`, `next-sanity`, `@sanity/image-url`, `@portabletext/react`
- GROQ do zapytań, typy generowane przez `sanity typegen`
- Package manager: pnpm
- ESLint + Prettier

## Struktura repo (monorepo)

```
/
├─ web/            # Next.js – publiczna strona (static export)
├─ studio/         # Sanity Studio – panel redakcyjny
├─ scripts/
│  └─ migrate/     # skrypty migracji treści z Joomli do Sanity
├─ .github/workflows/
│  └─ build-deploy.yml
├─ redirects.json  # mapa starych URL-i Joomli → nowe ścieżki
└─ CLAUDE.md
```

## Model treści (Sanity schemas)

Zacznij od tych typów. Pola po polsku w etykietach (`title`), nazwy techniczne po angielsku.

- **`post` (Aktualność):** `title`, `slug`, `publishedAt`, `excerpt`, `mainImage` (z `alt` wymaganym), `body` (Portable Text: nagłówki, listy, linki, obrazy, pliki PDF), `category` (ref), `isPinned`.
- **`category`:** `title`, `slug`.
- **`sponsor`:** `name`, `logo` (z `alt`), `url`, `tier` (np. mecenas / partner / sponsor / patronat), `order`, `validFrom`, `validTo`, `isActive`. Na stronie pokazuj tylko aktywnych i ważnych na dzień builda, posortowanych po `tier` i `order`.
- **`page` (strona statyczna):** `title`, `slug`, `body`, `seo`. Np. O Towarzystwie, Władze, Statut, Członkostwo, Kontakt.
- **`publication`:** `title`, `volume`/`year`, `cover`, `description`, `pdf` lub link zewnętrzny (np. journals.akademicka.pl). Dla _Rocznika Krakowskiego_ i innych wydawnictw.
- **`event` (opcjonalnie):** `title`, `date`, `location`, `description`. Dodać, jeśli audyt starej strony pokaże, że są wydarzenia.
- **`siteSettings` (singleton):** nazwa, adres, e-mail, telefon, social media, domyślne SEO, logo, stopka.
- Obiekt **`seo`:** `metaTitle`, `metaDescription`, `ogImage`.

Wielojęzyczność: obecna strona ma ścieżkę `/pl/`. **TODO:** potwierdzić, czy potrzebna jest wersja angielska. Do czasu potwierdzenia buduj tylko PL, ale nie zamykaj drogi do i18n (np. teksty interfejsu w jednym pliku słownika).

## Podstrony (wstępnie)

- `/` — hero, najnowsze aktualności, wyróżnione publikacje, pas sponsorów
- `/aktualnosci` + `/aktualnosci/[slug]` — lista z paginacją (statyczną) i szczegóły
- `/publikacje` + `/publikacje/[slug]`
- `/sponsorzy` — pełna lista z podziałem na poziomy
- `/[slug]` — strony statyczne z CMS
- `/kontakt` — dane z `siteSettings` + mapa (statyczny embed lub link; bez formularza wymagającego backendu, chyba że uzgodnimy usługę zewnętrzną)
- `404`

Wszystkie ścieżki dynamiczne generowane przez `generateStaticParams`.

## Bezpieczeństwo (wymagania twarde)

- **Zero sekretów we frontendzie.** We `web/` używamy tylko publicznych wartości: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`. Dataset jest publiczny (wymóg planu Free; treść i tak jest publiczna), więc token do odczytu nie jest potrzebny.
- Tokeny z prawem zapisu (dla skryptu migracji, webhooków) **tylko** w `.env.local` (w `.gitignore`) i w GitHub Secrets. Nigdy nie commituj `.env*` poza `.env.example`.
- Treść z CMS renderuj wyłącznie przez Portable Text. **Żadnego `dangerouslySetInnerHTML`** z treścią redakcyjną.
- W Sanity: CORS origins ograniczone do domeny produkcyjnej, localhost i domeny Studio. Webhook do GitHuba z sekretem.
- W README instrukcja dla Towarzystwa: osobne konto Sanity dla każdego redaktora (bez wspólnych haseł), logowanie przez Google/e-mail z włączonym 2FA, role: Administrator (1–2 osoby) / Editor (reszta).
- Przygotuj nagłówki bezpieczeństwa (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS) jako szablony dla różnych hostingów: `web/public/_headers` (Cloudflare/Netlify) i `web/public/.htaccess` (Apache). Właściwy wybierzemy razem z hostingiem.
- Zależności: tylko potrzebne, aktualne, sprawdzone (`pnpm audit`).

## Jakość i UX

- **Dostępność WCAG 2.1 AA:** semantyczny HTML, kontrast, obsługa klawiatury, `alt` wymagany w schemacie obrazów, widoczny focus. Odbiorcy to często osoby starsze: duże, czytelne fonty, prosta nawigacja.
- Mobile-first, responsywność.
- Wydajność: Lighthouse ≥ 90 we wszystkich kategoriach. Obrazy przez Sanity Image CDN (`@sanity/image-url` z `width`/`auto=format`) z własnym loaderem dla `next/image` lub `images.unoptimized`.
- SEO: metadane z CMS, Open Graph, `sitemap.xml` i `robots.txt` generowane przy buildzie, dane strukturalne `Organization`.
- Styl wizualny: elegancki, „historyczny, ale nowoczesny”: dużo światła, szeryfowy krój dla nagłówków, stonowana paleta (np. odcienie kamienia/cegły krakowskiej). Kierunek do potwierdzenia makietą przed pełnym wdrożeniem.

## Migracja ze starej strony

- Skrypty w `scripts/migrate/`: pobranie artykułów ze starej strony (scraping HTML lub eksport z bazy Joomli, jeśli dostaniemy dostęp) → konwersja HTML do Portable Text (`@sanity/block-tools`) → import przez Sanity client z tokenem zapisu.
- Pobierz i wgraj do Sanity obrazy i PDF-y. Zachowaj daty publikacji.
- Skrypty idempotentne (deterministyczne `_id`, np. z oryginalnego URL), żeby można je było puszczać wielokrotnie.
- Zbuduj `redirects.json` (stary URL → nowy) i generuj z niego reguły przekierowań 301 dla wybranego hostingu. Stare linki z Google i z publikacji nie mogą się zepsuć.

## Komendy (do uzupełnienia przy scaffoldingu)

```
pnpm install
pnpm --filter web dev        # strona: localhost:3000
pnpm --filter studio dev     # panel: localhost:3333
pnpm --filter web build      # static export do web/out
pnpm --filter studio deploy  # wdrożenie Studio na *.sanity.studio
pnpm typegen                 # typy z schematów i zapytań GROQ
```

## Kolejność prac

1. Scaffolding monorepo (web + studio), konfiguracja TS/ESLint/Tailwind, `.env.example`.
2. Schematy Sanity + konfiguracja Studio (struktura panelu: Aktualności, Sponsorzy, Publikacje, Strony, Ustawienia).
3. Layout, nawigacja, stopka, strona główna na danych testowych.
4. Wszystkie podstrony + SEO + sitemap.
5. Workflow GitHub Actions (build na push i na `repository_dispatch` z Sanity; deploy jako TODO).
6. Skrypty migracji + `redirects.json`.
7. Szablony nagłówków bezpieczeństwa, testy dostępności i Lighthouse.
8. README dla dewelopera + krótka instrukcja dla redaktorów (jak dodać aktualność i sponsora).

## Zasady pracy

- Kod, nazwy i commity po angielsku; teksty interfejsu i etykiety w panelu po polsku.
- Małe, logiczne commity. Przed większą zmianą architektury zapytaj.
- Nie wymyślaj treści o Towarzystwie (historii, składu władz itp.). Używaj placeholderów oznaczonych `TODO` albo treści z migracji.
- Jeśli coś wymaga serwera w runtime, zatrzymaj się i zaproponuj alternatywę zgodną ze statycznym eksportem.
