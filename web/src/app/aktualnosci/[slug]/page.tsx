import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost, getPosts } from '@/sanity/fetch'
import { RichText } from '@/components/RichText'
import { SanityImg } from '@/components/SanityImg'
import { atLeastOne, PLACEHOLDER } from '@/lib/news'
import { buildMetadata } from '@/lib/seo'
import { formatDate, t } from '@/lib/dict'

export const dynamicParams = false

export async function generateStaticParams() {
  return atLeastOne(
    (await getPosts()).map((p) => ({ slug: p.slug })),
    { slug: PLACEHOLDER },
  )
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug)
  if (!post) return {}
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    seo: post.seo,
    path: `/aktualnosci/${post.slug}/`,
  })
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug)
  if (!post) notFound()
  return (
    <article className="container-page py-14">
      <Link href="/aktualnosci/" className="font-semibold">
        {t.backToNews}
      </Link>
      <header className="mt-8 max-w-4xl">
        <p className="text-stone">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          {post.category && <> · {post.category.title}</>}
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{post.title}</h1>
        {post.excerpt && <p className="mt-5 text-xl text-stone">{post.excerpt}</p>}
      </header>
      {post.mainImage?.asset && (
        <figure className="mt-10 max-w-4xl">
          <SanityImg
            image={post.mainImage}
            width={1400}
            sizes="(min-width: 1024px) 56rem, 100vw"
            className="h-auto w-full rounded-sm"
            priority
          />
          {post.mainImage.caption && (
            <figcaption className="mt-2 text-sm text-stone">{post.mainImage.caption}</figcaption>
          )}
        </figure>
      )}
      <div className="mt-10">
        <RichText value={post.body} />
      </div>
    </article>
  )
}
