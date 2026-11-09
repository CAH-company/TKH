import { createImageUrlBuilder } from '@sanity/image-url'
import { dataset, projectId } from './env'
import type { SanityImage } from '@/lib/types'

const builder = createImageUrlBuilder({ projectId: projectId || 'placeholder', dataset })

export function urlFor(source: SanityImage) {
  return builder.image(source).auto('format').fit('max')
}
