import { ChevronDown } from 'lucide-react'
import WorkoutCard from './WorkoutCard'
import ProgressBar from './ProgressBar'

export default function WeekCard({ week, isExpanded, onToggle, getWorkout, onToggleComplete, onSelectWorkout }) {
  const today = new Date().toISOString().split('T')[0]
  const weekStart = week.workouts[0]?.date
  const weekEnd = week.workouts[week.workouts.length - 1]?.date
  const isCurrent = today >= weekStart && today <= weekEnd
  const isPast = today > weekEnd

  // Count completed active workouts
  const activeWorkouts = week.workouts.filter(w => w.type !== 'Rest' && !w.type.includes('Rest & Celebrate'))
  let completedCount = 0
  activeWorkouts.forEach(w => {
    const idx = week.workouts.indexOf(w)
    if (getWorkout(week.week, idx)?.completed) completedCount++
  })

  return (
    <div
      className="rounded-2xl overflow-hidden animate-fade-in"
      style={{
        backgroundColor: 'var(--color-bg-card)',
        border: isCurrent ? `1px solid ${week.phaseColor}` : '1px solid var(--color-border)',
      }}
    >
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 p-4 text-left"
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0"
          style={{ backgroundColor: week.phaseColor, opacity: 0.85, color: '#fff' }}
        >
          {week.week}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              {week.name}
            </span>
            {isCurrent && (
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: week.phaseColor, color: '#fff' }}>
                CURRENT
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{week.dates}</span>
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>·</span>
            <span className="text-xs" style={{ color: week.phaseColor }}>{week.phase}</span>
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>·</span>
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{week.totalDistance} km</span>
          </div>
          {(isPast || completedCount > 0) && (
            <div className="mt-2">
              <ProgressBar
                value={completedCount}
                max={activeWorkouts.length}
                color={week.phaseColor}
                height={4}
              />
            </div>
          )}
        </div>
        <ChevronDown
          size={18}
          className="shrink-0 transition-transform"
          style={{
            color: 'var(--color-text-muted)',
            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>

      {/* Expanded workout list */}
      {isExpanded && (
        <div className="px-3 pb-3 space-y-0.5">
          {week.milestone && (
            <div className="mx-1 mb-2 p-2.5 rounded-lg text-xs" style={{ backgroundColor: 'rgba(234,179,8,0.1)', color: 'var(--color-accent-yellow)' }}>
              {week.milestone}
            </div>
          )}
          {week.workouts.map((workout, i) => (
            <WorkoutCard
              key={i}
              workout={workout}
              weekNum={week.week}
              dayIndex={i}
              progressData={getWorkout(week.week, i)}
              onToggle={() => onToggleComplete(week.week, i)}
              onClick={() => onSelectWorkout(week, workout, i)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
