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
  '/index.php/pl/wydawnictwo/biblioteka-krakowska': '/publikacje/',
  '/index.php/pl/wydawnictwo/fontes-cracovienses': '/publikacje/',
  '/index.php/pl/wydawnictwo/krakow-dawniej-i-dzis': '/publikacje/',
  '/index.php/pl/wydawnictwo/krakow-w-dziejach-narodu': '/publikacje/',
  // TODO: galeria, wideo, sklep-internetowy, wyglos-odczyttmhzk – decide target
}
