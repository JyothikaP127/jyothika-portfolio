export default function Tag({ children, tone = "default" }) {
  const tones = {
    default: "bg-surface border-border text-ink-soft",
    accent: "bg-accent-soft border-accent/20 text-accent-dark",
  }

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  )
}
