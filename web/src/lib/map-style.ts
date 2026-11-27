import { layers, namedFlavor } from '@protomaps/basemaps'
import type { StyleSpecification } from 'maplibre-gl'

/** Kraków bounding box (lng/lat) – the PMTiles extract covers exactly this area. */
export const KRAKOW_BOUNDS: [[number, number], [number, number]] = [
  [19.79, 49.97],
  [20.22, 50.13],
]
export const KRAKOW_CENTER: [number, number] = [19.9385, 50.0614]

/** Muted light palette matching the site (beige paper, brick accents). */
const flavor = {
  ...namedFlavor('light'),
  background: '#f2ede4',
  earth: '#f2ede4',
  buildings: '#e4d9c9',
  water: '#cddbdf',
  park_a: '#e2e5d0',
  park_b: '#e2e5d0',
}

/**
 * Self-hosted basemap: vector tiles from a single PMTiles file plus glyphs and sprites
 * served from the same origin – the page never contacts third parties for the map.
 * `origin` is the site origin, e.g. window.location.origin.
 */
export function buildMapStyle(origin: string): StyleSpecification {
  return {
    version: 8,
    glyphs: `${origin}/map/fonts/{fontstack}/{range}.pbf`,
    sprite: `${origin}/map/sprites/v4/light`,
    sources: {
      protomaps: {
        type: 'vector',
        url: `pmtiles://${origin}/map/krakow.pmtiles`,
        attribution:
          '<a href="https://openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© współtwórcy OpenStreetMap</a> · <a href="https://protomaps.com" target="_blank" rel="noopener noreferrer">Protomaps</a>',
      },
    },
    layers: layers('protomaps', flavor, { lang: 'pl' }),
  } as StyleSpecification
}

/** Polish UI strings for MapLibre controls. */
export const MAP_LOCALE: Record<string, string> = {
  'AttributionControl.ToggleAttribution': 'Pokaż lub ukryj informacje o źródłach mapy',
  'AttributionControl.MapFeedback': 'Opinia o mapie',
  'FullscreenControl.Enter': 'Pełny ekran',
  'FullscreenControl.Exit': 'Zamknij pełny ekran',
  'NavigationControl.ZoomIn': 'Przybliż',
  'NavigationControl.ZoomOut': 'Oddal',
  'NavigationControl.ResetBearing': 'Ustaw północ u góry',
  'CooperativeGesturesHandler.WindowsHelpText': 'Użyj Ctrl + przewijanie, aby powiększać mapę',
  'CooperativeGesturesHandler.MacHelpText': 'Użyj ⌘ + przewijanie, aby powiększać mapę',
  'CooperativeGesturesHandler.MobileHelpText': 'Użyj dwóch palców, aby przesuwać mapę',
}
