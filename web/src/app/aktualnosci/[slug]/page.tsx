import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPost, getPosts } from '@/sanity/fetch'
import { BackLink } from '@/components/BackLink'
import { JsonLd } from '@/components/JsonLd'
import { RichText } from '@/components/RichText'
import { SanityImg } from '@/components/SanityImg'
import { atLeastOne, PLACEHOLDER } from '@/lib/news'
import { breadcrumbLd, buildMetadata } from '@/lib/seo'
import { siteUrl } from '@/sanity/env'
import { urlFor } from '@/sanity/image'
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
    image: post.mainImage,
    type: 'article',
    publishedTime: post.publishedAt,
    path: `/aktualnosci/${post.slug}/`,
  })
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug)
  if (!post) notFound()
  return (
    <article className="container-page py-14">
      <JsonLd
        data={breadcrumbLd([
          { name: t.home, path: '/' },
          { name: t.news, path: '/aktualnosci/' },
          { name: post.title, path: `/aktualnosci/${post.slug}/` },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          dateModified: post._updatedAt ?? post.publishedAt,
          mainEntityOfPage: `${siteUrl}/aktualnosci/${post.slug}/`,
          image: post.mainImage?.asset
            ? [urlFor(post.mainImage).width(1200).url()]
            : undefined,
          publisher: { '@type': 'Organization', name: 'Towarzystwo Miłośników Historii i Zabytków Krakowa' },
        }}
      />
      <BackLink href="/aktualnosci/">{t.backToNews}</BackLink>
      <header className="mt-8 max-w-4xl">
        <p className="text-stone">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          {post.category && (
            <span className="ml-3 rounded-sm bg-paper-2 px-2 py-0.5 text-base">
              {post.category.title}
            </span>
          )}
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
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
