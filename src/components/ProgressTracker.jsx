import { trainingWeeks, milestones } from '../data/trainingPlan'
import { Trophy, Target, TrendingUp } from 'lucide-react'
import ProgressBar from './ProgressBar'
import MileageChart from './MileageChart'

export default function ProgressTracker({ getWorkout, getOverallStats }) {
  const stats = getOverallStats(trainingWeeks)

  // Determine milestone completion based on week completion
  const getMilestoneStatus = (milestone) => {
    const week = trainingWeeks.find(w => w.week === milestone.week)
    if (!week) return false
    const activeWorkouts = week.workouts.filter(w => w.type !== 'Rest' && !w.type.includes('Rest & Celebrate'))
    return activeWorkouts.every((w) => {
      const idx = week.workouts.indexOf(w)
      return getWorkout(week.week, idx)?.completed
    })
  }

  return (
    <div className="space-y-4 pb-6">
      <h2 className="text-lg font-bold px-1" style={{ color: 'var(--color-text-primary)' }}>
        Progress
      </h2>

      {/* Stats cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-bg-card)' }}>
          <Target size={18} style={{ color: 'var(--color-accent-blue)' }} />
          <div className="text-2xl font-bold mt-2" style={{ color: 'var(--color-text-primary)' }}>
            {stats.completionPercent}%
          </div>
          <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            {stats.completedWorkouts}/{stats.totalWorkouts} workouts
          </div>
        </div>
        <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-bg-card)' }}>
          <TrendingUp size={18} style={{ color: 'var(--color-accent-green)' }} />
          <div className="text-2xl font-bold mt-2" style={{ color: 'var(--color-text-primary)' }}>
            {stats.totalActualKm} km
          </div>
          <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            of {stats.totalPlannedKm} km planned
          </div>
        </div>
      </div>

      {/* Overall progress */}
      <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-bg-card)' }}>
        <ProgressBar
          value={stats.completionPercent}
          max={100}
          color="var(--color-accent-blue)"
          height={10}
          label="Overall Completion"
        />
      </div>

      {/* Mileage chart */}
      <MileageChart getWorkout={getWorkout} />

      {/* Milestones */}
      <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-bg-card)' }}>
        <div className="flex items-center gap-2 mb-3">
          <Trophy size={16} style={{ color: 'var(--color-accent-yellow)' }} />
          <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>Milestones</h3>
        </div>
        <div className="space-y-2.5">
          {milestones.map(m => {
            const done = getMilestoneStatus(m)
            return (
              <div key={m.week} className="flex items-start gap-3">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold"
                  style={{
                    backgroundColor: done ? 'var(--color-accent-green)' : 'var(--color-border)',
                    color: done ? '#fff' : 'var(--color-text-muted)',
                  }}
                >
                  {done ? '✓' : m.week}
                </div>
                <div>
                  <div className="text-sm" style={{ color: done ? 'var(--color-accent-green)' : 'var(--color-text-primary)' }}>
                    {m.text}
                  </div>
                  <div className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>Week {m.week}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
