import Link from 'next/link'
import type { SiteSettings } from '@/lib/types'
import { t } from '@/lib/dict'

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="mt-24 border-t border-line bg-paper-2">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl font-semibold">{settings.name}</p>
          {settings.footerText && <p className="mt-3 text-stone">{settings.footerText}</p>}
        </div>
        <address className="not-italic">
          <p className="eyebrow">{t.contact}</p>
          {settings.address && <p className="mt-3 whitespace-pre-line">{settings.address}</p>}
          {settings.email && (
            <p className="mt-2">
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
          )}
          {settings.phone && <p className="mt-1">{settings.phone}</p>}
        </address>
        <div>
          <p className="eyebrow">Na skróty</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/aktualnosci/">{t.news}</Link>
            </li>
            <li>
              <Link href="/publikacje/">{t.publications}</Link>
            </li>
            <li>
              <Link href="/sponsorzy/">{t.sponsors}</Link>
            </li>
            {settings.social?.map((s) => (
              <li key={s.url}>
                <a href={s.url} rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-sm text-stone">
        © {new Date().getFullYear()} {settings.shortName ?? settings.name}
      </div>
    </footer>
  )
}
