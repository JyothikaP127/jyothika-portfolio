import { forwardRef } from "react"

const Card = forwardRef(function Card(
  { children, featured = false, className = "", as: Component = "div", ...rest },
  ref,
) {
  return (
    <Component
      ref={ref}
      className={`rounded-2xl border bg-surface p-6 sm:p-8 transition-shadow duration-300 hover:shadow-md ${
        featured ? "border-accent/25 shadow-sm" : "border-border"
      } ${className}`}
      {...rest}
    >
      {children}
    </Component>
  )
})

export default Card
