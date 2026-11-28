import 'server-only'
import { client } from './client'
import { useSampleData } from './env'
import * as q from './queries'
import * as sample from './sample'
import type {
  Contest,
  ContestListItem,
  GalleryItem,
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
  return (await client.fetch<T>(query, params)) ?? fallback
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
export const getPageSlugs = () => fetchOr<{ slug: string }[]>(q.pagesQuery, {}, sample.samplePages)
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
export const getGallery = () => fetchOr<GalleryItem[]>(q.galleryQuery, {}, [])
