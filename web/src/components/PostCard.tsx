import Link from 'next/link'
import type { PostListItem } from '@/lib/types'
import { formatDate, t } from '@/lib/dict'
import { SanityImg } from './SanityImg'

export function PostCard({
  post,
  headingLevel = 'h3',
}: {
  post: PostListItem
  headingLevel?: 'h2' | 'h3'
}) {
  const H = headingLevel
  return (
    <article className="group relative flex flex-col border-t-2 border-ink pt-5">
      {post.mainImage?.asset && (
        <SanityImg
          image={post.mainImage}
          width={640}
          height={400}
          sizes="(min-width: 768px) 33vw, 100vw"
          className="mb-4 aspect-[8/5] w-full rounded-sm object-cover"
        />
      )}
      <p className="text-sm text-stone">
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        {post.category && <> · {post.category.title}</>}
        {post.isPinned && (
          <span className="ml-2 rounded-sm bg-brick-soft px-2 py-0.5 font-semibold text-brick-dark">
            {t.pinned}
          </span>
        )}
      </p>
      <H className="mt-2 text-2xl font-semibold leading-snug">
        {/* whole card clickable via ::after, one link for screen readers */}
        <Link
          href={`/aktualnosci/${post.slug}/`}
          className="text-ink no-underline after:absolute after:inset-0 group-hover:text-brick group-hover:underline"
        >
          {post.title}
        </Link>
      </H>
      {post.excerpt && <p className="mt-3 text-stone">{post.excerpt}</p>}
    </article>
  )
}
