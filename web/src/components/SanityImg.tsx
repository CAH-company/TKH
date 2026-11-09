import Image from 'next/image'
import { urlFor } from '@/sanity/image'
import type { SanityImage } from '@/lib/types'

type Props = {
  image?: SanityImage
  width: number
  height?: number
  sizes?: string
  className?: string
  priority?: boolean
}

/** Renders a Sanity image through the Sanity Image CDN (no Node image server needed). */
export function SanityImg({ image, width, height, sizes, className, priority }: Props) {
  if (!image?.asset) return null
  const dims = image.asset.metadata?.dimensions
  const h =
    height ?? (dims ? Math.round((width * dims.height) / dims.width) : Math.round(width * 0.66))
  let builder = urlFor(image).width(width)
  if (height) builder = builder.height(height).fit('crop')
  return (
    <Image
      src={builder.url()}
      alt={image.alt ?? ''}
      width={width}
      height={h}
      sizes={sizes}
      className={className}
      priority={priority}
      placeholder={image.asset.metadata?.lqip ? 'blur' : 'empty'}
      blurDataURL={image.asset.metadata?.lqip}
    />
  )
}
