# Wdrożenie produkcyjne: status i plan

Dokument z 29.11.2026. Opisuje, co jest gotowe, jak będzie wyglądać produkcja na koncie Towarzystwa i co zostaje do zrobienia przed przełączeniem domeny.

## 1. Jak działa strona (produkcyjnie)

```
Redaktor publikuje w Sanity ──► webhook ──► Deploy Hook hostingu ──► build (Next.js, statyczny eksport)
                                                                         │
                                                      web/out (HTML/CSS/JS) ──► hosting + CDN
```

- Strona to czysty statyczny eksport (`output: 'export'`): bez serwera, bazy i logowania na stronie. Nic nie „psuje się” w tle.
- Treści (teksty, zdjęcia, PDF-y) leżą w Sanity i są pobierane **podczas builda**. Zdjęcia serwuje CDN Sanity (zmniejszanie i format `auto=format` po stronie Sanity).
- Panel redakcyjny (Studio) działa na `*.sanity.studio`, poza hostingiem strony.
- Build trwa 1–2 minuty, więc zmiana jest widoczna na stronie po tym czasie od publikacji.

## 2. Gdzie leżą pliki

| Co | Gdzie | Limity (Free, stan 11.2026) |
|---|---|---|
| Kod, logo, grafika OG | repozytorium Git | n/d |
| Zdjęcia, albumy, PDF-y, dokumenty | Sanity (asset CDN) | 100 GB plików, 100 GB transferu, 1 mln zapytań CDN/mies., 10 000 dokumentów. Twarde limity, bez dopłat |
| Mapa Krakowa `web/public/map/krakow.pmtiles` | w repo (35 MB) | **Cloudflare Pages: max 25 MiB na plik**, więc przy Cloudflare przenieść do R2 albo zrobić mniejszy wycinek |
| Filmy | YouTube (linki) | nie wgrywać do Sanity |

Cloudflare R2 (Free): 10 GB, 1 mln zapisów i 10 mln odczytów miesięcznie, transfer wychodzący bezpłatny. Do zdjęć i PDF-ów go nie używamy, bo w Sanity redaktorzy wgrywają je z poziomu panelu.

Galeria to **albumy** (jeden dokument na wydarzenie), a nie jedno zdjęcie na dokument, żeby nie zbliżać się do limitu 10 000 dokumentów.

## 3. Hosting: rekomendacja

**Cloudflare Pages** na koncie Towarzystwa. Powody: transfer plików statycznych nielimitowany, brak ograniczenia „tylko użytek niekomercyjny” (Vercel Hobby ma takie w zasadach uczciwego użytku). Kod jest niezależny od hostingu, więc przeniesienie jest tanie. Limitów builda w darmowym Pages nie zweryfikowałem: sprawdzić przed wdrożeniem.

Obecnie strona działa na Vercelu (projekt `quick-iron-ewk5gkn`) i to jest środowisko testowe.

## 4. Plan przeniesienia na konto Towarzystwa

1. Towarzystwo zakłada konto Cloudflare oraz **organizację w Sanity** (rozliczenia należą do organizacji, nie do osoby).
2. **Sanity:** Manage → projekt → Settings → „Transfer ownership” → organizacja Towarzystwa. Potrzebna rola administratora w obu miejscach. Po transferze: zaktualizować CORS (domena produkcyjna, localhost, domena Studio), webhook, usunąć tymczasowy token migracji (`migration-temp`).
3. **GitHub:** przenieść repozytorium z `CAH-company/TKH` do organizacji Towarzystwa.
4. **Cloudflare Pages:** podłączyć repozytorium. Katalog: `web`. Build: `npx next build`. Wynik: `web/out`. Zmienne środowiskowe:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`
   - `NEXT_PUBLIC_SITE_URL` (adres produkcyjny; **bez tej zmiennej `robots.txt` blokuje indeksowanie**)
5. Mapa: przenieść `krakow.pmtiles` do R2 (publiczny bucket z nagłówkami CORS i `Range`) i zmienić adres w `web/src/lib/map-style.ts`, albo zmniejszyć plik poniżej 25 MiB.
6. Nowy **Deploy Hook** w Cloudflare i nowy **webhook Sanity** (filtr typów poniżej).
7. Przełączenie domeny `tmhzk.krakow.pl`. Potrzebne: kto dziś zarządza rejestracją i DNS. Przekierowania starych adresów są już w `web/public/_redirects` (Cloudflare) i `web/vercel.json`.
8. Po przełączeniu: Google Search Console (zgłosić domenę i `sitemap.xml`).

### Filtr webhooka Sanity

Dokumenty, które mają przebudowywać stronę: `post`, `page`, `publication`, `sponsor`, `siteSettings`, `place`, `placeCategory`, `contest`, **`galleryAlbum`, `homePage`, `navigation`** (usunąć `galleryImage`, typ już nie istnieje).

## 5. Co redaktorzy mogą edytować po wdrożeniu

W panelu (menu zgrupowane jak strona):

- **Strona główna:** opis pod nazwą, tekst i przycisk sekcji odczytów, tekst „Odwiedź nas”.
- **Menu główne:** pozycje, rozwijane listy, kolejność (z walidacją celu linku; bez wpisów strona użyje wbudowanego menu).
- **Aktualności**, **Konkursy**, **Partnerzy**, **Publikacje**, **Mapa** (znaczniki i etykiety).
- **O Towarzystwie** (Historia, Statut, Wydział, Walne Zgromadzenie, Członkowie honorowi, Nagrody, Komitety, Siedziba, Członkostwo), **Odczyty** (podmiana grafiki harmonogramu), pozostałe strony.
- **Galeria:** albumy, zdjęcia wgrywane masowo.
- **Ustawienia:** adres, kontakt, dyżury, NIP, konto, media społecznościowe, stopka, domyślne SEO.

Nadal w kodzie (zmienia deweloper): układ i kolejność sekcji strony głównej, etykiety interfejsu (`web/src/lib/dict.ts`), wygląd.

## 6. SEO (zrobione)

Tytuły i opisy z CMS (pole SEO każdej strony), adresy kanoniczne, Open Graph i Twitter Card (zdjęcie wpisu albo `web/public/og-default.png`), dane strukturalne JSON-LD (Organization z logo, NewsArticle, Book, ImageGallery, BreadcrumbList), `sitemap.xml` z datami modyfikacji i albumami, `robots.txt`, przekierowania 301 ze starej Joomli.

## 7. Zanim przełączymy domenę (lista kontrolna)

**Techniczne (wymagane):**
- [ ] `sanity deploy` w `studio/` (bez tego redaktorzy nie mają nowego panelu).
- [ ] Filtr webhooka Sanity zaktualizowany (pkt 4).
- [ ] Mapa: R2 albo mniejszy plik (tylko Cloudflare).
- [ ] `NEXT_PUBLIC_SITE_URL` ustawione na hostingu produkcyjnym.
- [ ] Usunięty tymczasowy token Sanity (`migration-temp`, sanity.io/manage → API → Tokens) i wpis `SANITY_WRITE_TOKEN` z `.env.local`.
- [ ] Przeniesienie projektu Sanity i repozytorium na konto Towarzystwa.

**Treść (do ustalenia z Towarzystwem):**
- [ ] **Aktualności:** stare przekierowania 301 (`/index.php/pl/13-aktualnosci/...`) prowadzą do adresów `/aktualnosci/...`, których jeszcze nie ma, bo aktualności ze starej strony celowo pominięto (punkt 14 z uwag). Do czasu migracji linki ze starej strony dadzą 404.
- [ ] Dane partnerów (nazwy odczytane z nazw plików logo) do potwierdzenia.
- [ ] Nowe wersje PDF-ów (stare są nieaktualne).
- [ ] Adres w ustawieniach: „ul. **Św.** Jana 12” powinno być „ul. **św.** Jana 12”.
- [ ] Konta redaktorów w Sanity: osobne dla każdej osoby, logowanie z 2FA, role Administrator (1–2 osoby) / Editor.
- [ ] Krótka instrukcja dla redaktorów.

**Dodatkowe (zalecane):**
- [ ] Analityka bez cookies (Cloudflare Web Analytics).
- [ ] Krótka polityka prywatności (strona nie używa cookies, ale ma osadzoną mapę OpenStreetMap).
- [ ] Okresowy eksport datasetu Sanity (kopia zapasowa).
- [ ] Test Lighthouse i dostępności na wdrożonej wersji.

## 8. Komendy

```
pnpm --filter web dev        # strona: localhost:3000 (dane z Sanity, gdy ustawione NEXT_PUBLIC_SANITY_PROJECT_ID)
pnpm --filter web build      # statyczny eksport do web/out
pnpm --filter studio dev     # panel: localhost:3333
pnpm --filter studio deploy  # wdrożenie panelu na *.sanity.studio
```

Skrypt `scripts/migrate/seed-editor-docs.ts` tworzy dokumenty „Menu główne” i „Strona główna” z bieżącą treścią (`createIfNotExists`, nie nadpisuje zmian redaktorów).
