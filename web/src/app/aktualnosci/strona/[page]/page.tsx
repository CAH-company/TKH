import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPosts } from '@/sanity/fetch'
import { atLeastOne, pageCount, PLACEHOLDER } from '@/lib/news'
import { buildMetadata } from '@/lib/seo'
import { t } from '@/lib/dict'
import { NewsList } from '../../NewsList'

export const dynamicParams = false

export async function generateStaticParams() {
  const total = pageCount((await getPosts()).length)
  const pages = Array.from({ length: total - 1 }, (_, i) => ({ page: String(i + 2) }))
  return atLeastOne(pages, { page: PLACEHOLDER })
}

type Props = { params: Promise<{ page: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params
  return buildMetadata({
    title: `${t.news} – ${t.page.toLowerCase()} ${page}`,
    path: `/aktualnosci/strona/${page}/`,
  })
}

export default async function NewsPageN({ params }: Props) {
  const n = Number((await params).page)
  const posts = await getPosts()
  if (!Number.isInteger(n) || n < 2 || n > pageCount(posts.length)) notFound()
  return <NewsList posts={posts} page={n} />
}
