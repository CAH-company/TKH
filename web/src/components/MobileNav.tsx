'use client'

import Link from 'next/link'
import { useEffect, useId, useState } from 'react'
import { t } from '@/lib/dict'
import { isGroup, type NavEntry } from '@/lib/nav'

const itemCls = 'block py-3.5 text-lg font-bold text-ink no-underline'

export function MobileNav({ entries }: { entries: NavEntry[] }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="shrink-0 lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="rounded-sm border-2 border-ink px-4 py-2 font-bold"
      >
        {open ? t.closeMenu : t.menu}
      </button>
      <nav
        id={id}
        aria-label={t.mainNav}
        hidden={!open}
        className="absolute inset-x-0 top-full z-20 max-h-[80vh] overflow-y-auto border-y border-line bg-paper shadow-lg"
      >
        <ul className="container-page divide-y divide-line py-2">
          {entries.map((e) =>
            isGroup(e) ? (
              <li key={e.label} className="py-2">
                <p className="pt-2 font-bold text-accent">{e.label}</p>
                <ul>
                  {e.items.map((i) => (
                    <li key={i.href}>
                      <Link href={i.href} onClick={() => setOpen(false)} className={itemCls}>
                        {i.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={e.href}>
                <Link href={e.href} onClick={() => setOpen(false)} className={itemCls}>
                  {e.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
    </div>
  )
}
