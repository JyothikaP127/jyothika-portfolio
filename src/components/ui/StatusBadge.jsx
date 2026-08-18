export default function StatusBadge({ status }) {
  const isInProgress = status === "in-progress"

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
        isInProgress
          ? "border-amber-300 bg-amber-50 text-amber-700"
          : "border-emerald-300 bg-emerald-50 text-emerald-700"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${isInProgress ? "bg-amber-500" : "bg-emerald-500"}`}
        aria-hidden="true"
      />
      {isInProgress ? "In Progress" : "Completed"}
    </span>
  )
}
