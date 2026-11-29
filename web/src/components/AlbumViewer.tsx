'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu'
import type { GalleryPhoto } from '@/lib/types'
import { SanityImg } from './SanityImg'

/**
 * Photo grid that keeps each picture in its own proportions and opens a full-size
 * viewer in a native <dialog> (focus trap, Esc to close and focus return come for free).
 */
export function AlbumViewer({ photos, albumTitle }: { photos: GalleryPhoto[]; albumTitle: string }) {
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const open = index !== null

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  const step = useCallback(
    (by: number) => setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length)),
    [photos.length],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, step])

  const current = index === null ? null : photos[index]
  const altOf = (p: GalleryPhoto) => p.alt || p.caption || albumTitle

  return (
    <>
      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {photos.map((p, i) => (
          <li key={p._key} className="mb-5 break-inside-avoid">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-sm bg-paper-2"
            >
              <SanityImg
                image={{ ...p, alt: altOf(p) }}
                width={720}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <span className="sr-only">Powiększ zdjęcie: {altOf(p)}</span>
            </button>
            {p.caption && <p className="mt-2 text-base text-stone">{p.caption}</p>}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`Zdjęcia: ${albumTitle}`}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialog.current && setIndex(null)}
        className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink/95"
      >
        {current && (
          <div className="relative flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-10">
            <SanityImg
              image={{ ...current, alt: altOf(current) }}
              width={1800}
              sizes="100vw"
              className="max-h-[78vh] w-auto max-w-full rounded-sm object-contain"
            />
            <p className="max-w-3xl text-center text-white">
              {current.caption && <span className="block text-lg">{current.caption}</span>}
              <span className="text-base text-white/70">
                {(index ?? 0) + 1} z {photos.length}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setIndex(null)}
              aria-label="Zamknij podgląd"
              className="viewer-btn absolute right-3 top-3 sm:right-6 sm:top-6"
            >
              <LuX aria-hidden className="h-6 w-6" />
            </button>
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Poprzednie zdjęcie"
                  className="viewer-btn absolute left-3 top-1/2 -translate-y-1/2 sm:left-6"
                >
                  <LuChevronLeft aria-hidden className="h-7 w-7" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Następne zdjęcie"
                  className="viewer-btn absolute right-3 top-1/2 -translate-y-1/2 sm:right-6"
                >
                  <LuChevronRight aria-hidden className="h-7 w-7" />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  )
}
