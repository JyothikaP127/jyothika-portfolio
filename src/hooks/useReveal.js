import { useEffect, useRef } from "react"

/**
 * Adds the `is-visible` class once an element scrolls into view, powering
 * the `.reveal` fade/slide-in defined in index.css. No-op behaviour is
 * handled purely in CSS via prefers-reduced-motion.
 */
export default function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return ref
}
