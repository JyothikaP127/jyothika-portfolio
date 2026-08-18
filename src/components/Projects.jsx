import { projects } from "../data/profile"
import useReveal from "../hooks/useReveal"
import Card from "./ui/Card"
import SectionHeading from "./ui/SectionHeading"
import Tag from "./ui/Tag"

function ProjectCard({ project }) {
  const ref = useReveal()

  return (
    <Card ref={ref} featured={project.featured} className="reveal flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-2">
        <Tag tone="accent">{project.type}</Tag>
        <span className="text-xs font-medium text-ink-faint">{project.dateRange}</span>
      </div>

      <h3 className="mt-4 font-display text-2xl font-semibold text-ink">{project.title}</h3>

      {project.supervisor && (
        <p className="mt-1 text-sm text-ink-faint">Supervisor: {project.supervisor}</p>
      )}

      <p className="mt-4 text-sm font-medium text-ink">{project.problem}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.approach}</p>

      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
        {project.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {project.tech.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
      )}
    </Card>
  )
}

export default function Projects() {
  const headingRef = useReveal()

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <div ref={headingRef} className="reveal">
        <SectionHeading
          eyebrow="Projects"
          title="Independent & research work"
          description="Self-directed work outside the internship — implementing research methods from scratch and studying digital privacy."
        />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
