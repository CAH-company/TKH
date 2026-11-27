import Link from 'next/link'
import type { MenuPage, SiteSettings } from '@/lib/types'
import { t } from '@/lib/dict'
import { MobileNav } from './MobileNav'

export type NavItem = { href: string; label: string }

export function Header({ settings, menuPages }: { settings: SiteSettings; menuPages: MenuPage[] }) {
  const items: NavItem[] = [
    ...menuPages.map((p) => ({ href: `/${p.slug}/`, label: p.title })),
    { href: '/aktualnosci/', label: t.news },
    { href: '/publikacje/', label: t.publications },
    { href: '/mapa/', label: t.mapPage },
    { href: '/sponsorzy/', label: 'Sponsorzy' },
    { href: '/kontakt/', label: t.contact },
  ]
  return (
    <header className="relative border-b border-line bg-paper">
      <div className="container-page flex items-center justify-between gap-6 py-5">
        <Link href="/" className="group flex items-center gap-4 text-ink no-underline">
          <span
            aria-hidden
            className="grid h-12 w-12 shrink-0 place-items-center rounded-sm bg-brick font-serif text-lg font-semibold text-white"
          >
            {(settings.shortName ?? 'T').slice(0, 1)}
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-lg font-semibold sm:text-xl">
              {settings.shortName ?? settings.name}
            </span>
            <span className="hidden max-w-xs text-sm text-stone sm:block">{settings.name}</span>
          </span>
        </Link>
        <nav aria-label={t.mainNav} className="hidden lg:block">
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {items.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  className="font-semibold text-ink no-underline hover:text-brick hover:underline"
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MobileNav items={items} />
      </div>
    </header>
  )
}
