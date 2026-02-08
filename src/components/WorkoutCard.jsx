import { CheckCircle2, Circle, MapPin, Clock } from 'lucide-react'

export default function WorkoutCard({ workout, weekNum, dayIndex, progressData, onToggle, onClick }) {
  const isRest = workout.type === 'Rest' || workout.type.includes('Rest & Celebrate') || workout.type.includes('Rest or Gentle')
  const isCompleted = progressData?.completed
  const isRaceDay = workout.isRaceDay
  const today = new Date().toISOString().split('T')[0]
  const isToday = workout.date === today
  const isPast = workout.date < today

  return (
    <div
      className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors"
      style={{
        backgroundColor: isToday ? 'var(--color-bg-card-hover)' : 'transparent',
        borderLeft: isToday ? '3px solid var(--color-accent-blue)' : '3px solid transparent',
        opacity: isRest && !isRaceDay ? 0.5 : 1,
      }}
      onClick={() => !isRest && onClick?.()}
    >
      {/* Completion toggle */}
      {!isRest ? (
        <button
          onClick={(e) => { e.stopPropagation(); onToggle?.() }}
          className="shrink-0"
        >
          {isCompleted ? (
            <CheckCircle2 size={22} style={{ color: 'var(--color-accent-green)' }} />
          ) : (
            <Circle size={22} style={{ color: isPast ? 'var(--color-text-muted)' : 'var(--color-border)' }} />
          )}
        </button>
      ) : (
        <div className="w-[22px]" />
      )}

      {/* Day label */}
      <div className="w-10 shrink-0 text-xs font-medium" style={{ color: isToday ? 'var(--color-accent-blue)' : 'var(--color-text-muted)' }}>
        {workout.day}
      </div>

      {/* Workout info */}
      <div className="flex-1 min-w-0">
        <div
          className="text-sm font-medium truncate"
          style={{
            color: isRaceDay ? 'var(--color-phase-race)' : isCompleted ? 'var(--color-accent-green)' : 'var(--color-text-primary)',
            textDecoration: isCompleted ? 'line-through' : 'none',
            textDecorationColor: 'var(--color-text-muted)',
          }}
        >
          {workout.type}
        </div>
        {!isRest && (
          <div className="flex items-center gap-3 mt-0.5">
            {workout.distance > 0 && (
              <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                <MapPin size={11} /> {workout.distance} km
              </span>
            )}
            {workout.duration && (
              <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                <Clock size={11} /> {workout.duration}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Zone badge */}
      {workout.zone && !isRest && (
        <span
          className="text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0"
          style={{ backgroundColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}
        >
          {workout.zone}
        </span>
      )}
    </div>
  )
}
