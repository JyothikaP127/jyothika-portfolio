import { useState } from "react"
import { education } from "../data/profile"
import useReveal from "../hooks/useReveal"
import Card from "./ui/Card"
import SectionHeading from "./ui/SectionHeading"
import Tag from "./ui/Tag"

export default function Education() {
  const ref = useReveal()
  const [showCoursework, setShowCoursework] = useState(false)

  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-20">
      <div ref={ref} className="reveal">
        <SectionHeading eyebrow="Education" title="Academic background" />

        <Card featured className="mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-semibold text-ink">
              {education.primary.program}
            </h3>
            <span className="text-sm font-medium text-accent-dark">{education.primary.year}</span>
          </div>
          <p className="mt-1 text-sm text-ink-soft">{education.primary.institution}</p>
          <p className="mt-1 text-sm text-ink-faint">{education.primary.detail}</p>

          <button
            type="button"
            onClick={() => setShowCoursework((prev) => !prev)}
            aria-expanded={showCoursework}
            aria-controls="coursework-list"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-dark hover:underline"
          >
            {showCoursework ? "Hide relevant coursework" : "Show relevant coursework"}
            <svg
              width="10"
              height="6"
              viewBox="0 0 10 6"
              fill="none"
              aria-hidden="true"
              className={`transition-transform duration-200 ${showCoursework ? "rotate-180" : ""}`}
            >
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>

          {showCoursework && (
            <div id="coursework-list" className="mt-3 flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <Tag key={course}>{course}</Tag>
              ))}
            </div>
          )}
        </Card>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {education.secondary.map((school) => (
            <div key={school.institution} className="rounded-xl border border-border bg-surface px-5 py-4">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-ink">{school.level}</p>
                <span className="text-xs text-ink-faint">{school.year}</span>
              </div>
              <p className="mt-0.5 text-sm text-ink-soft">{school.institution}</p>
              <p className="text-xs text-ink-faint">{school.board}</p>
              <p className="mt-1 text-sm font-medium text-accent-dark">{school.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
