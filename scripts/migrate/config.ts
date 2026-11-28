// The old site only negotiates outdated TLS, so we read it over plain HTTP.
export const OLD_ORIGIN = 'http://tmhzk.krakow.pl'
export const LIST_PATH = '/index.php/pl/'
export const CACHE_DIR = new URL('./.cache/', import.meta.url)
export const UA = 'TMHiZK-migration/1.0'

/** Static pages (old path → new slug). TODO: review the list with the Towarzystwo. */
export const STATIC_PAGES: Record<string, string> = {
  '/index.php/pl/o-nas': 'o-towarzystwie',
  '/index.php/pl/o-nas/historia': 'historia',
  '/index.php/pl/o-nas/statut': 'statut',
  '/index.php/pl/o-nas/wydzial': 'wladze',
  '/index.php/pl/o-nas/walne-zgromadzenie': 'walne-zgromadzenie',
  '/index.php/pl/o-nas/czlonkowie-honorowi': 'czlonkowie-honorowi',
  '/index.php/pl/o-nas/nagrody': 'nagrody',
  '/index.php/pl/o-nas/siedziba': 'siedziba',
  '/index.php/pl/o-nas/logo-tmhizk': 'logo',
  '/index.php/pl/zostan-czlonkiem': 'czlonkostwo',
  '/index.php/pl/komitety': 'komitety',
  '/index.php/pl/komitety/do-spraw-mlodziezy': 'komitet-do-spraw-mlodziezy',
  '/index.php/pl/komitety/opieki-nad-kopcem-jozefa-pilsudskiego':
    'komitet-opieki-nad-kopcem-jozefa-pilsudskiego',
  '/index.php/pl/komitety/opieki-nad-zabytkami-kultury-zydowskiej':
    'komitet-opieki-nad-zabytkami-kultury-zydowskiej',
  '/index.php/pl/odczyty': 'odczyty',
  '/index.php/pl/sesje-naukowe': 'sesje-naukowe',
  '/index.php/pl/konkursy': 'konkursy',
  '/index.php/pl/kursy-dla-mlodziezy': 'kursy-dla-mlodziezy',
  '/index.php/pl/wystawa': 'wystawa',
  '/index.php/pl/wydawnictwo': 'wydawnictwo',
  '/index.php/pl/sklep-internetowy': 'sprzedaz-wydawnictw',
  '/index.php/pl/wydawnictwo/rocznik-krakowski/rk-redakcja': 'rocznik-krakowski-redakcja',
  '/index.php/pl/wydawnictwo/rocznik-krakowski/recenzenci': 'rocznik-krakowski-recenzenci',
  '/index.php/pl/wydawnictwo/rocznik-krakowski/procedura-recenzowania':
    'rocznik-krakowski-procedura-recenzowania',
  '/index.php/pl/wydawnictwo/rocznik-krakowski/zasady-przygotowania-tekstu':
    'rocznik-krakowski-zasady-przygotowania-tekstu',
}

/** Fixed redirects for menu entries that map to new top-level routes. */
export const FIXED_REDIRECTS: Record<string, string> = {
  '/index.php/pl/': '/',
  '/index.php/pl/kontakt': '/kontakt/',
  '/index.php/pl/wydawnictwo/biblioteka-krakowska': '/wydawnictwo/biblioteka-krakowska/',
  '/index.php/pl/wydawnictwo/fontes-cracovienses': '/wydawnictwo/fontes-cracovienses/',
  '/index.php/pl/wydawnictwo/krakow-dawniej-i-dzis': '/wydawnictwo/krakow-dawniej-i-dzis/',
  '/index.php/pl/wydawnictwo/krakow-w-dziejach-narodu': '/wydawnictwo/krakow-w-dziejach-narodu/',
  '/index.php/pl/wydawnictwo/rocznik-krakowski': 'https://journals.akademicka.pl/rocznikkrakowski/issue/view/331',
  '/index.php/pl/sklep-internetowy': '/sprzedaz-wydawnictw/',
  '/index.php/pl/galeria': '/galeria/',
  // TODO: wideo, wyglos-odczyttmhzk – decide target
}

/** Publication series pages (old path → card in "Wydawnictwo"). */
export const SERIES_PAGES = [
  { path: '/index.php/pl/wydawnictwo/biblioteka-krakowska', slug: 'biblioteka-krakowska', series: 'Biblioteka Krakowska', order: 20 },
  { path: '/index.php/pl/wydawnictwo/fontes-cracovienses', slug: 'fontes-cracovienses', series: 'Fontes Cracovienses', order: 30 },
  { path: '/index.php/pl/wydawnictwo/krakow-dawniej-i-dzis', slug: 'krakow-dawniej-i-dzis', series: 'Kraków dawniej i dziś', order: 40 },
  { path: '/index.php/pl/wydawnictwo/krakow-w-dziejach-narodu', slug: 'krakow-w-dziejach-narodu', series: 'Kraków w dziejach narodu', order: 50 },
]

/** Archived contests (old article path → contest document). */
export const CONTESTS = [
  { path: '/index.php/pl/13-aktualnosci/121-konkurs-plastyczny-tradycje-krakowskie', slug: 'tradycje-krakowskie' },
  { path: '/index.php/pl/13-aktualnosci/122-konkurs-plastyczny-jaki-widok-z-krakowa-chcialbym-zobaczyc-przez-wlasne-okno', slug: 'jaki-widok-z-krakowa-chcialbym-zobaczyc-przez-wlasne-okno' },
  { path: '/index.php/pl/13-aktualnosci/109-konkurs-plastyczny', slug: 'krakow-moje-miasto' },
]
