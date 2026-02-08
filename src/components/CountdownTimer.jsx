import { RACE_DATE } from '../data/trainingPlan'
import { Timer } from 'lucide-react'

export default function CountdownTimer() {
  const now = new Date()
  const race = new Date(RACE_DATE + 'T07:00:00+08:00')
  const diff = race - now
  const days = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
  const isPast = diff <= 0

  return (
    <div className="flex items-center gap-3 p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-bg-card)' }}>
      <div className="p-3 rounded-xl" style={{ backgroundColor: isPast ? 'var(--color-accent-green)' : 'var(--color-accent-orange)', opacity: 0.15 }}>
        <Timer size={24} style={{ color: isPast ? 'var(--color-accent-green)' : 'var(--color-accent-orange)' }} />
      </div>
      <div>
        <div className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          {isPast ? 'Race Day Complete!' : 'Race Day'}
        </div>
        <div className="text-2xl font-bold" style={{ color: isPast ? 'var(--color-accent-green)' : 'var(--color-text-primary)' }}>
          {isPast ? 'Finished!' : `${days} day${days !== 1 ? 's' : ''} to go`}
        </div>
        <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
          April 25, 2026
        </div>
      </div>
    </div>
  )
}
