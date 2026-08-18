import { activities } from "../data/profile"
import useReveal from "../hooks/useReveal"
import SectionHeading from "./ui/SectionHeading"

export default function Activities() {
  const ref = useReveal()

  return (
    <section id="beyond-the-code" className="mx-auto max-w-6xl px-6 py-20">
      <div ref={ref} className="reveal">
        <SectionHeading
          eyebrow="Beyond the Code"
          title="Leadership & involvement"
          description="Beyond technical work, I enjoy organizing events, collaborating with people, and contributing to the IISc community."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {activities.map((activity) => (
            <div key={`${activity.title}-${activity.org}`} className="rounded-xl border border-border px-5 py-4">
              <p className="text-sm font-semibold text-ink">{activity.title}</p>
              <p className="text-xs font-medium text-ink-faint">{activity.org}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{activity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
