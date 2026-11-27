import { urlFor } from '@/sanity/image'
import type { PlaceListItem } from './types'

export const DEFAULT_PIN_COLOR = '#9a3b26'

/** Plain, serializable shape passed from server pages to the client map. */
export type MapPlace = {
  id: string
  slug: string
  name: string
  teaser?: string
  address?: string
  lat: number
  lng: number
  categorySlug: string
  categoryTitle: string
  color: string
  imageUrl?: string
  imageAlt?: string
}

export const isHexColor = (v?: string): v is string => !!v && /^#[0-9a-f]{6}$/i.test(v)

export const pinColor = (v?: string) => (isHexColor(v) ? v : DEFAULT_PIN_COLOR)

export function toMapPlace(p: PlaceListItem): MapPlace {
  return {
    id: p._id,
    slug: p.slug,
    name: p.name,
    teaser: p.teaser,
    address: p.address,
    lat: p.location.lat,
    lng: p.location.lng,
    categorySlug: p.category.slug,
    categoryTitle: p.category.title,
    color: pinColor(p.category.color),
    imageUrl: p.mainImage?.asset
      ? urlFor(p.mainImage).width(480).height(300).fit('crop').url()
      : undefined,
    imageAlt: p.mainImage?.alt,
  }
}

/** schema.org type for the JSON-LD of a place, guessed from the category slug. */
export function schemaType(categorySlug: string): string {
  const s = categorySlug.toLowerCase()
  if (/kawiarn|cafe|coffee/.test(s)) return 'CafeOrCoffeeShop'
  if (/muze/.test(s)) return 'Museum'
  if (/restaur/.test(s)) return 'Restaurant'
  return 'TouristAttraction'
}
