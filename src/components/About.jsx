import { person } from "../data/profile"
import useReveal from "../hooks/useReveal"
import SectionHeading from "./ui/SectionHeading"

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20">
      <div ref={ref} className="reveal grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
        <SectionHeading eyebrow="About" title="Who I am" />
        <div className="space-y-4 text-base leading-relaxed text-ink-soft sm:text-lg">
          {person.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
