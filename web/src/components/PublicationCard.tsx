import Link from 'next/link'
import type { PublicationListItem } from '@/lib/types'
import { t } from '@/lib/dict'
import { SanityImg } from './SanityImg'

/** A book standing on a shelf: cover on a base line, no frame around it. */
export function PublicationCard({ pub }: { pub: PublicationListItem }) {
  const linkCls =
    'text-ink no-underline after:absolute after:inset-0 group-hover:text-accent group-hover:underline'
  return (
    <article className="group relative flex min-w-0 flex-col">
      <div className="flex aspect-[3/4] items-end justify-center border-b-4 border-ink">
        {pub.cover?.asset ? (
          <SanityImg
            image={pub.cover}
            width={480}
            height={640}
            sizes="(min-width: 768px) 25vw, 50vw"
            className="h-full w-full object-contain object-bottom transition-transform duration-300 ease-out group-hover:-translate-y-2"
          />
        ) : (
          <span
            aria-hidden
            className="grid h-full w-full place-items-center hyphens-auto break-words bg-ink px-3 text-center font-serif text-lg font-bold text-white transition-transform sm:px-6 sm:text-2xl duration-300 ease-out group-hover:-translate-y-2"
          >
            {pub.series ?? pub.title}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-xl font-bold leading-snug">
        {pub.externalUrl ? (
          <a href={pub.externalUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
            {pub.title}
            <span className="sr-only"> {t.opensInNewTab}</span>
          </a>
        ) : (
          <Link href={`/wydawnictwo/${pub.slug}/`} className={linkCls}>
            {pub.title}
          </Link>
        )}
      </h3>
      <p className="mt-1 text-stone">
        {[pub.volume && `${t.volume} ${pub.volume}`, pub.year].filter(Boolean).join(', ')}
      </p>
    </article>
  )
}
