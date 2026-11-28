import type { Metadata } from 'next'
import { getGallery } from '@/sanity/fetch'
import { PageHeader } from '@/components/PageHeader'
import { SanityImg } from '@/components/SanityImg'
import { buildMetadata } from '@/lib/seo'
import { t } from '@/lib/dict'

export const metadata: Metadata = buildMetadata({ title: t.galleryTitle, path: '/galeria/' })

export default async function GalleryPage() {
  const items = await getGallery()
  return (
    <>
      <PageHeader title={t.galleryTitle} />
      <div className="container-page py-14">
        {items.length === 0 ? (
          <p className="text-stone">{t.noGallery}</p>
        ) : (
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((g) => (
              <li key={g._id}>
                <figure>
                  <a
                    href={g.image.asset?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block overflow-hidden rounded-sm border border-line"
                  >
                    <SanityImg
                      image={g.image}
                      width={720}
                      height={540}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="aspect-[4/3] h-auto w-full object-cover"
                    />
                    <span className="sr-only">
                      {g.image.alt || g.caption} {t.opensInNewTab}
                    </span>
                  </a>
                  {g.caption && (
                    <figcaption className="mt-3 text-stone">{g.caption}</figcaption>
                  )}
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
