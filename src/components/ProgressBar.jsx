export default function ProgressBar({ value, max = 100, color = 'var(--color-accent-blue)', height = 8, label }) {
  const percent = max > 0 ? Math.min((value / max) * 100, 100) : 0

  return (
    <div>
      {label && (
        <div className="flex justify-between text-sm mb-1">
          <span className="text-[var(--color-text-secondary)]">{label}</span>
          <span className="text-[var(--color-text-primary)] font-medium">{Math.round(percent)}%</span>
        </div>
      )}
      <div
        className="rounded-full overflow-hidden"
        style={{ height, backgroundColor: 'var(--color-border)' }}
      >
        <div
          className="rounded-full animate-progress"
          style={{ width: `${percent}%`, height: '100%', backgroundColor: color }}
        />
      </div>
    </div>
  )
}
