import type { Metadata } from 'next'
import Link from 'next/link'
import { getContests } from '@/sanity/fetch'
import { PageHeader } from '@/components/PageHeader'
import { SanityImg } from '@/components/SanityImg'
import { buildMetadata } from '@/lib/seo'
import { t } from '@/lib/dict'
import type { ContestListItem } from '@/lib/types'

export const metadata: Metadata = buildMetadata({ title: t.contests, path: '/konkursy/' })

function ContestCard({ c }: { c: ContestListItem }) {
  return (
    <li className="group relative flex gap-5 border-b border-line pb-6">
      {c.image?.asset && (
        <SanityImg
          image={c.image}
          width={240}
          height={240}
          className="hidden h-28 w-28 shrink-0 rounded-sm object-cover sm:block"
        />
      )}
      <div>
        <h3 className="text-xl font-semibold leading-snug">
          <Link
            href={`/konkursy/${c.slug}/`}
            className="text-ink no-underline after:absolute after:inset-0 group-hover:text-brick group-hover:underline"
          >
            {c.title}
          </Link>
        </h3>
        {c.excerpt && <p className="mt-2 text-stone">{c.excerpt}</p>}
      </div>
    </li>
  )
}

export default async function ContestsPage() {
  const contests = await getContests()
  const current = contests.filter((c) => c.status === 'current')
  const archive = contests.filter((c) => c.status === 'archive')
  return (
    <>
      <PageHeader title={t.contests} />
      <div className="container-page space-y-14 py-14">
        <section aria-labelledby="current-h">
          <h2 id="current-h" className="text-3xl font-semibold">
            {t.currentContests}
          </h2>
          {current.length ? (
            <ul className="mt-8 space-y-6">
              {current.map((c) => (
                <ContestCard key={c._id} c={c} />
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-stone">{t.noCurrentContests}</p>
          )}
        </section>
        {archive.length > 0 && (
          <section aria-labelledby="archive-h">
            <h2 id="archive-h" className="text-3xl font-semibold">
              {t.archiveContests}
            </h2>
            <ul className="mt-8 space-y-6">
              {archive.map((c) => (
                <ContestCard key={c._id} c={c} />
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  )
}
