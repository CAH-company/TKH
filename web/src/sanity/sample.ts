/**
 * Sample data used ONLY when NEXT_PUBLIC_SANITY_PROJECT_ID is not set
 * (local dev / design preview). Deliberately generic placeholders – no invented facts.
 */
import type { MenuPage, Page, Post, Publication, SiteSettings, Sponsor } from '@/lib/types'

const para = (text: string, style = 'normal') => ({
  _type: 'block',
  _key: Math.random().toString(36).slice(2),
  style,
  markDefs: [],
  children: [{ _type: 'span', _key: 's', text, marks: [] }],
})

const lorem =
  'TODO: treść przykładowa. Ten akapit zostanie zastąpiony treścią przeniesioną ze starej strony lub wpisaną przez redakcję w panelu.'

export const sampleSettings: SiteSettings = {
  name: 'Towarzystwo Miłośników Historii i Zabytków Krakowa',
  shortName: 'TMHiZK',
  address: 'ul. św. Jana 12\n31-018 Kraków',
  email: 'TODO@example.org',
  phone: 'TODO',
  officeHours: 'TODO: godziny dyżurów',
  footerText: 'TODO: krótki tekst do stopki.',
}

export const sampleMenuPages: MenuPage[] = [
  { title: 'O Towarzystwie', slug: 'o-towarzystwie' },
  { title: 'Członkostwo', slug: 'czlonkostwo' },
]

export const samplePosts: Post[] = Array.from({ length: 14 }, (_, i) => ({
  _id: `sample-post-${i + 1}`,
  title: i === 0 ? 'Przykładowa przypięta aktualność' : `Przykładowa aktualność nr ${i + 1}`,
  slug: `przykladowa-aktualnosc-${i + 1}`,
  publishedAt: new Date(Date.UTC(2026, 9, 30 - i * 3)).toISOString(),
  excerpt: 'TODO: zajawka aktualności – jedno lub dwa zdania zachęcające do przeczytania całości.',
  isPinned: i === 0,
  category:
    i % 3 === 0
      ? { title: 'Wykłady', slug: 'wyklady' }
      : { title: 'Komunikaty', slug: 'komunikaty' },
  body: [para(lorem), para('Śródtytuł', 'h2'), para(lorem)] as Post['body'],
}))

export const sampleSponsors: Sponsor[] = [
  { _id: 's1', name: 'Mecenas (przykład)', tier: 'mecenas', order: 1 },
  { _id: 's2', name: 'Partner A (przykład)', tier: 'partner', order: 1 },
  { _id: 's3', name: 'Partner B (przykład)', tier: 'partner', order: 2 },
  { _id: 's4', name: 'Sponsor (przykład)', tier: 'sponsor', order: 1 },
  { _id: 's5', name: 'Patronat (przykład)', tier: 'patronat', order: 1 },
]

export const samplePublications: (Publication & { isFeatured?: boolean })[] = [
  {
    _id: 'p1',
    title: 'Rocznik Krakowski',
    slug: 'rocznik-krakowski-tom-przykladowy-1',
    series: 'Rocznik Krakowski',
    volume: 'TODO',
    year: 2025,
    isFeatured: true,
    description: [para(lorem)] as Publication['description'],
    externalUrl: 'https://journals.akademicka.pl/',
  },
  {
    _id: 'p2',
    title: 'Rocznik Krakowski',
    slug: 'rocznik-krakowski-tom-przykladowy-2',
    series: 'Rocznik Krakowski',
    volume: 'TODO',
    year: 2024,
    isFeatured: true,
    description: [para(lorem)] as Publication['description'],
  },
  {
    _id: 'p3',
    title: 'Przykładowa publikacja',
    slug: 'przykladowa-publikacja',
    series: 'Inne',
    year: 2023,
    isFeatured: true,
    description: [para(lorem)] as Publication['description'],
  },
]

export const samplePages: Page[] = sampleMenuPages.map((p, i) => ({
  _id: `page-${i}`,
  ...p,
  body: [para(lorem), para(lorem)] as Page['body'],
}))
