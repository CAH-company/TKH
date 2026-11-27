'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { MapPlace } from '@/lib/places'
import { t } from '@/lib/dict'

// The map itself (MapLibre + PMTiles) is loaded only in the browser, only on this page.
const MapCanvas = dynamic(() => import('./MapCanvas'), {
  ssr: false,
  loading: () => (
    <p className="grid h-full place-items-center bg-paper-2 text-stone">{t.mapLoading}</p>
  ),
})

type Category = { slug: string; title: string; color: string }

export function MapExplorer({
  places,
  categories,
}: {
  places: MapPlace[]
  categories: Category[]
}) {
  const [active, setActive] = useState<string[]>([])
  const [selected, setSelected] = useState<string | null>(null)

  // Read filters / selected place from the URL once, after hydration.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const valid = (q.get('kategoria')?.split(',') ?? []).filter((s) =>
      categories.some((c) => c.slug === s),
    )
    const m = q.get('miejsce')
    if (valid.length) setActive(valid) // eslint-disable-line react-hooks/set-state-in-effect
    if (m && places.some((p) => p.slug === m)) setSelected(m)
  }, [categories, places])

  const updateUrl = useCallback((nextActive: string[], nextSelected: string | null) => {
    const q = new URLSearchParams()
    if (nextActive.length) q.set('kategoria', nextActive.join(','))
    if (nextSelected) q.set('miejsce', nextSelected)
    const qs = q.toString()
    window.history.replaceState(null, '', `${window.location.pathname}${qs ? `?${qs}` : ''}`)
  }, [])

  const toggle = (slug: string) => {
    const next = active.includes(slug) ? active.filter((s) => s !== slug) : [...active, slug]
    setActive(next)
    updateUrl(next, selected)
  }
  const reset = () => {
    setActive([])
    updateUrl([], selected)
  }
  const select = useCallback(
    (slug: string | null) => {
      setSelected(slug)
      updateUrl(active, slug)
    },
    [active, updateUrl],
  )

  const visible = useMemo(
    () => (active.length ? places.filter((p) => active.includes(p.categorySlug)) : places),
    [places, active],
  )

  return (
    <div className="container-page py-8">
      {categories.length > 1 && (
        <fieldset className="mb-6">
          <legend className="mb-3 font-semibold text-ink">{t.filterByCategory}</legend>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={reset}
              aria-pressed={active.length === 0}
              className={active.length === 0 ? 'btn' : 'btn-ghost'}
            >
              {t.allCategories}
            </button>
            {categories.map((c) => {
              const on = active.includes(c.slug)
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => toggle(c.slug)}
                  aria-pressed={on}
                  className={on ? 'btn' : 'btn-ghost'}
                >
                  <span
                    aria-hidden
                    className="inline-block h-3 w-3 rounded-full border border-white"
                    style={{ background: c.color }}
                  />
                  {c.title}
                </button>
              )
            })}
          </div>
        </fieldset>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div
          id="mapa-region"
          className="h-[28rem] overflow-hidden rounded-sm border border-line sm:h-[34rem] lg:h-[40rem]"
        >
          <MapCanvas places={visible} selectedSlug={selected} onSelect={select} />
        </div>

        <section aria-labelledby="places-list" className="lg:max-h-[40rem] lg:overflow-y-auto">
          <h2 id="places-list" className="text-2xl font-semibold">
            {t.placesList} <span className="text-stone">({visible.length})</span>
          </h2>
          {visible.length === 0 ? (
            <p className="mt-4 text-stone">{t.noPlaces}</p>
          ) : (
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {visible.map((p) => (
                <li key={p.id} className="py-4">
                  <p className="text-sm font-semibold" style={{ color: p.color }}>
                    {p.categoryTitle}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold">
                    <Link href={`/miejsca/${p.slug}/`}>{p.name}</Link>
                  </h3>
                  {p.address && <p className="text-stone">{p.address}</p>}
                  <button
                    type="button"
                    onClick={() => {
                      select(p.slug)
                      document.getElementById('mapa-region')?.scrollIntoView({ block: 'nearest' })
                    }}
                    aria-pressed={selected === p.slug}
                    className="mt-2 font-semibold text-brick underline underline-offset-4 hover:text-brick-dark"
                  >
                    {t.showOnMap}
                    <span className="sr-only">: {p.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
