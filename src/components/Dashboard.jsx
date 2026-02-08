import { trainingWeeks } from '../data/trainingPlan'
import { Play, Calendar } from 'lucide-react'
import CountdownTimer from './CountdownTimer'
import ProgressBar from './ProgressBar'

function getCurrentWeek() {
  const today = new Date().toISOString().split('T')[0]
  return trainingWeeks.find(w => {
    const start = w.workouts[0]?.date
    const end = w.workouts[w.workouts.length - 1]?.date
    return today >= start && today <= end
  }) || trainingWeeks[0]
}

function getNextWorkout(currentWeek) {
  const today = new Date().toISOString().split('T')[0]
  // Find next non-rest workout from today onwards
  for (const week of trainingWeeks) {
    for (const workout of week.workouts) {
      if (workout.date >= today && workout.type !== 'Rest' && !workout.type.includes('Rest & Celebrate')) {
        return { workout, week }
      }
    }
  }
  return null
}

export default function Dashboard({ getWorkout, getOverallStats, onNavigate }) {
  const currentWeek = getCurrentWeek()
  const next = getNextWorkout(currentWeek)
  const stats = getOverallStats(trainingWeeks)

  const today = new Date().toISOString().split('T')[0]
  const currentWeekNum = currentWeek.week
  const weekProgress = (() => {
    const active = currentWeek.workouts.filter(w => w.type !== 'Rest' && !w.type.includes('Rest & Celebrate'))
    let done = 0
    active.forEach(w => {
      const idx = currentWeek.workouts.indexOf(w)
      if (getWorkout(currentWeek.week, idx)?.completed) done++
    })
    return { done, total: active.length }
  })()

  return (
    <div className="space-y-4 pb-6">
      {/* Greeting */}
      <div className="px-1">
        <h1 className="text-xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
          10K Knee Recovery
        </h1>
        <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
          {new Date().toLocaleDateString('en-MY', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Countdown */}
      <CountdownTimer />

      {/* Current week */}
      <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-bg-card)' }}>
        <div className="flex items-center gap-2 mb-2">
          <Calendar size={16} style={{ color: currentWeek.phaseColor }} />
          <span className="text-xs font-medium" style={{ color: currentWeek.phaseColor }}>
            {currentWeek.phase}
          </span>
        </div>
        <div className="text-base font-semibold" style={{ color: 'var(--color-text-primary)' }}>
          Week {currentWeekNum}: {currentWeek.name}
        </div>
        <div className="text-xs mt-0.5 mb-3" style={{ color: 'var(--color-text-muted)' }}>
          {currentWeek.dates} · {currentWeek.totalDistance} km planned
        </div>
        <ProgressBar
          value={weekProgress.done}
          max={weekProgress.total}
          color={currentWeek.phaseColor}
          height={6}
          label={`${weekProgress.done}/${weekProgress.total} workouts done`}
        />
      </div>

      {/* Next workout */}
      {next && (
        <button
          className="w-full p-4 rounded-2xl text-left transition-colors"
          style={{ backgroundColor: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}
          onClick={() => onNavigate('plan')}
        >
          <div className="flex items-center gap-2 mb-1">
            <Play size={14} style={{ color: 'var(--color-accent-green)' }} fill="var(--color-accent-green)" />
            <span className="text-xs font-medium" style={{ color: 'var(--color-accent-green)' }}>
              Next Workout
            </span>
          </div>
          <div className="text-base font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            {next.workout.type}
          </div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
            {next.workout.day} · {next.workout.distance > 0 ? `${next.workout.distance} km` : ''} {next.workout.duration ? `· ${next.workout.duration}` : ''} {next.workout.zone ? `· ${next.workout.zone}` : ''}
          </div>
          {next.workout.notes && (
            <div className="text-xs mt-2 leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              {next.workout.notes}
            </div>
          )}
        </button>
      )}

      {/* Overall progress */}
      <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-bg-card)' }}>
        <div className="text-sm font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
          Overall Progress
        </div>
        <ProgressBar
          value={stats.completionPercent}
          max={100}
          color="var(--color-accent-blue)"
          height={8}
          label={`${stats.totalActualKm} km of ${stats.totalPlannedKm} km`}
        />
        <div className="flex justify-between mt-3 text-xs" style={{ color: 'var(--color-text-muted)' }}>
          <span>{stats.completedWorkouts} workouts done</span>
          <span>Week {currentWeekNum} of 11</span>
        </div>
      </div>
    </div>
  )
}
