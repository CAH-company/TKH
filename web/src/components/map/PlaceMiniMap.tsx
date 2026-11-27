'use client'

import dynamic from 'next/dynamic'

/** Small non-interactive map with one pin, loaded only in the browser (decorative). */
export const PlaceMiniMap = dynamic(() => import('./PlaceMiniMapImpl'), {
  ssr: false,
  loading: () => <div aria-hidden className="h-full w-full bg-paper-2" />,
})
