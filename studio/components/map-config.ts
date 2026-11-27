/** Rough check that a point lies near Kraków (used for validation and the initial map view). */
export const isNearKrakow = (lat: number, lng: number) =>
  lat >= 49.9 && lat <= 50.2 && lng >= 19.7 && lng <= 20.3

export const KRAKOW_CENTER: [number, number] = [19.9385, 50.0614]

/**
 * Public site origin that serves /map/krakow.pmtiles, /map/fonts and /map/sprites.
 * Set SANITY_STUDIO_MAP_ORIGIN (e.g. https://www.tmhzk.krakow.pl). The site must send
 * CORS headers for /map/* (already configured in web/vercel.json and web/public/_headers).
 */
export const MAP_ORIGIN = (process.env.SANITY_STUDIO_MAP_ORIGIN ?? '').replace(/\/$/, '')
