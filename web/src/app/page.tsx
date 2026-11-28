import Link from 'next/link'
import { getPage, getPosts, getPublications, getSettings, getSponsors } from '@/sanity/fetch'
import { PostCard } from '@/components/PostCard'
import { PublicationCard } from '@/components/PublicationCard'
import { SanityImg } from '@/components/SanityImg'
import { SocialIcon } from '@/components/SocialIcon'
import { SponsorLogo } from '@/components/SponsorLogo'
import { t } from '@/lib/dict'
import type { SponsorTier } from '@/lib/types'

const TIERS: SponsorTier[] = ['wspierajacy', 'dar', 'partner']

export default async function HomePage() {
  const [settings, posts, publications, sponsors, readings] = await Promise.all([
    getSettings(),
    getPosts(),
    getPublications(),
    getSponsors(),
    getPage('odczyty'),
  ])
  const featured = publications.filter((p) => p.isFeatured).slice(0, 4)
  const hub = settings.heritageHub
  const social = settings.social ?? []
  const byLabel = (re: RegExp) => social.find((s) => re.test(s.label))
  const youtube = byLabel(/youtube/i)
  const instagram = byLabel(/instagram/i)

  return (
    <>
      <section className="border-b border-line bg-paper-2">
        <div className="container-page grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">{settings.shortName}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.1] sm:text-6xl">
              {settings.name}
            </h1>
            {settings.seo?.metaDescription && (
              <p className="mt-6 max-w-2xl text-xl text-stone">{settings.seo.metaDescription}</p>
            )}
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/aktualnosci/" className="btn">
                {t.news}
              </Link>
              <Link href="/czlonkostwo/" className="btn-ghost">
                {t.becomeMember}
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

      <section aria-labelledby="readings-h" className="container-page py-16 sm:py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div>
            <p className="eyebrow">Cyklicznie we wtorki</p>
            <h2 id="readings-h" className="mt-3 text-3xl font-semibold sm:text-4xl">
              {t.tuesdayReadings}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-stone">
              Odczyty naukowe to jedno z najważniejszych regularnych wydarzeń Towarzystwa.
              Sprawdź harmonogram na bieżący miesiąc.
            </p>
            <p className="mt-6">
              <Link href="/odczyty/" className="btn">
                {t.tuesdayReadings} →
              </Link>
            </p>
          </div>
          {readings?.heroImage?.asset && (
            <Link href="/odczyty/" className="block justify-self-center md:justify-self-end">
              <SanityImg
                image={readings.heroImage}
                width={640}
                sizes="(min-width: 768px) 24rem, 80vw"
                className="h-auto max-h-[28rem] w-auto max-w-full rounded-sm border border-line"
              />
            </Link>
          )}
        </div>
      </section>

      <section
        aria-labelledby="news-h"
        className="border-y border-line bg-paper-2"
      >
        <div className="container-page py-16 sm:py-20">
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
        </div>
      </section>

      {featured.length > 0 && (
        <section aria-labelledby="pubs-h" className="container-page py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="pubs-h" className="text-3xl font-semibold sm:text-4xl">
              {t.featuredPublications}
            </h2>
            <Link href="/wydawnictwo/" className="font-semibold">
              {t.allPublications} →
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
            {featured.map((p) => (
              <PublicationCard key={p._id} pub={p} />
            ))}
          </div>
        </section>
      )}

      {hub?.url && (
        <section aria-labelledby="hub-h" className="border-y border-line bg-paper-2">
          <div className="container-page grid items-center gap-8 py-14 md:grid-cols-[auto_1fr]">
            {hub.logo?.asset && (
              <a
                href={hub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-fit rounded-sm border border-line bg-white p-5"
              >
                <SanityImg image={hub.logo} width={420} className="h-auto w-64 max-w-full" />
                <span className="sr-only">
                  {hub.title} {t.opensInNewTab}
                </span>
              </a>
            )}
            <div>
              <h2 id="hub-h" className="text-3xl font-semibold">
                {hub.title}
              </h2>
              {hub.text && <p className="mt-3 max-w-2xl text-lg text-stone">{hub.text}</p>}
              <p className="mt-5">
                <a href={hub.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  heritagehubkrakow.org → <span className="sr-only">{t.opensInNewTab}</span>
                </a>
              </p>
            </div>
          </div>
        </section>
      )}

      {(youtube || instagram) && (
        <section aria-labelledby="visit-h" className="container-page py-16 text-center">
          <h2 id="visit-h" className="text-3xl font-semibold sm:text-4xl">
            {t.visitUs}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-stone">{t.visitUsLead}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {youtube && (
              <a href={youtube.url} target="_blank" rel="noopener noreferrer" className="btn">
                <SocialIcon label="youtube" className="h-5 w-5" />
                {t.youtube}
                <span className="sr-only"> {t.opensInNewTab}</span>
              </a>
            )}
            {instagram && (
              <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="btn">
                <SocialIcon label="instagram" className="h-5 w-5" />
                {t.instagram}
                <span className="sr-only"> {t.opensInNewTab}</span>
              </a>
            )}
          </div>
        </section>
      )}

      {sponsors.length > 0 && (
        <section
          aria-labelledby="sponsors-h"
          className="border-t border-line bg-paper-2"
        >
          <div className="container-page py-16">
            <h2 id="sponsors-h" className="text-center text-3xl font-semibold">
              {t.supportedBy}
            </h2>
            <div className="mt-10 space-y-10">
              {TIERS.map((tier) => {
                const list = sponsors.filter((s) => s.tier === tier)
                if (!list.length) return null
                return (
                  <div key={tier}>
                    <h3 className="eyebrow text-center">{t.tiers[tier]}</h3>
                    <ul className="mt-5 flex flex-wrap justify-center gap-5">
                      {list.map((s) => (
                        <li key={s._id}>
                          <SponsorLogo sponsor={s} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
            <p className="mt-10 text-center">
              <Link href="/partnerzy/">{t.sponsors} →</Link>
            </p>
          </div>
        </section>
      )}
    </>
  )
}
