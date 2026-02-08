import { useState } from 'react'
import { LayoutDashboard, Calendar, BarChart3, BookOpen } from 'lucide-react'
import { useProgress } from './hooks/useProgress'
import Dashboard from './components/Dashboard'
import WeekView from './components/WeekView'
import WorkoutDetail from './components/WorkoutDetail'
import ProgressTracker from './components/ProgressTracker'
import GuideSection from './components/GuideSection'

const navItems = [
  { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
  { id: 'plan', label: 'Plan', icon: Calendar },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
  { id: 'guide', label: 'Guide', icon: BookOpen },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [selectedWorkout, setSelectedWorkout] = useState(null)
  const { getWorkout, logWorkout, toggleComplete, getOverallStats } = useProgress()

  const handleSelectWorkout = (week, workout, dayIndex) => {
    setSelectedWorkout({ week, workout, dayIndex })
  }

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      {/* Content area */}
      <main className="flex-1 overflow-y-auto px-4 pt-4 pb-20">
        <div className="max-w-lg mx-auto">
          {activeTab === 'dashboard' && (
            <Dashboard
              getWorkout={getWorkout}
              getOverallStats={getOverallStats}
              onNavigate={setActiveTab}
            />
          )}
          {activeTab === 'plan' && (
            <WeekView
              getWorkout={getWorkout}
              toggleComplete={toggleComplete}
              onSelectWorkout={handleSelectWorkout}
            />
          )}
          {activeTab === 'progress' && (
            <ProgressTracker
              getWorkout={getWorkout}
              getOverallStats={getOverallStats}
            />
          )}
          {activeTab === 'guide' && (
            <GuideSection />
          )}
        </div>
      </main>

      {/* Bottom navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 flex items-center justify-around py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
        style={{
          backgroundColor: 'var(--color-bg-secondary)',
          borderTop: '1px solid var(--color-border)',
        }}
      >
        {navItems.map(item => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-colors"
            >
              <Icon
                size={20}
                style={{ color: isActive ? 'var(--color-accent-blue)' : 'var(--color-text-muted)' }}
              />
              <span
                className="text-[10px] font-medium"
                style={{ color: isActive ? 'var(--color-accent-blue)' : 'var(--color-text-muted)' }}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </nav>

      {/* Workout detail modal */}
      {selectedWorkout && (
        <WorkoutDetail
          workout={selectedWorkout.workout}
          weekNum={selectedWorkout.week.week}
          dayIndex={selectedWorkout.dayIndex}
          progressData={getWorkout(selectedWorkout.week.week, selectedWorkout.dayIndex)}
          onLog={(w, d, data) => {
            logWorkout(w, d, data)
            setSelectedWorkout(null)
          }}
          onToggle={toggleComplete}
          onClose={() => setSelectedWorkout(null)}
        />
      )}
    </div>
  )
}
