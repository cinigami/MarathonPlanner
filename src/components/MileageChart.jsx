import { trainingWeeks } from '../data/trainingPlan'

export default function MileageChart({ getWorkout }) {
  const maxDistance = Math.max(...trainingWeeks.map(w => w.totalDistance))

  const weekData = trainingWeeks.map(week => {
    let actualKm = 0
    week.workouts.forEach((workout, i) => {
      if (workout.type === 'Rest' || workout.type.includes('Rest & Celebrate')) return
      const data = getWorkout(week.week, i)
      if (data?.completed) {
        actualKm += parseFloat(data.actualDistance) || workout.distance
      }
    })
    return { week: week.week, planned: week.totalDistance, actual: Math.round(actualKm * 10) / 10, color: week.phaseColor }
  })

  return (
    <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-bg-card)' }}>
      <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
        Weekly Mileage
      </h3>
      <div className="flex items-center gap-4 text-[10px] mb-4" style={{ color: 'var(--color-text-muted)' }}>
        <span className="flex items-center gap-1">
          <span className="inline-block w-3 h-2 rounded-sm opacity-30" style={{ backgroundColor: 'var(--color-text-secondary)' }} />
          Planned
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-3 h-2 rounded-sm" style={{ backgroundColor: 'var(--color-accent-green)' }} />
          Actual
        </span>
      </div>

      <div className="flex items-end gap-1.5" style={{ height: 140 }}>
        {weekData.map(d => {
          const plannedH = (d.planned / maxDistance) * 120
          const actualH = (d.actual / maxDistance) * 120
          return (
            <div key={d.week} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex items-end gap-0.5" style={{ height: 120 }}>
                {/* Planned bar */}
                <div
                  className="flex-1 rounded-t"
                  style={{ height: plannedH, backgroundColor: d.color, opacity: 0.2 }}
                />
                {/* Actual bar */}
                <div
                  className="flex-1 rounded-t animate-progress"
                  style={{ height: Math.max(actualH, 0), backgroundColor: d.actual > 0 ? 'var(--color-accent-green)' : 'transparent' }}
                />
              </div>
              <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>W{d.week}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
