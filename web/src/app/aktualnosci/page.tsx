import type { Metadata } from 'next'
import { getPosts } from '@/sanity/fetch'
import { buildMetadata } from '@/lib/seo'
import { t } from '@/lib/dict'
import { NewsList } from './NewsList'

export const metadata: Metadata = buildMetadata({ title: t.news, path: '/aktualnosci/' })

export default async function NewsPage() {
  return <NewsList posts={await getPosts()} page={1} />
}
