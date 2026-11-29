import type { Metadata } from 'next'
import { getSettings } from '@/sanity/fetch'
import { LuClock, LuLandmark, LuMail, LuMapPin, LuPhone } from 'react-icons/lu'
import { PageHeader } from '@/components/PageHeader'
import { buildMetadata } from '@/lib/seo'
import { t } from '@/lib/dict'

export const metadata: Metadata = buildMetadata({ title: t.contact, path: '/kontakt/' })

export default async function ContactPage() {
  const s = await getSettings()
  const mapHref =
    s.mapUrl ||
    (s.address
      ? `https://www.openstreetmap.org/search?query=${encodeURIComponent(s.address.replace(/\n/g, ', '))}`
      : undefined)
  return (
    <>
      <PageHeader title={t.contact} />
      <div className="container-page py-14">
        <dl className="grid max-w-3xl gap-8 text-lg sm:grid-cols-2">
          {s.address && (
            <div>
              <dt className="eyebrow flex items-center gap-2">
                <LuMapPin aria-hidden className="h-5 w-5" />
                {t.address}
              </dt>
              <dd className="mt-2 whitespace-pre-line">{s.address}</dd>
              {mapHref && (
                <dd className="mt-3">
                  <a href={mapHref} target="_blank" rel="noopener noreferrer">
                    {t.map} <span className="sr-only">{t.opensInNewTab}</span>
                  </a>
                </dd>
              )}
            </div>
          )}
          {s.email && (
            <div>
              <dt className="eyebrow flex items-center gap-2">
                <LuMail aria-hidden className="h-5 w-5" />
                {t.email}
              </dt>
              <dd className="mt-2">
                <a href={`mailto:${s.email}`}>{s.email}</a>
              </dd>
            </div>
          )}
          {s.phone && (
            <div>
              <dt className="eyebrow flex items-center gap-2">
                <LuPhone aria-hidden className="h-5 w-5" />
                {t.phone}
              </dt>
              <dd className="mt-2">
                <a href={`tel:${s.phone.replace(/\s/g, '')}`}>{s.phone}</a>
              </dd>
            </div>
          )}
          {(s.nip || s.bankAccount) && (
            <div>
              <dt className="eyebrow flex items-center gap-2">
                <LuLandmark aria-hidden className="h-5 w-5" />
                Dane do przelewu
              </dt>
              {s.nip && <dd className="mt-2">NIP {s.nip}</dd>}
              {s.bankAccount && <dd className="mt-1">Konto: {s.bankAccount}</dd>}
            </div>
          )}
          {s.officeHours && (
            <div>
              <dt className="eyebrow flex items-center gap-2">
                <LuClock aria-hidden className="h-5 w-5" />
                {t.officeHours}
              </dt>
              <dd className="mt-2 whitespace-pre-line">{s.officeHours}</dd>
            </div>
          )}
        </dl>
      </div>
    </>
  )
}
