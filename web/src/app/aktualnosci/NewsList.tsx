import { PageHeader } from '@/components/PageHeader'
import { Pagination } from '@/components/Pagination'
import { PostCard } from '@/components/PostCard'
import { NEWS_PER_PAGE, pageCount } from '@/lib/news'
import { t } from '@/lib/dict'
import type { PostListItem } from '@/lib/types'

export function NewsList({ posts, page }: { posts: PostListItem[]; page: number }) {
  const items = posts.slice((page - 1) * NEWS_PER_PAGE, page * NEWS_PER_PAGE)
  return (
    <>
      <PageHeader title={page > 1 ? `${t.news} – ${t.page.toLowerCase()} ${page}` : t.news} />
      <div className="container-page py-14">
        {items.length ? (
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <PostCard key={p._id} post={p} headingLevel="h2" />
            ))}
          </div>
        ) : (
          <p className="text-stone">{t.noNews}</p>
        )}
        <Pagination current={page} total={pageCount(posts.length)} />
      </div>
    </>
  )
}
