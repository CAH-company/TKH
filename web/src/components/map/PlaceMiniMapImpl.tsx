'use client'

import { useEffect, useRef } from 'react'
import * as maplibregl from 'maplibre-gl'
import { Protocol } from 'pmtiles'
import 'maplibre-gl/dist/maplibre-gl.css'
import { buildMapStyle, MAP_LOCALE } from '@/lib/map-style'

let protocolAdded = false

export default function PlaceMiniMapImpl({ lat, lng, color }: { lat: number; lng: number; color: string }) {
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!el.current) return
    if (!protocolAdded) {
      maplibregl.addProtocol('pmtiles', new Protocol().tile)
      protocolAdded = true
    }
    const map = new maplibregl.Map({
      container: el.current,
      style: buildMapStyle(window.location.origin),
      center: [lng, lat],
      zoom: 15,
      interactive: false,
      attributionControl: { compact: true },
      locale: MAP_LOCALE,
    })
    const pin = document.createElement('div')
    pin.style.cssText = `width:22px;height:22px;border-radius:50%;background:${color};border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)`
    new maplibregl.Marker({ element: pin }).setLngLat([lng, lat]).addTo(map)
    // The container may get its final size after first paint – keep the canvas in sync.
    const ro = new ResizeObserver(() => map.resize())
    ro.observe(el.current)
    return () => {
      ro.disconnect()
      map.remove()
    }
  }, [lat, lng, color])
  return <div ref={el} aria-hidden className="h-full w-full" />
}
