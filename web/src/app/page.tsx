import type { Metadata } from 'next'
import Link from 'next/link'
import { LuArrowRight } from 'react-icons/lu'
import { getHome, getPage, getPosts, getPublications, getSettings, getSponsors } from '@/sanity/fetch'
import { PostCard } from '@/components/PostCard'
import { PublicationCard } from '@/components/PublicationCard'
import { SanityImg } from '@/components/SanityImg'
import { SocialIcon } from '@/components/SocialIcon'
import { SponsorLogo } from '@/components/SponsorLogo'
import { t } from '@/lib/dict'
import { buildMetadata } from '@/lib/seo'
import type { SponsorTier } from '@/lib/types'

const TIERS: SponsorTier[] = ['wspierajacy', 'dar', 'partner']

export async function generateMetadata(): Promise<Metadata> {
  const [settings, home] = await Promise.all([getSettings(), getHome()])
  const m = buildMetadata({
    title: settings.name,
    description: home?.seo?.metaDescription || settings.seo?.metaDescription,
    seo: home?.seo ?? settings.seo,
    path: '/',
  })
  // The home page title is the full name without the "| TMHiZK" suffix.
  return { ...m, title: { absolute: home?.seo?.metaTitle || settings.seo?.metaTitle || settings.name } }
}

export default async function HomePage() {
  const [settings, home, posts, publications, sponsors, readings] = await Promise.all([
    getSettings(),
    getHome(),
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
  const heroLead = home?.heroLead || settings.seo?.metaDescription
  const readingsText =
    home?.readingsText ||
    'Odczyty naukowe odbywają się cyklicznie we wtorki i należą do najważniejszych regularnych wydarzeń Towarzystwa. Sprawdź harmonogram na bieżący miesiąc.'

  return (
    <>
      {/* Hero: the society's monogram, oversized and cropped, settles in once on load. */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          aria-hidden
          className="monogram monogram-settle pointer-events-none absolute -bottom-32 -right-24 w-[34rem] text-[#0e4a5b] sm:w-[46rem] lg:-right-12 lg:w-[56rem]"
        />
        <div className="container-page relative py-20 sm:py-28 lg:py-36">
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] text-white sm:text-6xl">
            {settings.name}
          </h1>
          {heroLead && <p className="mt-6 max-w-xl text-xl text-white/85">{heroLead}</p>}
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/aktualnosci/" className="btn-light">
              {t.news}
            </Link>
            <Link href="/czlonkostwo/" className="btn-light-ghost">
              {t.becomeMember}
            </Link>
          </div>
          {settings.address && (
            <p className="mt-14 max-w-xs whitespace-pre-line border-l-2 border-brass pl-4 text-white/85">
              {settings.address}
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="readings-h" className="container-page py-16 sm:py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div>
            <h2 id="readings-h" className="text-3xl font-bold sm:text-4xl">
              {home?.readingsTitle || t.tuesdayReadings}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-stone">{readingsText}</p>
            <p className="mt-6">
              <Link href="/odczyty/" className="btn">
                {home?.readingsButton || 'Zobacz harmonogram'}
                <LuArrowRight aria-hidden className="icon-nudge h-5 w-5" />
              </Link>
            </p>
          </div>
          {readings?.heroImage?.asset && (
            <Link href="/odczyty/" className="block justify-self-center md:justify-self-end">
              <SanityImg
                image={readings.heroImage}
                width={640}
                sizes="(min-width: 768px) 24rem, 80vw"
                className="h-auto max-h-[28rem] w-auto max-w-full rounded-sm shadow-[0_0_0_1px_var(--color-line)]"
              />
            </Link>
          )}
        </div>
      </section>

      <section aria-labelledby="news-h" className="bg-paper-2">
        <div className="container-page py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="news-h" className="text-3xl font-bold sm:text-4xl">
              {t.latestNews}
            </h2>
            <Link href="/aktualnosci/" className="link-more">
              {t.allNews}
              <LuArrowRight aria-hidden className="h-5 w-5" />
            </Link>
          </div>
          {posts.length ? (
            <div className="mt-8 border-b border-line">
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
            <h2 id="pubs-h" className="text-3xl font-bold sm:text-4xl">
              {t.featuredPublications}
            </h2>
            <Link href="/wydawnictwo/" className="link-more">
              {t.allPublications}
              <LuArrowRight aria-hidden className="h-5 w-5" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-4 md:gap-8">
            {featured.map((p) => (
              <PublicationCard key={p._id} pub={p} />
            ))}
          </div>
        </section>
      )}

      {hub?.url && (
        <section aria-labelledby="hub-h" className="bg-paper-2">
          <div className="container-page grid items-center gap-8 py-14 md:grid-cols-[auto_1fr]">
            {hub.logo?.asset && (
              <a
                href={hub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-fit rounded-sm bg-white p-5 shadow-[0_0_0_1px_var(--color-line)]"
              >
                <SanityImg image={hub.logo} width={420} className="h-auto w-64 max-w-full" />
                <span className="sr-only">
                  {hub.title} {t.opensInNewTab}
                </span>
              </a>
            )}
            <div>
              <h2 id="hub-h" className="text-3xl font-bold">
                {hub.title}
              </h2>
              {hub.text && <p className="mt-3 max-w-2xl text-lg text-stone">{hub.text}</p>}
              <p className="mt-5">
                <a href={hub.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  heritagehubkrakow.org <span className="sr-only">{t.opensInNewTab}</span>
                </a>
              </p>
            </div>
          </div>
        </section>
      )}

      {(youtube || instagram) && (
        <section aria-labelledby="visit-h" className="container-page py-16">
          <h2 id="visit-h" className="text-3xl font-bold sm:text-4xl">
            {t.visitUs}
          </h2>
          <p className="mt-3 max-w-xl text-lg text-stone">{home?.visitUsLead || t.visitUsLead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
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
        <section aria-labelledby="sponsors-h" className="bg-paper-2">
          <div className="container-page py-16">
            <h2 id="sponsors-h" className="text-3xl font-bold">
              {t.supportedBy}
            </h2>
            <div className="mt-8 space-y-9">
              {TIERS.map((tier) => {
                const list = sponsors.filter((s) => s.tier === tier)
                if (!list.length) return null
                return (
                  <div key={tier}>
                    <h3 className="text-lg font-bold">{t.tiers[tier]}</h3>
                    <ul className="mt-4 flex flex-wrap gap-4">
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
            <p className="mt-9">
              <Link href="/partnerzy/" className="link-more">
                {t.sponsors}
                <LuArrowRight aria-hidden className="h-5 w-5" />
              </Link>
            </p>
          </div>
        </section>
      )}
    </>
  )
}
