import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LuArrowLeft } from 'react-icons/lu'
import { getAlbum, getAlbums } from '@/sanity/fetch'
import { AlbumViewer } from '@/components/AlbumViewer'
import { JsonLd } from '@/components/JsonLd'
import { PageHeader } from '@/components/PageHeader'
import { siteUrl } from '@/sanity/env'
import { formatDate, t } from '@/lib/dict'
import { photoCount } from '@/lib/format'
import { atLeastOne, PLACEHOLDER } from '@/lib/news'
import { breadcrumbLd, buildMetadata } from '@/lib/seo'

export const dynamicParams = false

export async function generateStaticParams() {
  return atLeastOne(
    (await getAlbums()).map((a) => ({ slug: a.slug })),
    { slug: PLACEHOLDER },
  )
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const album = await getAlbum((await params).slug)
  if (!album) return {}
  return buildMetadata({
    title: album.title,
    description: album.description || `Album ze zdjęciami: ${album.title}.`,
    image: album.images[0],
    path: `/galeria/${album.slug}/`,
  })
}

export default async function AlbumPage({ params }: Props) {
  const album = await getAlbum((await params).slug)
  if (!album) notFound()
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: t.home, path: '/' },
          { name: t.galleryTitle, path: '/galeria/' },
          { name: album.title, path: `/galeria/${album.slug}/` },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ImageGallery',
          name: album.title,
          url: `${siteUrl}/galeria/${album.slug}/`,
          datePublished: album.date,
        }}
      />
      <PageHeader
        title={album.title}
        lead={
          [album.date && formatDate(album.date), photoCount(album.count)]
            .filter(Boolean)
            .join(', ')
        }
      />
      <div className="container-page py-12">
        {album.description && <p className="mb-10 max-w-2xl text-xl text-stone">{album.description}</p>}
        <AlbumViewer photos={album.images} albumTitle={album.title} />
        <p className="mt-12">
          <Link href="/galeria/" className="link-back">
            <LuArrowLeft aria-hidden className="h-5 w-5" />
            {t.galleryTitle}
          </Link>
        </p>
      </div>
    </>
  )
}
