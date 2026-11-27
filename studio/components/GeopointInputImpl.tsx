import { useCallback, useEffect, useRef, useState } from 'react'
import { Card, Flex, Stack, Text, TextInput } from '@sanity/ui'
import { set, unset, type ObjectInputProps } from 'sanity'
import * as maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { Protocol } from 'pmtiles'
import { layers, namedFlavor } from '@protomaps/basemaps'
import { isNearKrakow, KRAKOW_CENTER, MAP_ORIGIN } from './map-config'

type Geo = { _type?: 'geopoint'; lat?: number; lng?: number }

let protocolAdded = false

/**
 * Location picker without Google Maps: MapLibre + the same self-hosted PMTiles basemap as the
 * public site. Click the map or drag the pin; lat/lng can also be typed in by hand.
 */
export default function GeopointInputImpl(props: ObjectInputProps<Geo>) {
  const { value, onChange } = props
  const el = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const markerRef = useRef<maplibregl.Marker | null>(null)
  const onChangeRef = useRef(onChange)
  const [latText, setLatText] = useState('')
  const [lngText, setLngText] = useState('')
  const [mapError, setMapError] = useState(false)

  useEffect(() => {
    onChangeRef.current = onChange
  })

  const commit = useCallback((lat: number, lng: number) => {
    const round = (n: number) => Math.round(n * 1e6) / 1e6
    onChangeRef.current(set({ _type: 'geopoint', lat: round(lat), lng: round(lng) }))
  }, [])

  // Mirror the stored value into the text fields.
  useEffect(() => {
    setLatText(value?.lat != null ? String(value.lat) : '')
    setLngText(value?.lng != null ? String(value.lng) : '')
  }, [value?.lat, value?.lng])

  // Create the map once.
  useEffect(() => {
    if (!MAP_ORIGIN || !el.current) return
    if (!protocolAdded) {
      maplibregl.addProtocol('pmtiles', new Protocol().tile)
      protocolAdded = true
    }
    const start: [number, number] =
      value?.lat != null && value?.lng != null ? [value.lng, value.lat] : KRAKOW_CENTER
    const map = new maplibregl.Map({
      container: el.current,
      style: {
        version: 8,
        glyphs: `${MAP_ORIGIN}/map/fonts/{fontstack}/{range}.pbf`,
        sprite: `${MAP_ORIGIN}/map/sprites/v4/light`,
        sources: {
          protomaps: {
            type: 'vector',
            url: `pmtiles://${MAP_ORIGIN}/map/krakow.pmtiles`,
            attribution: '© współtwórcy OpenStreetMap · Protomaps',
          },
        },
        layers: layers('protomaps', namedFlavor('light'), { lang: 'pl' }),
      } as maplibregl.StyleSpecification,
      center: start,
      zoom: value?.lat != null ? 15 : 12,
      minZoom: 9,
      maxZoom: 18,
      attributionControl: { compact: true },
    })
    mapRef.current = map
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')
    map.on('error', () => {
      if (!map.isStyleLoaded()) setMapError(true)
    })
    map.on('click', (e) => commit(e.lngLat.lat, e.lngLat.lng))
    const ro = new ResizeObserver(() => map.resize())
    ro.observe(el.current)
    return () => {
      ro.disconnect()
      markerRef.current?.remove()
      markerRef.current = null
      map.remove()
      mapRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- map is created once
  }, [])

  // Keep the pin in sync with the value.
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    if (value?.lat == null || value?.lng == null) {
      markerRef.current?.remove()
      markerRef.current = null
      return
    }
    if (!markerRef.current) {
      const marker = new maplibregl.Marker({ draggable: true, color: '#9a3b26' })
        .setLngLat([value.lng, value.lat])
        .addTo(map)
      marker.on('dragend', () => {
        const p = marker.getLngLat()
        commit(p.lat, p.lng)
      })
      markerRef.current = marker
    } else {
      markerRef.current.setLngLat([value.lng, value.lat])
    }
  }, [value?.lat, value?.lng, commit])

  const applyManual = () => {
    const lat = parseFloat(latText.replace(',', '.'))
    const lng = parseFloat(lngText.replace(',', '.'))
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      commit(lat, lng)
      mapRef.current?.easeTo({ center: [lng, lat], zoom: Math.max(mapRef.current.getZoom(), 14) })
    } else if (latText === '' && lngText === '') {
      onChangeRef.current(unset())
    }
  }

  const outside =
    value?.lat != null && value?.lng != null && !isNearKrakow(value.lat, value.lng)

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {MAP_ORIGIN ? (
        <Card border radius={2} style={{ height: 340, overflow: 'hidden', position: 'relative' }}>
          <div ref={el} style={{ position: 'absolute', inset: 0 }} />
          {mapError && (
            <Card padding={4} tone="caution" style={{ position: 'absolute', inset: 0 }}>
              <Text size={1}>
                Nie udało się załadować mapy. Wpisz współrzędne ręcznie poniżej.
              </Text>
            </Card>
          )}
        </Card>
      ) : (
        <Card padding={3} tone="caution" border radius={2}>
          <Text size={1}>
            Mapa w panelu jest wyłączona (brak zmiennej SANITY_STUDIO_MAP_ORIGIN). Wpisz
            współrzędne ręcznie – np. skopiuj je z mapy w przeglądarce (prawy przycisk myszy).
          </Text>
        </Card>
      )}
      <Flex gap={3}>
        <Stack gap={2} style={{ flex: 1 }}>
          <Text size={1} weight="semibold">
            Szerokość geograficzna (lat)
          </Text>
          <TextInput
            value={latText}
            inputMode="decimal"
            onChange={(e) => setLatText(e.currentTarget.value)}
            onBlur={applyManual}
            placeholder="50.0614"
          />
        </Stack>
        <Stack gap={2} style={{ flex: 1 }}>
          <Text size={1} weight="semibold">
            Długość geograficzna (lng)
          </Text>
          <TextInput
            value={lngText}
            inputMode="decimal"
            onChange={(e) => setLngText(e.currentTarget.value)}
            onBlur={applyManual}
            placeholder="19.9385"
          />
        </Stack>
      </Flex>
      {outside && (
        <Text size={1} style={{ color: '#b3261e' }}>
          Ten punkt leży poza okolicą Krakowa. Sprawdź współrzędne.
        </Text>
      )}
    </div>
  )
}
