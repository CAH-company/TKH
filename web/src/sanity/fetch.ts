import 'server-only'
import { client } from './client'
import { useSampleData } from './env'
import * as q from './queries'
import * as sample from './sample'
import type {
  Contest,
  ContestListItem,
  GalleryAlbum,
  GalleryAlbumListItem,
  HomeContent,
  NavConfig,
  MenuPage,
  Place,
  PlaceCategory,
  PlaceListItem,
  Page,
  Post,
  PostListItem,
  Publication,
  PublicationListItem,
  SiteSettings,
  Sponsor,
} from '@/lib/types'

/** All data is fetched at build time (static export). */
async function fetchOr<T>(query: string, params: Record<string, unknown>, fallback: T): Promise<T> {
  if (useSampleData) return fallback
  // CI networks occasionally drop a TLS handshake (ECONNRESET); retry instead of failing the whole build.
  const attempts = 5
  for (let i = 1; ; i++) {
    try {
      return (await client.fetch<T>(query, params)) ?? fallback
    } catch (error) {
      if (i >= attempts) throw error
      await new Promise((resolve) => setTimeout(resolve, 500 * i))
    }
  }
}

const today = () => new Date().toISOString().slice(0, 10)

export const getSettings = () => fetchOr<SiteSettings>(q.settingsQuery, {}, sample.sampleSettings)
export const getMenuPages = () => fetchOr<MenuPage[]>(q.menuPagesQuery, {}, sample.sampleMenuPages)
export const getPosts = () => fetchOr<PostListItem[]>(q.postsQuery, {}, sample.samplePosts)
export const getPost = (slug: string) =>
  fetchOr<Post | null>(
    q.postQuery,
    { slug },
    sample.samplePosts.find((p) => p.slug === slug) ?? null,
  )
export const getSponsors = () =>
  fetchOr<Sponsor[]>(q.sponsorsQuery, { today: today() }, sample.sampleSponsors)
export const getPublications = () =>
  fetchOr<(PublicationListItem & { isFeatured?: boolean })[]>(
    q.publicationsQuery,
    {},
    sample.samplePublications,
  )
export const getPublication = (slug: string) =>
  fetchOr<Publication | null>(
    q.publicationQuery,
    { slug },
    sample.samplePublications.find((p) => p.slug === slug) ?? null,
  )
export const getPageSlugs = () => fetchOr<{ slug: string; _updatedAt?: string }[]>(q.pagesQuery, {}, sample.samplePages)
export const getPage = (slug: string) =>
  fetchOr<Page | null>(
    q.pageQuery,
    { slug },
    sample.samplePages.find((p) => p.slug === slug) ?? null,
  )

export const getPlaces = () => fetchOr<PlaceListItem[]>(q.placesQuery, {}, sample.samplePlaces)
export const getPlace = (slug: string) =>
  fetchOr<Place | null>(
    q.placeQuery,
    { slug },
    sample.samplePlaces.find((p) => p.slug === slug) ?? null,
  )
export const getPlaceCategories = () =>
  fetchOr<PlaceCategory[]>(q.placeCategoriesQuery, {}, sample.samplePlaceCategories)

export const getContests = () => fetchOr<ContestListItem[]>(q.contestsQuery, {}, [])
export const getContest = (slug: string) => fetchOr<Contest | null>(q.contestQuery, { slug }, null)
export const getAlbums = () => fetchOr<GalleryAlbumListItem[]>(q.albumsQuery, {}, [])
export const getAlbum = (slug: string) => fetchOr<GalleryAlbum | null>(q.albumQuery, { slug }, null)
export const getHome = () => fetchOr<HomeContent | null>(q.homePageQuery, {}, null)
export const getNavConfig = () => fetchOr<NavConfig | null>(q.navigationQuery, {}, null)
