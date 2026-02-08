import { useState, useCallback } from 'react'

const STORAGE_KEY = 'walk-to-10k-progress'

function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : {}
  } catch {
    return {}
  }
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch { /* quota exceeded, silently fail */ }
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress)

  const getWorkoutKey = (weekNum, dayIndex) => `w${weekNum}-d${dayIndex}`

  const getWorkout = useCallback((weekNum, dayIndex) => {
    const key = getWorkoutKey(weekNum, dayIndex)
    return progress[key] || { completed: false, actualDistance: '', rpe: '', notes: '' }
  }, [progress])

  const logWorkout = useCallback((weekNum, dayIndex, data) => {
    const key = getWorkoutKey(weekNum, dayIndex)
    const updated = { ...progress, [key]: { ...progress[key], ...data } }
    setProgress(updated)
    saveProgress(updated)
  }, [progress])

  const toggleComplete = useCallback((weekNum, dayIndex) => {
    const key = getWorkoutKey(weekNum, dayIndex)
    const current = progress[key] || {}
    const updated = { ...progress, [key]: { ...current, completed: !current.completed } }
    setProgress(updated)
    saveProgress(updated)
  }, [progress])

  const getWeekStats = useCallback((weekNum, workouts) => {
    let completed = 0
    let totalActual = 0
    const activeWorkouts = workouts.filter(w => w.type !== 'Rest' && !w.type.includes('Rest'))
    activeWorkouts.forEach((_, i) => {
      const realIndex = workouts.indexOf(activeWorkouts[i])
      const data = getWorkout(weekNum, realIndex)
      if (data.completed) {
        completed++
        totalActual += parseFloat(data.actualDistance) || activeWorkouts[i].distance
      }
    })
    return { completed, total: activeWorkouts.length, actualDistance: totalActual }
  }, [getWorkout])

  const getOverallStats = useCallback((trainingWeeks) => {
    let totalCompleted = 0
    let totalWorkouts = 0
    let totalPlannedKm = 0
    let totalActualKm = 0

    trainingWeeks.forEach(week => {
      week.workouts.forEach((workout, dayIndex) => {
        if (workout.type === 'Rest' || workout.type.includes('Rest & Celebrate')) return
        totalWorkouts++
        totalPlannedKm += workout.distance
        const data = getWorkout(week.week, dayIndex)
        if (data.completed) {
          totalCompleted++
          totalActualKm += parseFloat(data.actualDistance) || workout.distance
        }
      })
    })

    return {
      completedWorkouts: totalCompleted,
      totalWorkouts,
      completionPercent: totalWorkouts > 0 ? Math.round((totalCompleted / totalWorkouts) * 100) : 0,
      totalPlannedKm,
      totalActualKm: Math.round(totalActualKm * 10) / 10,
    }
  }, [getWorkout])

  return { getWorkout, logWorkout, toggleComplete, getWeekStats, getOverallStats }
}
