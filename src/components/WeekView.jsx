import { useState, useEffect } from 'react'
import { trainingWeeks } from '../data/trainingPlan'
import WeekCard from './WeekCard'

function getCurrentWeekIndex() {
  const today = new Date().toISOString().split('T')[0]
  const idx = trainingWeeks.findIndex(w => {
    const start = w.workouts[0]?.date
    const end = w.workouts[w.workouts.length - 1]?.date
    return today >= start && today <= end
  })
  return idx >= 0 ? idx : 0
}

export default function WeekView({ getWorkout, toggleComplete, onSelectWorkout }) {
  const [expandedWeek, setExpandedWeek] = useState(null)

  useEffect(() => {
    setExpandedWeek(getCurrentWeekIndex())
  }, [])

  return (
    <div className="space-y-3 pb-6">
      <h2 className="text-lg font-bold px-1" style={{ color: 'var(--color-text-primary)' }}>
        Training Plan
      </h2>
      <div className="text-xs px-1 mb-2" style={{ color: 'var(--color-text-muted)' }}>
        11 weeks · Feb 9 — Apr 25, 2026
      </div>
      {trainingWeeks.map((week, i) => (
        <WeekCard
          key={week.week}
          week={week}
          isExpanded={expandedWeek === i}
          onToggle={() => setExpandedWeek(expandedWeek === i ? null : i)}
          getWorkout={getWorkout}
          onToggleComplete={toggleComplete}
          onSelectWorkout={onSelectWorkout}
        />
      ))}
    </div>
  )
}
