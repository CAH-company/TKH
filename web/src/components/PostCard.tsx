import Link from 'next/link'
import type { PostListItem } from '@/lib/types'
import { t } from '@/lib/dict'
import { SanityImg } from './SanityImg'

/** News entry laid out like a chronicle line: date at the margin, then the story. */
export function PostCard({
  post,
  headingLevel = 'h3',
}: {
  post: PostListItem
  headingLevel?: 'h2' | 'h3'
}) {
  const H = headingLevel
  const d = new Date(post.publishedAt)
  const part = (o: Intl.DateTimeFormatOptions) =>
    d.toLocaleDateString('pl-PL', { ...o, timeZone: 'Europe/Warsaw' })
  return (
    <article className="group relative grid gap-x-8 gap-y-3 border-t border-line py-7 sm:grid-cols-[7.5rem_1fr] md:grid-cols-[7.5rem_1fr_13rem]">
      <time dateTime={post.publishedAt} className="leading-none text-ink">
        <span className="block font-serif text-5xl font-bold tabular-nums transition-colors duration-200 group-hover:text-logo">
          {part({ day: 'numeric' })}
        </span>
        <span className="mt-2 block text-base text-stone">
          {/* "d MMMM" gives the genitive ("października"); drop the day to keep just the month */}
          {part({ day: 'numeric', month: 'long' }).replace(/^\d+\s*/, '')} {part({ year: 'numeric' })}
        </span>
      </time>
      <div>
        <H className="text-2xl font-bold leading-snug">
          {/* whole row clickable via ::after, one link for screen readers */}
          <Link
            href={`/aktualnosci/${post.slug}/`}
            className="text-ink no-underline after:absolute after:inset-0 group-hover:text-accent group-hover:underline"
          >
            {post.title}
          </Link>
        </H>
        {(post.category || post.isPinned) && (
          <p className="mt-2 text-base text-stone">
            {post.isPinned && (
              <span className="mr-2 rounded-sm bg-ink px-2 py-0.5 font-bold text-white">
                {t.pinned}
              </span>
            )}
            {post.category?.title}
          </p>
        )}
        {post.excerpt && <p className="mt-3 max-w-[62ch] text-stone">{post.excerpt}</p>}
      </div>
      {post.mainImage?.asset && (
        <SanityImg
          image={post.mainImage}
          width={416}
          height={280}
          sizes="13rem"
          className="hidden aspect-[3/2] w-full rounded-sm object-cover md:block"
        />
      )}
    </article>
  )
}
