import Image from 'next/image'
import { CallingCard } from '@/components/calling-card'

export default function Page() {
  return (
    <main className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-16">
      <Image
        src="/images/towers.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden="true"
        className="-z-10 absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30"
      />
      <div aria-hidden="true" className="cover-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0 -z-10" />

      <CallingCard />

      <p className="boot mt-10 font-display text-[0.7rem] uppercase tracking-[0.4em] text-muted-foreground [animation-delay:400ms]">
        Press start
      </p>
    </main>
  )
}
