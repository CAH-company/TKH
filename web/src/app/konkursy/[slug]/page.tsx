import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getContest, getContests } from '@/sanity/fetch'
import { PageHeader } from '@/components/PageHeader'
import { RichText } from '@/components/RichText'
import { SanityImg } from '@/components/SanityImg'
import { atLeastOne, PLACEHOLDER } from '@/lib/news'
import { buildMetadata } from '@/lib/seo'
import { t } from '@/lib/dict'

export const dynamicParams = false

export async function generateStaticParams() {
  return atLeastOne(
    (await getContests()).map((c) => ({ slug: c.slug })),
    { slug: PLACEHOLDER },
  )
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getContest((await params).slug)
  if (!c) return {}
  return buildMetadata({ title: c.title, path: `/konkursy/${c.slug}/` })
}

export default async function ContestPage({ params }: Props) {
  const c = await getContest((await params).slug)
  if (!c) notFound()
  return (
    <>
      <PageHeader eyebrow={t.contests} title={c.title} />
      <div className="container-page py-14">
        {c.image?.asset && (
          <SanityImg
            image={c.image}
            width={1200}
            sizes="(min-width: 768px) 68ch, 100vw"
            className="mb-10 h-auto w-full max-w-3xl rounded-sm"
            priority
          />
        )}
        <RichText value={c.body} />
        <p className="mt-12">
          <Link href="/konkursy/" className="font-semibold">
            ← {t.contests}
          </Link>
        </p>
      </div>
    </>
  )
}
