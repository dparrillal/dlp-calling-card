'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

type GalleryItem = {
  label: string
  src: string
  alt: string
  focus: string
}

type ThumbnailGalleryProps = {
  items: GalleryItem[]
}

export function ThumbnailGallery({ items }: ThumbnailGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const current = items[index]

  const open = (nextIndex: number) => {
    setIndex(nextIndex)
    dialogRef.current?.showModal()
  }

  const step = (delta: number) => {
    setIndex((value) => (value + delta + items.length) % items.length)
  }

  const close = () => {
    const dialog = dialogRef.current
    if (!dialog?.open || dialog.dataset.closing !== undefined) return
    const panel = dialog.querySelector<HTMLElement>('.lightbox-panel')
    dialog.dataset.closing = ''
    const finish = () => {
      delete dialog.dataset.closing
      dialog.close()
    }
    if (!panel || panel.getAnimations().length === 0) {
      finish()
      return
    }
    panel.addEventListener('animationend', finish, { once: true })
  }

  const navButtonClass =
    'flex size-10 shrink-0 items-center justify-center border border-strip-foreground/40 bg-strip text-strip-foreground transition-colors hover:bg-strip-foreground hover:text-strip focus-visible:outline-2 focus-visible:outline-ring'

  return (
    <>
      <ul className="grid grid-cols-3 gap-2" aria-label="About Davian">
        {items.map((item, itemIndex) => (
          <li key={item.label} className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => open(itemIndex)}
              aria-label={`View full size: ${item.label}`}
              className="group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden border border-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 170px, 33vw"
                className={`object-cover transition-transform duration-300 group-hover:scale-105 ${item.focus}`}
              />
            </button>
            <span className="text-xs leading-snug text-foreground md:text-sm">{item.label}</span>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${current.label}, photo ${index + 1} of ${items.length}`}
        onCancel={(event) => {
          event.preventDefault()
          close()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            step(1)
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            step(-1)
          }
        }}
        className="lightbox m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-strip/85 backdrop:backdrop-blur-sm"
      >
        <figure className="lightbox-panel flex flex-col gap-2 p-4">
          <div className="flex items-center justify-between gap-4 bg-strip px-4 py-2 text-strip-foreground">
            <figcaption className="flex items-baseline gap-3 text-sm font-semibold tracking-tight">
              <span>{current.label}</span>
              <span className="font-display text-[0.65rem] font-normal uppercase text-strip-foreground/60">
                {`${index + 1} / ${items.length}`}
              </span>
            </figcaption>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="flex size-8 items-center justify-center border border-strip-foreground/40 transition-colors hover:bg-strip-foreground hover:text-strip focus-visible:outline-2 focus-visible:outline-ring"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <div className="relative flex items-center justify-center">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={2576}
              height={1449}
              sizes="90vw"
              className="photo-swap h-auto max-h-[80svh] w-auto max-w-[92vw] object-contain"
            />
            <div className="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className={`pointer-events-auto ${navButtonClass}`}
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className={`pointer-events-auto ${navButtonClass}`}
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>
        </figure>
      </dialog>
    </>
  )
}
