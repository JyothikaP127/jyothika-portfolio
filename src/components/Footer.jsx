import { contact, person } from "../data/profile"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-sm text-ink-faint sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-semibold text-ink">{person.name}</p>
          <p>{person.role}, {person.institution}</p>
        </div>

        <div className="flex items-center gap-4">
          <a href={`mailto:${contact.email}`} className="hover:text-accent-dark">
            Email
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent-dark"
          >
            LinkedIn
          </a>
          <a href={contact.github} target="_blank" rel="noreferrer" className="hover:text-accent-dark">
            GitHub
          </a>
          <a href="#top" className="hover:text-accent-dark">
            Back to top
          </a>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-ink-faint">
        © {year} {person.name}. Built with React, Vite, and Tailwind CSS.
      </p>
    </footer>
  )
}
