import { useState } from 'react'
import { Gauge, Flame, Dumbbell, Thermometer, Flag, AlertTriangle, ClipboardList, ShieldAlert } from 'lucide-react'
import {
  paceZones, rpeScale, kneePainScale, warmUpRoutine, coolDownStretches,
  strengthCircuit, heatTips, raceDayStrategy, commonMistakes, raceWeekChecklist,
} from '../data/guideContent'
import { kneeRules } from '../data/trainingPlan'

const tabs = [
  { id: 'knee', label: 'Knee', icon: ShieldAlert },
  { id: 'pace', label: 'Pace', icon: Gauge },
  { id: 'warmup', label: 'Warm-Up', icon: Flame },
  { id: 'strength', label: 'Strength', icon: Dumbbell },
  { id: 'heat', label: 'Heat', icon: Thermometer },
  { id: 'race', label: 'Race Day', icon: Flag },
  { id: 'mistakes', label: 'Mistakes', icon: AlertTriangle },
  { id: 'checklist', label: 'Checklist', icon: ClipboardList },
]

function Card({ children }) {
  return (
    <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-bg-card)' }}>
      {children}
    </div>
  )
}

function SectionTitle({ children }) {
  return <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-primary)' }}>{children}</h3>
}

const zoneColors = {
  'Walk': 'var(--color-accent-green)',
  'Z1': 'var(--color-accent-blue)',
  'Z2': 'var(--color-accent-blue)',
  'Z3': 'var(--color-accent-orange)',
  'RP': 'var(--color-accent-red)',
}

function KneeTab() {
  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle>Knee Injury Ground Rules</SectionTitle>
        <div className="space-y-2.5">
          {kneeRules.map((rule, i) => (
            <div key={i} className="flex items-start gap-3">
              <span
                className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                style={{ backgroundColor: 'var(--color-accent-red)', color: '#fff' }}
              >
                {i + 1}
              </span>
              <div className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{rule}</div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <SectionTitle>Knee Pain Scale (0-10)</SectionTitle>
        <div className="space-y-2">
          {kneePainScale.map((item, i) => {
            const colors = ['var(--color-accent-green)', 'var(--color-accent-green)', 'var(--color-accent-yellow)', 'var(--color-accent-orange)', 'var(--color-accent-red)']
            return (
              <div key={i} className="flex items-center gap-3">
                <span className="text-sm font-bold w-8" style={{ color: colors[i] }}>{item.level}</span>
                <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{item.description}</span>
              </div>
            )
          })}
        </div>
        <div className="mt-3 p-2.5 rounded-lg text-xs" style={{ backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-accent-red)' }}>
          Log knee pain after every workout. If pain is 5+, stop and reassess before your next session.
        </div>
      </Card>
      <Card>
        <SectionTitle>Recovery Essentials</SectionTitle>
        <div className="space-y-1.5 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          <p>Ice after every run for the first 6 weeks (15 min)</p>
          <p>Run on soft surfaces — grass, track, treadmill over concrete</p>
          <p>Shorten stride + increase cadence to reduce knee impact</p>
          <p>Strength work 2x/week is non-negotiable for knee stability</p>
          <p>Never push through sharp or increasing joint pain</p>
        </div>
      </Card>
    </div>
  )
}

function PaceTab() {
  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle>Pace Zones</SectionTitle>
        <div className="space-y-2.5">
          {paceZones.map(z => (
            <div key={z.zone} className="flex items-start gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0"
                style={{
                  backgroundColor: zoneColors[z.zone] || 'var(--color-accent-blue)',
                  color: '#fff',
                }}
              >
                {z.zone}
              </div>
              <div>
                <div className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{z.name}</div>
                <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{z.pace} min/km · {z.feel}</div>
                <div className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{z.hr}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 p-2.5 rounded-lg text-xs" style={{ backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-accent-yellow)' }}>
          In hot/humid conditions, add 30-60 sec/km to your target pace.
        </div>
      </Card>
      <Card>
        <SectionTitle>RPE Scale (Rate of Perceived Exertion)</SectionTitle>
        <div className="space-y-2">
          {rpeScale.map(r => (
            <div key={r.rpe} className="flex items-center gap-3">
              <span className="text-sm font-bold w-8" style={{ color: 'var(--color-accent-blue)' }}>{r.rpe}</span>
              <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{r.description}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 p-2.5 rounded-lg text-xs" style={{ backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-accent-yellow)' }}>
          Easy runs: RPE 3-4 · Long runs: RPE 4-5 · Race day: RPE 6-7
        </div>
      </Card>
    </div>
  )
}

function WarmUpTab() {
  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle>Pre-Run Warm-Up (5-10 minutes)</SectionTitle>
        <div className="space-y-2">
          {warmUpRoutine.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5" style={{ backgroundColor: 'var(--color-accent-orange)', color: '#fff' }}>
                {i + 1}
              </span>
              <div>
                <div className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{item.exercise}</div>
                <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 p-2.5 rounded-lg text-xs" style={{ backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-accent-red)' }}>
          Never static stretch before running. Save that for after your run.
        </div>
      </Card>
      <Card>
        <SectionTitle>Post-Run Cool-Down + Knee Care</SectionTitle>
        <div className="space-y-2">
          {coolDownStretches.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5" style={{ backgroundColor: 'var(--color-accent-green)', color: '#fff' }}>
                {i + 1}
              </span>
              <div>
                <div className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{item.exercise}</div>
                <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <SectionTitle>Recovery Tips</SectionTitle>
        <div className="space-y-1.5 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          <p>Hydrate immediately after running (water + electrolytes)</p>
          <p>Eat within 30 minutes — carbs + protein (banana + peanut butter)</p>
          <p>Cold shower on your legs after hot-weather runs</p>
          <p>Elevate legs against a wall for 5 minutes on hard training days</p>
        </div>
      </Card>
    </div>
  )
}

function StrengthTab() {
  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle>Knee-Friendly Strength Routine (2x/week)</SectionTitle>
        <div className="space-y-2.5">
          {strengthCircuit.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-2.5 rounded-lg" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
              <div>
                <div className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{item.exercise}</div>
                <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{item.target}</div>
              </div>
              <span className="text-xs font-medium px-2 py-1 rounded-lg" style={{ backgroundColor: 'var(--color-border)', color: 'var(--color-accent-purple)' }}>
                {item.reps}
              </span>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <SectionTitle>Progression</SectionTitle>
        <div className="space-y-1.5 text-xs" style={{ color: 'var(--color-text-muted)' }}>
          <p><strong style={{ color: 'var(--color-phase-walk)' }}>Weeks 1-3:</strong> Bodyweight only, focus on form and pain-free range</p>
          <p><strong style={{ color: 'var(--color-phase-build)' }}>Weeks 4-6:</strong> Add resistance bands from Week 4</p>
          <p><strong style={{ color: 'var(--color-phase-peak)' }}>Weeks 7-9:</strong> Full routine with bands, maintain volume</p>
          <p><strong style={{ color: 'var(--color-phase-taper)' }}>Weeks 10-11:</strong> Very light, gentle activation only</p>
        </div>
      </Card>
    </div>
  )
}

function HeatTab() {
  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle>Training Timing (Kedah Climate)</SectionTitle>
        <div className="space-y-1.5">
          {heatTips.timing.map((tip, i) => (
            <div key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              <span style={{ color: 'var(--color-accent-orange)' }}>·</span> {tip}
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <SectionTitle>Hydration Strategy</SectionTitle>
        <div className="space-y-1.5">
          {heatTips.hydration.map((tip, i) => (
            <div key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              <span style={{ color: 'var(--color-accent-blue)' }}>·</span> {tip}
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <SectionTitle>Heat Safety</SectionTitle>
        <div className="space-y-1.5">
          {heatTips.safety.map((tip, i) => (
            <div key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              <span style={{ color: 'var(--color-accent-red)' }}>·</span> {tip}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function RaceTab() {
  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle>Pacing Strategy (Conservative)</SectionTitle>
        <div className="p-2.5 mb-3 rounded-lg text-xs" style={{ backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-accent-yellow)' }}>
          Golden Rule: Start SLOW, Finish STRONG
        </div>
        <div className="space-y-2">
          {raceDayStrategy.pacing.map((p, i) => (
            <div key={i} className="flex gap-3 items-start">
              <span className="text-xs font-mono font-bold shrink-0 w-14" style={{ color: 'var(--color-accent-orange)' }}>
                {p.segment}
              </span>
              <div className="flex-1">
                <div className="text-sm" style={{ color: 'var(--color-text-primary)' }}>{p.strategy}</div>
                <div className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{p.pace}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <SectionTitle>Estimated Finish Times</SectionTitle>
        <div className="space-y-2">
          {raceDayStrategy.finishEstimates.map((e, i) => (
            <div key={i} className="flex items-center justify-between p-2.5 rounded-lg" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
              <div>
                <div className="text-sm" style={{ color: 'var(--color-text-primary)' }}>{e.scenario}</div>
                <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{e.pace}</div>
              </div>
              <span className="text-sm font-bold" style={{ color: 'var(--color-accent-green)' }}>{e.time}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <SectionTitle>Aid Station Strategy</SectionTitle>
        <div className="space-y-1.5">
          {raceDayStrategy.aidStations.map((tip, i) => (
            <div key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              <span style={{ color: 'var(--color-accent-blue)' }}>·</span> {tip}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function MistakesTab() {
  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle>During Training</SectionTitle>
        <div className="space-y-3">
          {commonMistakes.training.map((m, i) => (
            <div key={i}>
              <div className="text-sm font-medium" style={{ color: 'var(--color-accent-red)' }}>{i + 1}. {m.mistake}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>{m.tip}</div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <SectionTitle>On Race Day</SectionTitle>
        <div className="space-y-3">
          {commonMistakes.raceDay.map((m, i) => (
            <div key={i}>
              <div className="text-sm font-medium" style={{ color: 'var(--color-accent-red)' }}>{i + 7}. {m.mistake}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>{m.tip}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function ChecklistTab() {
  return (
    <div className="space-y-4">
      {raceWeekChecklist.map((section, si) => (
        <Card key={si}>
          <SectionTitle>{section.title}</SectionTitle>
          <div className="space-y-2">
            {section.items.map((item, i) => (
              <div key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                <span className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent-green)' }}>·</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  )
}

const tabComponents = {
  knee: KneeTab,
  pace: PaceTab,
  warmup: WarmUpTab,
  strength: StrengthTab,
  heat: HeatTab,
  race: RaceTab,
  mistakes: MistakesTab,
  checklist: ChecklistTab,
}

export default function GuideSection() {
  const [activeTab, setActiveTab] = useState('knee')
  const TabContent = tabComponents[activeTab]

  return (
    <div className="space-y-4 pb-6">
      <h2 className="text-lg font-bold px-1" style={{ color: 'var(--color-text-primary)' }}>
        Training Guide
      </h2>

      {/* Tab bar */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1" style={{ scrollbarWidth: 'none' }}>
        {tabs.map(tab => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium shrink-0 transition-colors"
              style={{
                backgroundColor: isActive ? 'var(--color-accent-blue)' : 'var(--color-bg-card)',
                color: isActive ? '#fff' : 'var(--color-text-secondary)',
              }}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          )
        })}
      </div>

      <TabContent />
    </div>
  )
}
