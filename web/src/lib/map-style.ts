import { layers, namedFlavor } from '@protomaps/basemaps'
import type { StyleSpecification } from 'maplibre-gl'

/** Kraków bounding box (lng/lat) – the PMTiles extract covers exactly this area. */
export const KRAKOW_BOUNDS: [[number, number], [number, number]] = [
  [19.79, 49.97],
  [20.22, 50.13],
]
export const KRAKOW_CENTER: [number, number] = [19.9385, 50.0614]

/** Muted light palette matching the site (cool plaster, teal accents). */
const flavor = {
  ...namedFlavor('light'),
  background: '#e7eef0',
  earth: '#e7eef0',
  buildings: '#d5e0e3',
  water: '#bcd7df',
  park_a: '#dbe6d9',
  park_b: '#dbe6d9',
}

/**
 * Self-hosted basemap: vector tiles from a single PMTiles file plus glyphs and sprites
 * served from the same origin – the page never contacts third parties for the map.
 * `origin` is the site origin, e.g. window.location.origin.
 */
/**
 * Where krakow.pmtiles is served from. Default: the site itself (/map/krakow.pmtiles).
 * On Cloudflare Pages (25 MiB per-file limit) set NEXT_PUBLIC_MAP_URL to the public R2 URL;
 * web/scripts/postbuild.mjs then drops the file from the build output.
 */
const TILES_URL = process.env.NEXT_PUBLIC_MAP_URL

export function buildMapStyle(origin: string): StyleSpecification {
  return {
    version: 8,
    glyphs: `${origin}/map/fonts/{fontstack}/{range}.pbf`,
    sprite: `${origin}/map/sprites/v4/light`,
    sources: {
      protomaps: {
        type: 'vector',
        url: `pmtiles://${TILES_URL || `${origin}/map/krakow.pmtiles`}`,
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
