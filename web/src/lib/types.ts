import type { PortableTextBlock } from '@portabletext/react'

export type SanityImage = {
  _type?: 'image' | 'imageWithAlt'
  asset?: {
    _ref?: string
    _id?: string
    url?: string
    metadata?: { dimensions?: { width: number; height: number }; lqip?: string }
  }
  alt?: string
  caption?: string
  hotspot?: { x: number; y: number }
  crop?: { top: number; bottom: number; left: number; right: number }
}

export type Seo = { metaTitle?: string; metaDescription?: string; ogImage?: SanityImage }

export type Body = PortableTextBlock[]

export type PostListItem = {
  _id: string
  _updatedAt?: string
  title: string
  slug: string
  publishedAt: string
  excerpt?: string
  isPinned?: boolean
  mainImage?: SanityImage
  category?: { title: string; slug: string }
}

export type Post = PostListItem & { body?: Body; seo?: Seo }

export type SponsorTier = 'wspierajacy' | 'dar' | 'partner'

export type Sponsor = {
  _id: string
  name: string
  url?: string
  tier: SponsorTier
  order?: number
  note?: string
  logo?: SanityImage
}

export type PublicationListItem = {
  _id: string
  title: string
  slug: string
  series?: string
  volume?: string
  year?: number
  order?: number
  externalUrl?: string
  cover?: SanityImage
}

export type Publication = PublicationListItem & {
  description?: Body
  pdfUrl?: string
  externalUrl?: string
  seo?: Seo
}

export type Page = {
  _id: string
  title: string
  slug: string
  heroImage?: SanityImage
  body?: Body
  seo?: Seo
}

export type MenuPage = { title: string; slug: string }

export type SiteSettings = {
  name: string
  shortName?: string
  logo?: SanityImage
  address?: string
  email?: string
  phone?: string
  officeHours?: string
  nip?: string
  bankAccount?: string
  heritageHub?: { title?: string; text?: string; url?: string; logo?: SanityImage }
  mapUrl?: string
  social?: { label: string; url: string }[]
  footerText?: string
  seo?: Seo
}

export type PlaceCategory = {
  _id: string
  title: string
  slug: string
  color?: string
  icon?: string
}

export type PlaceListItem = {
  _id: string
  name: string
  slug: string
  address?: string
  teaser?: string
  location: { lat: number; lng: number }
  category: { title: string; slug: string; color?: string }
  mainImage?: SanityImage
  isFeatured?: boolean
}

export type Place = PlaceListItem & {
  body?: Body
  gallery?: SanityImage[]
  openingHours?: string
  website?: string
  phone?: string
}

export type ContestListItem = {
  _id: string
  title: string
  slug: string
  status: 'current' | 'archive'
  date?: string
  excerpt?: string
  image?: SanityImage
}

export type Contest = ContestListItem & { body?: Body }


export type HomeContent = {
  heroLead?: string
  readingsTitle?: string
  readingsText?: string
  readingsButton?: string
  visitUsLead?: string
  seo?: Seo
}

export type GalleryPhoto = SanityImage & { _key: string }

export type GalleryAlbumListItem = {
  _id: string
  title: string
  slug: string
  date?: string
  description?: string
  count: number
  cover?: SanityImage
  first?: SanityImage
}

export type GalleryAlbum = Omit<GalleryAlbumListItem, 'cover' | 'first'> & {
  images: GalleryPhoto[]
}

/** Menu as stored in Sanity, links already resolved to paths by the query. */
export type NavConfig = {
  entries?: { label: string; href?: string; children?: { label: string; href?: string }[] }[]
}
