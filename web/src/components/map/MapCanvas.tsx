'use client'

import { useEffect, useRef, useState } from 'react'
import * as maplibregl from 'maplibre-gl'
import { Protocol } from 'pmtiles'
import 'maplibre-gl/dist/maplibre-gl.css'
import { buildMapStyle, KRAKOW_BOUNDS, KRAKOW_CENTER, MAP_LOCALE } from '@/lib/map-style'
import type { MapPlace } from '@/lib/places'
import { t } from '@/lib/dict'

type Props = {
  places: MapPlace[]
  /** slug of the place to center on and open the popup for */
  selectedSlug?: string | null
  onSelect?: (slug: string | null) => void
}

let protocolAdded = false
const SRC = 'places'

function popupContent(p: MapPlace): HTMLElement {
  // Built with DOM APIs (textContent) – no HTML injection from CMS data.
  const root = document.createElement('div')
  root.className = 'map-popup'
  if (p.imageUrl) {
    const img = document.createElement('img')
    img.src = p.imageUrl
    img.alt = p.imageAlt ?? ''
    img.width = 240
    img.height = 150
    img.loading = 'lazy'
    root.appendChild(img)
  }
  const cat = document.createElement('p')
  cat.className = 'map-popup-cat'
  cat.textContent = p.categoryTitle
  cat.style.color = p.color
  root.appendChild(cat)
  const h = document.createElement('p')
  h.className = 'map-popup-title'
  h.textContent = p.name
  root.appendChild(h)
  if (p.teaser) {
    const d = document.createElement('p')
    d.className = 'map-popup-text'
    d.textContent = p.teaser
    root.appendChild(d)
  }
  const a = document.createElement('a')
  a.href = `/miejsca/${p.slug}/`
  a.className = 'btn map-popup-btn'
  a.textContent = t.more
  const sr = document.createElement('span')
  sr.className = 'sr-only'
  sr.textContent = `: ${p.name}`
  a.appendChild(sr)
  root.appendChild(a)
  return root
}

const toGeoJson = (places: MapPlace[]) => ({
  type: 'FeatureCollection' as const,
  features: places.map((p) => ({
    type: 'Feature' as const,
    geometry: { type: 'Point' as const, coordinates: [p.lng, p.lat] },
    properties: { slug: p.slug, color: p.color },
  })),
})

export default function MapCanvas({ places, selectedSlug, onSelect }: Props) {
  const el = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const popupRef = useRef<maplibregl.Popup | null>(null)
  const placesRef = useRef(places)
  const onSelectRef = useRef(onSelect)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    placesRef.current = places
    onSelectRef.current = onSelect
  })

  useEffect(() => {
    if (!el.current) return
    if (!protocolAdded) {
      maplibregl.addProtocol('pmtiles', new Protocol().tile)
      protocolAdded = true
    }
    const map = new maplibregl.Map({
      container: el.current,
      style: buildMapStyle(window.location.origin),
      center: KRAKOW_CENTER,
      zoom: 12,
      minZoom: 9,
      maxZoom: 18,
      maxBounds: [
        [KRAKOW_BOUNDS[0][0] - 0.2, KRAKOW_BOUNDS[0][1] - 0.12],
        [KRAKOW_BOUNDS[1][0] + 0.2, KRAKOW_BOUNDS[1][1] + 0.12],
      ],
      cooperativeGestures: true,
      attributionControl: { compact: true },
      locale: MAP_LOCALE,
    })
    mapRef.current = map
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')
    map.on('error', (e) => {
      // Tile/glyph failures must not break the page – the list next to the map is the fallback.
      if (!map.isStyleLoaded()) setFailed(true)
      console.warn('map error', e.error?.message)
    })

    map.on('load', () => {
      map.addSource(SRC, {
        type: 'geojson',
        data: toGeoJson(placesRef.current),
        cluster: true,
        clusterRadius: 45,
        clusterMaxZoom: 14,
      })
      map.addLayer({
        id: 'clusters',
        type: 'circle',
        source: SRC,
        filter: ['has', 'point_count'],
        paint: {
          'circle-color': '#7a2d1c',
          'circle-radius': ['step', ['get', 'point_count'], 18, 10, 22, 30, 28],
          'circle-stroke-width': 3,
          'circle-stroke-color': '#ffffff',
        },
      })
      map.addLayer({
        id: 'cluster-count',
        type: 'symbol',
        source: SRC,
        filter: ['has', 'point_count'],
        layout: {
          'text-field': ['get', 'point_count_abbreviated'],
          'text-font': ['Noto Sans Medium'],
          'text-size': 14,
        },
        paint: { 'text-color': '#ffffff' },
      })
      map.addLayer({
        id: 'pins',
        type: 'circle',
        source: SRC,
        filter: ['!', ['has', 'point_count']],
        paint: {
          'circle-color': ['get', 'color'],
          'circle-radius': 9,
          'circle-stroke-width': 3,
          'circle-stroke-color': '#ffffff',
        },
      })
      map.on('click', 'clusters', async (e) => {
        const f = map.queryRenderedFeatures(e.point, { layers: ['clusters'] })[0]
        if (!f) return
        const src = map.getSource(SRC) as maplibregl.GeoJSONSource
        const zoom = await src.getClusterExpansionZoom(f.properties.cluster_id)
        map.easeTo({ center: (f.geometry as unknown as { coordinates: [number, number] }).coordinates, zoom })
      })
      map.on('click', 'pins', (e) => {
        const slug = e.features?.[0]?.properties?.slug as string | undefined
        if (slug) onSelectRef.current?.(slug)
      })
      for (const l of ['clusters', 'pins']) {
        map.on('mouseenter', l, () => (map.getCanvas().style.cursor = 'pointer'))
        map.on('mouseleave', l, () => (map.getCanvas().style.cursor = ''))
      }
      setReady(true)
    })

    const ro = new ResizeObserver(() => map.resize())
    ro.observe(el.current)
    return () => {
      ro.disconnect()
      popupRef.current?.remove()
      map.remove()
      mapRef.current = null
    }
  }, [])

  // Keep the data source in sync with the active filters.
  useEffect(() => {
    const map = mapRef.current
    if (!ready || !map) return
    ;(map.getSource(SRC) as maplibregl.GeoJSONSource | undefined)?.setData(toGeoJson(places))
  }, [places, ready])

  // Open a popup and center the map on the selected place.
  useEffect(() => {
    const map = mapRef.current
    if (!ready || !map) return
    popupRef.current?.remove()
    popupRef.current = null
    const p = places.find((x) => x.slug === selectedSlug)
    if (!p) return
    const popup = new maplibregl.Popup({
      offset: 16,
      maxWidth: '280px',
      closeButton: true,
      focusAfterOpen: false,
    })
      .setLngLat([p.lng, p.lat])
      .setDOMContent(popupContent(p))
      .addTo(map)
    popup.on('close', () => {
      if (popupRef.current === popup) onSelectRef.current?.(null)
    })
    popupRef.current = popup
    map.easeTo({ center: [p.lng, p.lat], zoom: Math.max(map.getZoom(), 15), duration: 600 })
  }, [selectedSlug, places, ready])

  return (
    <div className="relative h-full w-full">
      <div ref={el} role="region" aria-label={t.mapAria} className="h-full w-full" />
      {!ready && !failed && (
        <p className="absolute inset-0 grid place-items-center bg-paper-2 text-stone">
          {t.mapLoading}
        </p>
      )}
      {failed && (
        <p
          role="alert"
          className="absolute inset-0 grid place-items-center bg-paper-2 p-6 text-center text-stone"
        >
          {t.mapError}
        </p>
      )}
    </div>
  )
}
