import { experience } from "../data/profile"
import useReveal from "../hooks/useReveal"
import Card from "./ui/Card"
import SectionHeading from "./ui/SectionHeading"
import StatusBadge from "./ui/StatusBadge"
import Tag from "./ui/Tag"

function SubProjectCard({ project }) {
  const ref = useReveal()

  return (
    <Card
      ref={ref}
      featured={project.featured}
      className={`reveal flex h-full flex-col ${project.featured ? "" : "sm:col-span-2"}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h4 className="font-display text-xl font-semibold text-ink">{project.title}</h4>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{project.summary}</p>
      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
        {project.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </div>
    </Card>
  )
}

export default function Experience() {
  const headingRef = useReveal()
  const featured = experience.subprojects.filter((p) => p.featured)
  const secondary = experience.subprojects.filter((p) => !p.featured)

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-20">
      <div ref={headingRef} className="reveal">
        <SectionHeading
          eyebrow="Experience"
          title={experience.roleTitle}
          description={`${experience.organization} · ${experience.dateRange}`}
        />
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">{experience.context}</p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {featured.map((project) => (
          <SubProjectCard key={project.id} project={project} />
        ))}
        {secondary.map((project) => (
          <SubProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
