import { useEffect, useRef, useState } from "react"
import { navLinks, person } from "../data/profile"
import useScrollSpy from "../hooks/useScrollSpy"
import Button from "./ui/Button"

const sectionIds = navLinks.map((link) => link.href.replace("#", ""))

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const panelRef = useRef(null)
  const toggleRef = useRef(null)
  const activeId = useScrollSpy(sectionIds)

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false)
        toggleRef.current?.focus()
        return
      }

      if (event.key !== "Tab" || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled])',
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    panelRef.current?.querySelector("a")?.focus()

    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface font-display text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent-dark"
          aria-label={`${person.name} — back to top`}
        >
          {person.initials}
        </a>

        <nav className="hidden md:block" aria-label="Primary">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "")
              const isActive = activeId === id
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive ? "bg-accent-soft text-accent-dark" : "text-ink-soft hover:text-ink"
                    }`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden md:block">
          <Button href={person.cvFile} download variant="secondary" className="!px-5 !py-2 text-sm">
            Download CV
          </Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
              <path d="M0 1H18M0 7H18M0 13H18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <div
          id="mobile-nav"
          ref={panelRef}
          className="border-t border-border bg-bg px-6 pb-6 pt-2 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "")
              const isActive = activeId === id
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block rounded-lg px-3 py-3 text-base font-medium ${
                      isActive ? "bg-accent-soft text-accent-dark" : "text-ink-soft hover:text-ink"
                    }`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <Button
            href={person.cvFile}
            download
            variant="secondary"
            className="mt-4 w-full"
            onClick={() => setIsOpen(false)}
          >
            Download CV
          </Button>
        </div>
      )}
    </header>
  )
}
