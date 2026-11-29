import Link from 'next/link'
import { LuArrowLeft, LuArrowRight } from 'react-icons/lu'
import { t } from '@/lib/dict'

export const pageHref = (n: number) => (n === 1 ? '/aktualnosci/' : `/aktualnosci/strona/${n}/`)

export function Pagination({ current, total }: { current: number; total: number }) {
  if (total <= 1) return null
  return (
    <nav aria-label={t.pagination} className="mt-14">
      <ul className="flex flex-wrap items-center gap-2">
        {current > 1 && (
          <li>
            <Link className="btn-ghost" href={pageHref(current - 1)}>
              <LuArrowLeft aria-hidden className="h-5 w-5" />
              {t.prev}
            </Link>
          </li>
        )}
        {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            <Link
              href={pageHref(n)}
              aria-current={n === current ? 'page' : undefined}
              aria-label={`${t.page} ${n}`}
              className={`grid h-12 min-w-12 place-items-center rounded-sm border px-3 font-bold no-underline transition-colors ${
                n === current
                  ? 'border-accent bg-accent text-white hover:text-white'
                  : 'border-line text-ink hover:border-accent'
              }`}
            >
              {n}
            </Link>
          </li>
        ))}
        {current < total && (
          <li>
            <Link className="btn-ghost" href={pageHref(current + 1)}>
              {t.next}
              <LuArrowRight aria-hidden className="h-5 w-5" />
            </Link>
          </li>
        )}
      </ul>
    </nav>
  )
}
