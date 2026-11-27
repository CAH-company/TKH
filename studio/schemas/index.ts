import { blockContent } from './objects/blockContent'
import { imageWithAlt } from './objects/imageWithAlt'
import { seo } from './objects/seo'
import { category } from './documents/category'
import { event } from './documents/event'
import { page } from './documents/page'
import { place } from './documents/place'
import { placeCategory } from './documents/placeCategory'
import { post } from './documents/post'
import { publication } from './documents/publication'
import { siteSettings } from './documents/siteSettings'
import { sponsor } from './documents/sponsor'

export const schemaTypes = [
  imageWithAlt,
  seo,
  blockContent,
  post,
  category,
  sponsor,
  page,
  publication,
  event,
  place,
  placeCategory,
  siteSettings,
]

export const singletonTypes = new Set(['siteSettings'])
