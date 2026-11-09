import type { Metadata } from 'next'
import { getSponsors } from '@/sanity/fetch'
import { PageHeader } from '@/components/PageHeader'
import { SponsorLogo } from '@/components/SponsorLogo'
import { buildMetadata } from '@/lib/seo'
import { t } from '@/lib/dict'
import type { SponsorTier } from '@/lib/types'

export const metadata: Metadata = buildMetadata({ title: t.sponsors, path: '/sponsorzy/' })

const TIERS: SponsorTier[] = ['mecenas', 'partner', 'sponsor', 'patronat']

export default async function SponsorsPage() {
  const sponsors = await getSponsors() // already filtered: active + valid on build date
  return (
    <>
      <PageHeader title={t.sponsors} />
      <div className="container-page space-y-16 py-14">
        {TIERS.map((tier) => {
          const list = sponsors.filter((s) => s.tier === tier)
          if (!list.length) return null
          return (
            <section key={tier} aria-labelledby={`tier-${tier}`}>
              <h2 id={`tier-${tier}`} className="text-3xl font-semibold">
                {t.tiers[tier]}
              </h2>
              <ul className="mt-8 flex flex-wrap gap-6">
                {list.map((s) => (
                  <li key={s._id}>
                    <SponsorLogo sponsor={s} size={tier === 'mecenas' ? 'lg' : 'md'} />
                    <p className="mt-2 max-w-56 text-sm text-stone">{s.name}</p>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </>
  )
}
