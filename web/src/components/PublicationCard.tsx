import Link from 'next/link'
import type { PublicationListItem } from '@/lib/types'
import { t } from '@/lib/dict'
import { SanityImg } from './SanityImg'

export function PublicationCard({ pub }: { pub: PublicationListItem }) {
  return (
    <article className="group relative">
      <div className="grid aspect-[3/4] place-items-center overflow-hidden rounded-sm border border-line bg-paper-2">
        {pub.cover?.asset ? (
          <SanityImg
            image={pub.cover}
            width={480}
            height={640}
            sizes="(min-width: 768px) 25vw, 50vw"
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-hidden className="px-6 text-center font-serif text-2xl text-stone">
            {pub.series ?? pub.title}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-xl font-semibold leading-snug">
        <Link
          href={`/publikacje/${pub.slug}/`}
          className="text-ink no-underline after:absolute after:inset-0 group-hover:text-brick group-hover:underline"
        >
          {pub.title}
        </Link>
      </h3>
      <p className="mt-1 text-stone">
        {[pub.volume && `${t.volume} ${pub.volume}`, pub.year].filter(Boolean).join(' · ')}
      </p>
    </article>
  )
}
