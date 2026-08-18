import { skillGroups } from "../data/profile"
import useReveal from "../hooks/useReveal"
import SectionHeading from "./ui/SectionHeading"
import Tag from "./ui/Tag"

export default function Skills() {
  const ref = useReveal()

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
      <div ref={ref} className="reveal">
        <SectionHeading eyebrow="Skills" title="Technical toolkit" />

        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-ink-faint">
                {group.category}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
