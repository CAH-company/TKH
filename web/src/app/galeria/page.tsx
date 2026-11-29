import type { Metadata } from 'next'
import Link from 'next/link'
import { getAlbums } from '@/sanity/fetch'
import { PageHeader } from '@/components/PageHeader'
import { SanityImg } from '@/components/SanityImg'
import { buildMetadata } from '@/lib/seo'
import { photoCount } from '@/lib/format'
import { formatDate, t } from '@/lib/dict'

export const metadata: Metadata = buildMetadata({
  title: t.galleryTitle,
  description: 'Zdjęcia z wydarzeń Towarzystwa Miłośników Historii i Zabytków Krakowa.',
  path: '/galeria/',
})

export default async function GalleryPage() {
  const albums = await getAlbums()
  return (
    <>
      <PageHeader title={t.galleryTitle} />
      <div className="container-page py-14">
        {albums.length === 0 ? (
          <p className="text-stone">{t.noGallery}</p>
        ) : (
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((a) => {
              const cover = a.cover?.asset ? a.cover : a.first
              return (
                <li key={a._id}>
                  <article className="group relative">
                    <div className="aspect-[4/3] overflow-hidden rounded-sm bg-paper-2">
                      {cover?.asset && (
                        <SanityImg
                          image={{ ...cover, alt: '' }}
                          width={720}
                          height={540}
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        />
                      )}
                    </div>
                    <h2 className="mt-4 text-2xl font-bold leading-snug">
                      <Link
                        href={`/galeria/${a.slug}/`}
                        className="text-ink no-underline after:absolute after:inset-0 group-hover:text-accent group-hover:underline"
                      >
                        {a.title}
                      </Link>
                    </h2>
                    <p className="mt-1 text-stone">
                      {[a.date && formatDate(a.date), photoCount(a.count)].filter(Boolean).join(', ')}
                    </p>
                  </article>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </>
  )
}
