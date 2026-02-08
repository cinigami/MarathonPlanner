import { X, MapPin, Clock, Zap, CheckCircle2, Circle } from 'lucide-react'

export default function WorkoutDetail({ workout, weekNum, dayIndex, progressData, onLog, onToggle, onClose }) {
  const isCompleted = progressData?.completed

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = new FormData(e.target)
    onLog(weekNum, dayIndex, {
      actualDistance: form.get('distance'),
      rpe: form.get('rpe'),
      kneePain: form.get('kneePain'),
      notes: form.get('notes'),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Modal */}
      <div
        className="relative w-full sm:max-w-md max-h-[85vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl p-5 animate-slide-up"
        style={{ backgroundColor: 'var(--color-bg-secondary)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-xs font-medium mb-1" style={{ color: 'var(--color-text-muted)' }}>
              Week {weekNum} — {workout.day}
            </div>
            <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
              {workout.type}
            </h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg" style={{ color: 'var(--color-text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Workout info */}
        <div className="flex gap-3 mb-4">
          {workout.distance > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm" style={{ backgroundColor: 'var(--color-border)' }}>
              <MapPin size={14} style={{ color: 'var(--color-accent-blue)' }} />
              <span>{workout.distance} km</span>
            </div>
          )}
          {workout.duration && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm" style={{ backgroundColor: 'var(--color-border)' }}>
              <Clock size={14} style={{ color: 'var(--color-accent-orange)' }} />
              <span>{workout.duration}</span>
            </div>
          )}
          {workout.zone && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm" style={{ backgroundColor: 'var(--color-border)' }}>
              <Zap size={14} style={{ color: 'var(--color-accent-yellow)' }} />
              <span>{workout.zone}</span>
            </div>
          )}
        </div>

        {/* Notes from plan */}
        {workout.notes && (
          <div className="p-3 rounded-xl mb-4 text-sm leading-relaxed" style={{ backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-text-secondary)' }}>
            {workout.notes}
          </div>
        )}

        {/* Complete toggle */}
        <button
          onClick={() => onToggle(weekNum, dayIndex)}
          className="w-full flex items-center gap-3 p-3 rounded-xl mb-4 transition-colors"
          style={{ backgroundColor: isCompleted ? 'rgba(34,197,94,0.1)' : 'var(--color-bg-primary)' }}
        >
          {isCompleted ? (
            <CheckCircle2 size={22} style={{ color: 'var(--color-accent-green)' }} />
          ) : (
            <Circle size={22} style={{ color: 'var(--color-border)' }} />
          )}
          <span className="font-medium" style={{ color: isCompleted ? 'var(--color-accent-green)' : 'var(--color-text-primary)' }}>
            {isCompleted ? 'Completed' : 'Mark as Complete'}
          </span>
        </button>

        {/* Logging form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="text-sm font-medium mb-2" style={{ color: 'var(--color-text-secondary)' }}>
            Log Your Workout
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs mb-1 block" style={{ color: 'var(--color-text-muted)' }}>Distance (km)</label>
              <input
                name="distance"
                type="number"
                step="0.1"
                min="0"
                defaultValue={progressData?.actualDistance || ''}
                placeholder={workout.distance > 0 ? String(workout.distance) : '—'}
                className="w-full p-2.5 rounded-lg text-sm outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--color-bg-primary)',
                  color: 'var(--color-text-primary)',
                  borderColor: 'var(--color-border)',
                  '--tw-ring-color': 'var(--color-accent-blue)',
                }}
              />
            </div>
            <div>
              <label className="text-xs mb-1 block" style={{ color: 'var(--color-text-muted)' }}>RPE (1-10)</label>
              <input
                name="rpe"
                type="number"
                min="1"
                max="10"
                defaultValue={progressData?.rpe || ''}
                placeholder="1-10"
                className="w-full p-2.5 rounded-lg text-sm outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--color-bg-primary)',
                  color: 'var(--color-text-primary)',
                  '--tw-ring-color': 'var(--color-accent-blue)',
                }}
              />
            </div>
            <div>
              <label className="text-xs mb-1 block" style={{ color: 'var(--color-accent-orange)' }}>Knee (0-10)</label>
              <input
                name="kneePain"
                type="number"
                min="0"
                max="10"
                defaultValue={progressData?.kneePain || ''}
                placeholder="0-10"
                className="w-full p-2.5 rounded-lg text-sm outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--color-bg-primary)',
                  color: 'var(--color-text-primary)',
                  '--tw-ring-color': 'var(--color-accent-orange)',
                }}
              />
            </div>
          </div>

          <div>
            <label className="text-xs mb-1 block" style={{ color: 'var(--color-text-muted)' }}>Notes</label>
            <textarea
              name="notes"
              rows={2}
              defaultValue={progressData?.notes || ''}
              placeholder="How did it feel?"
              className="w-full p-2.5 rounded-lg text-sm outline-none resize-none focus:ring-2"
              style={{
                backgroundColor: 'var(--color-bg-primary)',
                color: 'var(--color-text-primary)',
                '--tw-ring-color': 'var(--color-accent-blue)',
              }}
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--color-accent-blue)' }}
          >
            Save Log
          </button>
        </form>
      </div>
    </div>
  )
}
