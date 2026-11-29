import type { MetadataRoute } from 'next'
import { getAlbums, getContests, getPageSlugs, getPlaces, getPosts, getPublications } from '@/sanity/fetch'
import { siteUrl } from '@/sanity/env'
import { pageCount } from '@/lib/news'

export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, pubs, pages, places, contests, albums] = await Promise.all([
    getPosts(),
    getPublications(),
    getPageSlugs(),
    getPlaces(),
    getContests(),
    getAlbums(),
  ])
  const u = (p: string) => `${siteUrl}${p}`
  return [
    { url: u('/'), changeFrequency: 'weekly', priority: 1 },
    ...['/aktualnosci/', '/wydawnictwo/', '/partnerzy/', '/konkursy/', '/galeria/', '/mapa/', '/kontakt/'].map((p) => ({ url: u(p) })),
    ...Array.from({ length: pageCount(posts.length) - 1 }, (_, i) => ({
      url: u(`/aktualnosci/strona/${i + 2}/`),
    })),
    ...posts.map((p) => ({ url: u(`/aktualnosci/${p.slug}/`), lastModified: p._updatedAt ?? p.publishedAt })),
    ...pubs.filter((p) => !p.externalUrl).map((p) => ({ url: u(`/wydawnictwo/${p.slug}/`) })),
    ...contests.map((c) => ({ url: u(`/konkursy/${c.slug}/`) })),
    ...albums.map((a) => ({ url: u(`/galeria/${a.slug}/`), lastModified: a.date })),
    ...places.map((p) => ({ url: u(`/miejsca/${p.slug}/`) })),
    ...pages.map((p) => ({ url: u(`/${p.slug}/`), lastModified: p._updatedAt })),
  ]
}
