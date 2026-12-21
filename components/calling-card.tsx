import { ArrowUpRight } from 'lucide-react'

const highlights = ['Marine veteran', 'Banking experience', 'Pursuing a career in IT']

export function CallingCard() {
  return (
    <article className="boot glass-bevel relative flex w-full max-w-xl flex-col gap-8 overflow-hidden rounded-2xl border bg-card p-8 backdrop-blur-md md:p-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-foreground/10 to-transparent"
      />

      <header className="relative flex flex-col gap-4">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-accent">
          Cloud Computing Student
        </p>
        <h1 className="text-chrome font-display text-4xl leading-tight text-balance md:text-5xl">
          Davian L. Parrilla
        </h1>
      </header>

      <ul className="relative flex flex-col gap-3" aria-label="About Davian">
        {highlights.map((item) => (
          <li
            key={item}
            className="flex items-center gap-3 text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            <span
              aria-hidden="true"
              className="size-2 rotate-45 bg-accent shadow-[0_0_10px_var(--accent)]"
            />
            {item}
          </li>
        ))}
      </ul>

      <a
        href="https://linkedin.com/in/davianparrilla"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-between gap-4 rounded-xl border border-accent/40 bg-primary px-5 py-4 text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <span className="flex flex-col gap-1">
          <span className="font-display text-xs uppercase tracking-[0.2em]">
            Connect on LinkedIn
          </span>
          <span className="text-sm text-primary-foreground/80">
            linkedin.com/in/davianparrilla
          </span>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    </article>
  )
}
