import { person } from "../data/profile"
import Button from "./ui/Button"

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pt-24">
      <div className="grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-accent">
            {person.role} · {person.institution}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            {person.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            {person.heroTagline}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#experience">View Work</Button>
            <Button href={person.cvFile} download variant="secondary">
              Download CV
            </Button>
          </div>
        </div>

        <div className="mx-auto w-56 sm:w-64 md:w-full md:max-w-xs">
          <div className="aspect-square overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
            <img
              src={person.photo}
              alt={`Portrait of ${person.name}`}
              className="h-full w-full object-cover"
              width={480}
              height={480}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
