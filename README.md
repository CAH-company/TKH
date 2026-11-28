# TMHiZK – strona internetowa

Nowa strona Towarzystwa Miłośników Historii i Zabytków Krakowa.

- `web/` – publiczna strona (Next.js, **statyczny eksport** → `web/out/`)
- `studio/` – panel redakcyjny Sanity (hostowany na `*.sanity.studio`)
- `scripts/migrate/` – migracja treści ze starej Joomli
- `redirects.json` – stare adresy → nowe (generowane)

## Dla dewelopera

```bash
corepack enable          # pnpm
pnpm install
cp .env.example .env.local   # uzupełnij project ID
pnpm --filter web dev        # http://localhost:3000
pnpm --filter studio dev     # http://localhost:3333
pnpm --filter web build      # → web/out (wrzucasz na dowolny hosting)
pnpm --filter studio deploy  # wdrożenie panelu
pnpm typegen                 # typy TS z schematów/zapytań
```

Bez `NEXT_PUBLIC_SANITY_PROJECT_ID` strona buduje się z **danych przykładowych** (`web/src/sanity/sample.ts`) – do podglądu wyglądu.

Zmienne `web/` dla Next.js czytane są z `web/.env.local` (skopiuj tam część „web”).

### Pierwsze uruchomienie Sanity

1. `pnpm --filter studio exec sanity login` → `sanity init --env` lub utwórz projekt na sanity.io/manage (plan Free).
2. Wpisz project ID do `.env.local`, `web/.env.local`, `studio/.env` (`SANITY_STUDIO_PROJECT_ID`).
3. Dataset `production` – **publiczny** (treść i tak jest publiczna; nie potrzeba tokenu do odczytu).
4. **API → CORS origins:** tylko `http://localhost:3000`, `http://localhost:3333`, domena produkcyjna, domena Studio. Bez „Allow credentials” poza Studio.
5. `pnpm --filter studio deploy`.

### Publikacja → przebudowa strony

Strona jest statyczna, więc po każdej publikacji w Sanity trzeba ją przebudować. Działa to tak:

`Publish w Sanity → webhook „Vercel rebuild” → Vercel Deploy Hook „sanity-publish” → build z gałęzi main → strona zaktualizowana (ok. 1 min)`

- **Sanity webhook** (sanity.io/manage → API → Webhooks): dataset `production`, zdarzenia create/update/delete, filtr `_type in ["post","sponsor","page","publication","siteSettings","category","place","placeCategory"]`. Dodając nowy typ treści widoczny na stronie, dopisz go do filtra.
- **Vercel Deploy Hook** (projekt → Settings → Git → Deploy Hooks): URL jest tajny – trzymaj go tylko w webhooku Sanity, nie w repo.
- Push do `main` także wywołuje build na Vercelu.
- `.github/workflows/build-deploy.yml` działa tylko jako kontrola (lint, typecheck, build); wdrożenia robi Vercel.

Sponsorzy z datami ważności: filtr liczony **na dzień builda**. Jeśli ważność ma się zmieniać bez publikacji, dodaj do workflow `schedule: - cron: '0 3 * * *'`.

### Hosting – nagłówki i przekierowania

W `web/public/` są szablony, kopiowane do `out/`:

- `_headers`, `_redirects` – Cloudflare Pages / Netlify
- `.htaccess` – Apache (hosting współdzielony)

Po wyborze hostingu usuń niepotrzebne. CSP wymaga `'unsafe-inline'` dla skryptów (Next.js wstawia inline skrypty startowe w statycznym eksporcie).

### Migracja ze starej strony

```bash
pnpm --filter migrate crawl          # pobiera starą stronę do scripts/migrate/.cache (bez zapisu do Sanity)
pnpm --filter migrate import-content --dry-run
pnpm --filter migrate import-content # wymaga SANITY_WRITE_TOKEN w .env.local
pnpm --filter migrate redirects      # redirects.json + reguły w .htaccess/_redirects
```

Skrypty są idempotentne (`_id` z oryginalnego URL, `createOrReplace`). Daty publikacji pochodzą z kanału RSS starej strony; artykuły bez daty dostają `2000-01-01` i ostrzeżenie w logu – do poprawy ręcznie (lub z eksportu bazy Joomli). Po migracji **usuń token zapisu** w Sanity. Obrazy dostają `alt` „TODO: …” – redakcja powinna je uzupełnić.

### Bezpieczeństwo

- Frontend nie zawiera sekretów – tylko `NEXT_PUBLIC_SANITY_PROJECT_ID` i `NEXT_PUBLIC_SANITY_DATASET`.
- Tokeny tylko w `.env.local` (ignorowane przez git) i GitHub Secrets.
- Treść z CMS renderowana wyłącznie przez Portable Text (bez surowego HTML).
- `pnpm audit` uruchamiany w CI.

---

## Dla redaktorów (instrukcja dla Towarzystwa)

### Konta

- Każdy redaktor ma **własne konto** Sanity (zaproszenie od administratora: sanity.io/manage → Members → Invite). **Nie udostępniamy haseł.**
- Logowanie przez Google lub e-mail; **włącz weryfikację dwuetapową (2FA)** na koncie Google / Sanity.
- Role: **Administrator** – 1–2 osoby (zarządzają kontami); **Editor** – pozostali.
- Gdy ktoś przestaje być redaktorem, administrator usuwa go z projektu.

### Jak dodać aktualność

1. Wejdź na adres panelu (TODO: `https://tmhizk.sanity.studio`) i zaloguj się.
2. **Aktualności** → przycisk **+** (lub „Create”).
3. Wpisz **Tytuł**, przy **Adres (slug)** kliknij **Generate**.
4. Uzupełnij **Zajawkę**, dodaj **Zdjęcie główne** i **koniecznie opis obrazu** (tekst alternatywny).
5. Napisz **Treść** – nagłówki, listy, linki; obrazy i pliki PDF dodasz przyciskiem „+” w edytorze.
6. Kliknij **Publish**. Strona odświeży się sama w ciągu kilku minut.

Ważną aktualność możesz zaznaczyć jako **Przypięta na górze**.

### Jak dodać sponsora

1. **Sponsorzy i partnerzy** → **+**.
2. Nazwa, logo (z opisem), adres strony, **Poziom** (Mecenas / Partner / Sponsor / Patronat).
3. **Kolejność** – mniejsza liczba = wyżej. Opcjonalnie **Widoczny od / do**.
4. Aby ukryć sponsora bez usuwania – odznacz **Aktywny**. Kliknij **Publish**.

### Jak dodać znacznik na mapie

1. **Mapa → Znaczniki na mapie** → **+**. (Najpierw w **Mapa → Etykiety znaczników** utwórz etykiety, np. Zabytki, Muzea, Kawiarnie, i wybierz kolor pinezki.)
2. Wpisz **Nazwę**, kliknij **Generate** przy adresie, wybierz **Etykietę**.
3. W polu **Lokalizacja** kliknij na mapie lub przeciągnij pinezkę (współrzędne można też wpisać ręcznie).
4. Dodaj **Zdjęcie główne** z opisem (opcjonalne), **Krótki opis do dymka** (max 200 znaków) i opcjonalnie pełny opis, galerię, godziny otwarcia.
5. Kliknij **Publish**. Aby ukryć miejsce bez usuwania – odznacz **Opublikowane na stronie**.

### Mapa – uwagi dla dewelopera

- Mapa działa bez zewnętrznych usług: MapLibre + własny plik `web/public/map/krakow.pmtiles` (~35 MB), fonty i sprite'y w `web/public/map/`.
- Hosting musi obsługiwać żądania `Range` dla `/map/*` i wysyłać nagłówki CORS (skonfigurowane w `vercel.json`, `_headers`, `.htaccess`).
- Studio ładuje podkład z publicznej strony: ustaw `SANITY_STUDIO_MAP_ORIGIN` (np. `https://www.tmhzk.krakow.pl`).
