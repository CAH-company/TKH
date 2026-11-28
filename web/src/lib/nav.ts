import { t } from './dict'

export type NavLink = { href: string; label: string }
export type NavGroup = { label: string; items: NavLink[] }
export type NavEntry = NavLink | NavGroup

export const isGroup = (e: NavEntry): e is NavGroup => 'items' in e

/** Main menu. Slugs refer to pages migrated into Sanity (type "page"). */
export const NAV: NavEntry[] = [
  { href: '/aktualnosci/', label: t.news },
  {
    label: t.about,
    items: [
      { href: '/o-towarzystwie/', label: t.about },
      { href: '/historia/', label: 'Historia' },
      { href: '/statut/', label: 'Statut' },
      { href: '/wladze/', label: 'Wydział' },
      { href: '/walne-zgromadzenie/', label: 'Walne Zgromadzenie' },
      { href: '/czlonkowie-honorowi/', label: 'Członkowie honorowi' },
      { href: '/nagrody/', label: 'Nagrody' },
      { href: '/komitety/', label: 'Komitety i komisje' },
      { href: '/siedziba/', label: 'Siedziba' },
      { href: '/galeria/', label: t.galleryTitle },
      { href: '/czlonkostwo/', label: t.becomeMember },
    ],
  },
  { href: '/odczyty/', label: t.tuesdayReadings },
  {
    label: t.activities,
    items: [
      { href: '/sesje-naukowe/', label: 'Sesje naukowe' },
      { href: '/kursy-dla-mlodziezy/', label: 'Kursy dla młodzieży' },
      { href: '/konkursy/', label: t.contests },
    ],
  },
  {
    label: t.publications,
    items: [
      { href: '/wydawnictwo/', label: t.allPublications },
      { href: '/sprzedaz-wydawnictw/', label: t.shop },
    ],
  },
  { href: '/mapa/', label: t.mapPage },
  { href: '/partnerzy/', label: t.sponsors },
  { href: '/kontakt/', label: t.contact },
]

/** Extra links listed under the body of selected CMS pages. */
export const CHILD_PAGES: Record<string, NavLink[]> = {
  komitety: [
    { href: '/komitet-do-spraw-mlodziezy/', label: 'Komitet do spraw młodzieży' },
    {
      href: '/komitet-opieki-nad-kopcem-jozefa-pilsudskiego/',
      label: 'Komitet Opieki nad Kopcem Józefa Piłsudskiego',
    },
    {
      href: '/komitet-opieki-nad-zabytkami-kultury-zydowskiej/',
      label: 'Komitet Opieki nad Zabytkami Kultury Żydowskiej',
    },
  ],
  wydawnictwo: [],
}

/** Slugs served by dedicated routes (the matching CMS pages only supply intro text). */
export const RESERVED_SLUGS = new Set(['wydawnictwo', 'konkursy'])
