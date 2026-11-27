import { lazy, Suspense, type ComponentType } from 'react'
import { Text } from '@sanity/ui'
import type { ObjectInputProps } from 'sanity'

// maplibre-gl touches browser-only APIs at import time, which breaks schema extraction
// during `sanity deploy` (Node). Load the real input lazily, only in the browser.
const Impl = lazy(() => import('./GeopointInputImpl')) as unknown as ComponentType<ObjectInputProps>

export function GeopointInput(props: ObjectInputProps) {
  return (
    <Suspense fallback={<Text size={1}>Ładowanie mapy…</Text>}>
      <Impl {...props} />
    </Suspense>
  )
}
