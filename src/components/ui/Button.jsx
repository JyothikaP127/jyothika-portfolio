export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
  const variants = {
    primary: "bg-ink text-bg hover:bg-accent-dark",
    secondary: "border border-border bg-surface text-ink hover:border-accent hover:text-accent-dark",
  }

  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  )
}
