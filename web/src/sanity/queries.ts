import { defineQuery } from 'next-sanity'

const image = `{ ..., asset->{ _id, url, metadata { dimensions, lqip } } }`
const body = `body[]{ ..., _type == "imageWithAlt" => ${image}, _type == "fileAttachment" => { ..., "url": asset->url } }`
const postFields = `_id, _updatedAt, title, "slug": slug.current, publishedAt, excerpt, isPinned, mainImage${image}, category->{ title, "slug": slug.current }`

export const settingsQuery = defineQuery(
  `*[_type == "siteSettings" && _id == "siteSettings"][0]{ ..., logo${image}, seo{ ..., ogImage${image} } }`,
)

const navHref = `select(defined(page) => "/" + page->slug.current + "/", defined(section) => section, url)`

export const navigationQuery = defineQuery(
  `*[_type == "navigation" && _id == "navigation"][0]{ entries[]{ label, "href": ${navHref}, children[]{ label, "href": ${navHref} } } }`,
)

export const homePageQuery = defineQuery(
  `*[_type == "homePage" && _id == "homePage"][0]{ ..., seo{ ..., ogImage${image} } }`,
)

export const menuPagesQuery = defineQuery(
  `*[_type == "page" && showInMenu == true && defined(slug.current)] | order(menuOrder asc, title asc){ title, "slug": slug.current }`,
)

export const postsQuery = defineQuery(
  `*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(isPinned desc, publishedAt desc){ ${postFields} }`,
)

export const postQuery = defineQuery(
  `*[_type == "post" && slug.current == $slug][0]{ ${postFields}, ${body}, seo }`,
)

// Active and valid on the build date. Sorted by tier rank, then order.
export const sponsorsQuery = defineQuery(`*[_type == "sponsor" && isActive != false
  && (!defined(validFrom) || validFrom <= $today)
  && (!defined(validTo) || validTo >= $today)]
  | order(select(tier == "wspierajacy" => 0, tier == "dar" => 1, tier == "partner" => 2, 3) asc, order asc, name asc){
  _id, name, url, tier, order, note, logo${image} }`)

export const publicationsQuery = defineQuery(
  `*[_type == "publication" && defined(slug.current)] | order(order asc, year desc, volume desc){ _id, title, "slug": slug.current, series, volume, year, order, externalUrl, isFeatured, cover${image} }`,
)

export const publicationQuery = defineQuery(`*[_type == "publication" && slug.current == $slug][0]{
  _id, title, "slug": slug.current, series, volume, year, cover${image},
  description[]{ ..., _type == "imageWithAlt" => ${image}, _type == "fileAttachment" => { ..., "url": asset->url } },
  "pdfUrl": pdf.asset->url, externalUrl, seo }`)

export const pagesQuery = defineQuery(
  `*[_type == "page" && defined(slug.current)]{ "slug": slug.current, _updatedAt }`,
)

export const pageQuery = defineQuery(
  `*[_type == "page" && slug.current == $slug][0]{ _id, title, "slug": slug.current, heroImage${image}, ${body}, seo }`,
)

const placeCategory = `category->{ title, "slug": slug.current, color }`
const placeFields = `_id, name, "slug": slug.current, address, teaser, isFeatured,
  "location": { "lat": location.lat, "lng": location.lng }, ${placeCategory}, mainImage${image}`
const placeFilter = `_type == "place" && isPublished != false && defined(slug.current)
  && defined(location.lat) && defined(location.lng) && defined(category)`

export const placesQuery = defineQuery(
  `*[${placeFilter}] | order(isFeatured desc, name asc){ ${placeFields} }`,
)

export const placeQuery = defineQuery(
  `*[${placeFilter} && slug.current == $slug][0]{ ${placeFields}, openingHours, website, phone,
    ${body}, "gallery": gallery[]${image} }`,
)

export const placeCategoriesQuery = defineQuery(
  `*[_type == "placeCategory" && defined(slug.current)] | order(order asc, title asc){
    _id, title, "slug": slug.current, color, icon }`,
)

const contestFields = `_id, title, "slug": slug.current, status, date, excerpt, image${image}`

export const contestsQuery = defineQuery(
  `*[_type == "contest" && defined(slug.current)] | order(date desc, title asc){ ${contestFields} }`,
)

export const contestQuery = defineQuery(
  `*[_type == "contest" && slug.current == $slug][0]{ ${contestFields}, ${body} }`,
)

export const albumsQuery = defineQuery(
  `*[_type == "galleryAlbum" && defined(slug.current) && count(images) > 0] | order(date desc, title asc){
    _id, title, "slug": slug.current, date, description, "count": count(images),
    cover${image}, "first": images[0]${image} }`,
)

export const albumQuery = defineQuery(
  `*[_type == "galleryAlbum" && slug.current == $slug][0]{
    _id, title, "slug": slug.current, date, description, "count": count(images),
    images[]${image} }`,
)
