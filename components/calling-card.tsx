import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const highlights = [
  {
    label: 'Marine veteran',
    src: '/images/squad.jpeg',
    alt: 'Game-style render of a Marine squad standing beside a Humvee',
    focus: 'object-[65%_40%]',
  },
  {
    label: 'Banking experience',
    src: '/images/finance.jpeg',
    alt: 'Curving teal glass skyscraper in a financial district',
    focus: 'object-[50%_45%]',
  },
  {
    label: 'Pursuing a career in IT',
    src: '/images/student.jpeg',
    alt: 'Game-style render of a developer working at a terminal in a server room',
    focus: 'object-[60%_40%]',
  },
]

function TopStrip() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-between gap-4 bg-strip px-5 py-3 text-strip-foreground md:px-10"
    >
      <span className="font-sans text-lg font-semibold tracking-tight md:text-2xl">
        Calling Card<sup className="ml-0.5 text-[0.55em] font-normal">2</sup>
      </span>
      <span className="flex items-stretch border border-strip-foreground/70 font-display text-[0.6rem] uppercase leading-none">
        <span className="px-2 py-1">NTSC</span>
        <span className="border-l border-strip-foreground/70 px-2 py-1">U</span>
      </span>
    </div>
  )
}

export function CallingCard() {
  return (
    <article className="relative flex min-h-svh flex-col overflow-hidden bg-background text-foreground">
      <TopStrip />

      <div className="relative isolate flex flex-1 flex-col justify-between gap-10 px-5 pt-6 pb-6 md:px-10 md:pt-8">
        <Image
          src="/images/ribbons.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[20%_0%]"
        />
        <div
          aria-hidden="true"
          className="-z-10 absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent md:bg-gradient-to-tl md:via-background/30"
        />

        <header className="boot flex flex-col gap-1">
          <p className="text-balance font-sans text-2xl font-bold tracking-tight md:text-3xl">
            Cloud Computing Student.
          </p>
        </header>

        <section
          aria-labelledby="name"
          className="boot flex flex-col gap-5 self-end md:max-w-lg [animation-delay:300ms]"
        >
          <div className="flex flex-col">
            <h1
              id="name"
              className="text-balance font-sans text-5xl font-bold leading-none tracking-tighter md:text-7xl"
            >
              davian l. parrilla
              <span aria-hidden="true" className="text-accent">
                .
              </span>
            </h1>
          </div>

          <ul className="grid grid-cols-3 gap-2" aria-label="About Davian">
            {highlights.map((item) => (
              <li key={item.label} className="flex flex-col gap-1.5">
                <div className="relative aspect-[16/9] overflow-hidden border border-foreground/10">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 170px, 33vw"
                    className={`object-cover ${item.focus}`}
                  />
                </div>
                <span className="text-xs leading-snug text-foreground md:text-sm">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>

          <a
            href="https://linkedin.com/in/davianparrilla"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 bg-foreground px-5 py-4 text-background transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <span className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold tracking-tight">Connect on LinkedIn</span>
              <span className="text-xs text-background/75">linkedin.com/in/davianparrilla</span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </section>

        <footer className="text-xs leading-tight text-muted-foreground">
          <p>{'© 2026 Davian L. Parrilla'}</p>
        </footer>
      </div>
    </article>
  )
}
