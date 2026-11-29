import { blockContent } from './objects/blockContent'
import { imageWithAlt } from './objects/imageWithAlt'
import { seo } from './objects/seo'
import { simpleTable } from './objects/simpleTable'
import { category } from './documents/category'
import { contest } from './documents/contest'
import { galleryAlbum } from './documents/galleryAlbum'
import { homePage } from './documents/homePage'
import { navigation } from './documents/navigation'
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
  simpleTable,
  blockContent,
  post,
  category,
  sponsor,
  page,
  publication,
  place,
  placeCategory,
  contest,
  galleryAlbum,
  homePage,
  navigation,
  siteSettings,
]

export const singletonTypes = new Set(['siteSettings', 'homePage', 'navigation'])
