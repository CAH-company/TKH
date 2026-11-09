'use client'

import Link from 'next/link'
import { useEffect, useId, useState } from 'react'
import { t } from '@/lib/dict'
import type { NavItem } from './Header'

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="rounded-sm border border-ink px-4 py-2 font-semibold"
      >
        {open ? t.closeMenu : t.menu}
      </button>
      <nav
        id={id}
        aria-label={t.mainNav}
        hidden={!open}
        className="absolute inset-x-0 top-[5.5rem] z-20 border-y border-line bg-paper shadow-lg"
      >
        <ul className="container-page divide-y divide-line py-2">
          {items.map((i) => (
            <li key={i.href}>
              <Link
                href={i.href}
                onClick={() => setOpen(false)}
                className="block py-4 text-lg font-semibold text-ink no-underline"
              >
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
