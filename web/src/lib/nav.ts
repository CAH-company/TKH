import { t } from './dict'

export type NavLink = { href: string; label: string }
export type NavGroup = { label: string; items: NavLink[] }
export type NavEntry = NavLink | NavGroup

import type { NavConfig } from './types'

/** Turns the menu stored in Sanity into NavEntry[]; returns the built-in NAV when it is empty or invalid. */
export function resolveNav(config: NavConfig | null): NavEntry[] {
  const out: NavEntry[] = []
  for (const e of config?.entries ?? []) {
    if (e.children?.length) {
      const items = e.children.filter((c) => c.href).map((c) => ({ href: c.href!, label: c.label }))
      if (items.length) out.push({ label: e.label, items })
    } else if (e.href) {
      out.push({ href: e.href, label: e.label })
    }
  }
  return out.length ? out : NAV
}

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
