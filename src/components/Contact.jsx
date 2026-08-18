import { useState } from "react"
import { contact, person } from "../data/profile"
import useReveal from "../hooks/useReveal"
import Button from "./ui/Button"
import SectionHeading from "./ui/SectionHeading"

export default function Contact() {
  const ref = useReveal()
  const [copied, setCopied] = useState(false)

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable — the email is still visible and selectable.
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
      <div ref={ref} className="reveal rounded-3xl border border-border bg-surface px-6 py-14 text-center sm:px-14">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          description="I'm always open to interesting projects, research collaborations, and conversations about technology."
        />

        <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button href={`mailto:${contact.email}`}>{contact.email}</Button>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="rounded-full border border-border px-4 py-3 text-sm font-semibold text-ink-soft transition-colors hover:border-accent hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {copied ? "Copied!" : "Copy email"}
            </button>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Button
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              aria-label={`${person.name} on LinkedIn (opens in a new tab)`}
            >
              LinkedIn
            </Button>
            <Button
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              aria-label={`${person.name} on GitHub (opens in a new tab)`}
            >
              GitHub
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
