'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'

type ThumbnailLightboxProps = {
  label: string
  src: string
  alt: string
  focus: string
}

export function ThumbnailLightbox({ label, src, alt, focus }: ThumbnailLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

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

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`View full size: ${label}`}
        className="group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden border border-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 170px, 33vw"
          className={`object-cover transition-transform duration-300 group-hover:scale-105 ${focus}`}
        />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={label}
        onCancel={(event) => {
          event.preventDefault()
          close()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
        className="lightbox m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-strip/85 backdrop:backdrop-blur-sm"
      >
        <figure className="lightbox-panel flex flex-col gap-2 p-4">
          <div className="flex items-center justify-between gap-4 bg-strip px-4 py-2 text-strip-foreground">
            <figcaption className="text-sm font-semibold tracking-tight">{label}</figcaption>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="flex size-8 items-center justify-center border border-strip-foreground/40 transition-colors hover:bg-strip-foreground hover:text-strip focus-visible:outline-2 focus-visible:outline-ring"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
          <Image
            src={src}
            alt={alt}
            width={2576}
            height={1449}
            sizes="90vw"
            className="h-auto max-h-[80svh] w-auto max-w-[92vw] object-contain"
          />
        </figure>
      </dialog>
    </>
  )
}
