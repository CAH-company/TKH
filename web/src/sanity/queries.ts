import { defineQuery } from 'next-sanity'

const image = `{ ..., asset->{ _id, url, metadata { dimensions, lqip } } }`
const body = `body[]{ ..., _type == "imageWithAlt" => ${image}, _type == "fileAttachment" => { ..., "url": asset->url } }`
const postFields = `_id, title, "slug": slug.current, publishedAt, excerpt, isPinned, mainImage${image}, category->{ title, "slug": slug.current }`

export const settingsQuery = defineQuery(
  `*[_type == "siteSettings" && _id == "siteSettings"][0]{ ..., logo${image}, seo{ ..., ogImage${image} } }`,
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
  | order(select(tier == "mecenas" => 0, tier == "partner" => 1, tier == "sponsor" => 2, 3) asc, order asc, name asc){
  _id, name, url, tier, order, logo${image} }`)

export const publicationsQuery = defineQuery(
  `*[_type == "publication" && defined(slug.current)] | order(year desc, volume desc){ _id, title, "slug": slug.current, series, volume, year, isFeatured, cover${image} }`,
)

export const publicationQuery = defineQuery(`*[_type == "publication" && slug.current == $slug][0]{
  _id, title, "slug": slug.current, series, volume, year, cover${image},
  description[]{ ..., _type == "imageWithAlt" => ${image}, _type == "fileAttachment" => { ..., "url": asset->url } },
  "pdfUrl": pdf.asset->url, externalUrl, seo }`)

export const pagesQuery = defineQuery(
  `*[_type == "page" && defined(slug.current)]{ "slug": slug.current }`,
)

export const pageQuery = defineQuery(
  `*[_type == "page" && slug.current == $slug][0]{ _id, title, "slug": slug.current, ${body}, seo }`,
)
