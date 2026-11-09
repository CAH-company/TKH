import Link from 'next/link'
import { getPosts, getPublications, getSettings, getSponsors } from '@/sanity/fetch'
import { PostCard } from '@/components/PostCard'
import { PublicationCard } from '@/components/PublicationCard'
import { SponsorLogo } from '@/components/SponsorLogo'
import { t } from '@/lib/dict'

export default async function HomePage() {
  const [settings, posts, publications, sponsors] = await Promise.all([
    getSettings(),
    getPosts(),
    getPublications(),
    getSponsors(),
  ])
  const featured = publications.filter((p) => p.isFeatured).slice(0, 4)

  return (
    <>
      <section className="border-b border-line bg-paper-2">
        <div className="container-page grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">{settings.shortName}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.1] sm:text-6xl">
              {settings.name}
            </h1>
            {/* TODO: krótki opis Towarzystwa (ze starej strony lub od zarządu) */}
            {settings.seo?.metaDescription && (
              <p className="mt-6 max-w-2xl text-xl text-stone">{settings.seo.metaDescription}</p>
            )}
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/aktualnosci/" className="btn">
                {t.news}
              </Link>
              <Link href="/publikacje/" className="btn-ghost">
                {t.publications}
              </Link>
            </div>
          </div>
          {settings.address && (
            <p className="whitespace-pre-line border-l-4 border-brick pl-5 font-serif text-xl text-stone">
              {settings.address}
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="news-h" className="container-page py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="news-h" className="text-3xl font-semibold sm:text-4xl">
            {t.latestNews}
          </h2>
          <Link href="/aktualnosci/" className="font-semibold">
            {t.allNews} →
          </Link>
        </div>
        {posts.length ? (
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <PostCard key={p._id} post={p} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-stone">{t.noNews}</p>
        )}
      </section>

      {featured.length > 0 && (
        <section aria-labelledby="pubs-h" className="border-y border-line bg-paper-2">
          <div className="container-page py-16 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="pubs-h" className="text-3xl font-semibold sm:text-4xl">
                {t.featuredPublications}
              </h2>
              <Link href="/publikacje/" className="font-semibold">
                {t.allPublications} →
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
              {featured.map((p) => (
                <PublicationCard key={p._id} pub={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {sponsors.length > 0 && (
        <section aria-labelledby="sponsors-h" className="container-page py-16">
          <h2 id="sponsors-h" className="text-center text-2xl font-semibold">
            {t.supportedBy}
          </h2>
          <ul className="mt-8 flex flex-wrap justify-center gap-5">
            {sponsors.map((s) => (
              <li key={s._id}>
                <SponsorLogo sponsor={s} />
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center">
            <Link href="/sponsorzy/">{t.sponsors} →</Link>
          </p>
        </section>
      )}
    </>
  )
}
