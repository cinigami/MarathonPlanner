export const paceZones = [
  { zone: 'Walk', name: 'Brisk Walk', pace: '10:00 - 12:00', feel: 'Easy, can talk easily', hr: 'Very low' },
  { zone: 'Z1', name: 'Very Easy Jog', pace: '8:30 - 9:30', feel: 'Slow jog, fully conversational', hr: '60-70% max HR' },
  { zone: 'Z2', name: 'Easy Run', pace: '7:30 - 8:30', feel: 'Can hold conversation', hr: '70-80% max HR' },
  { zone: 'Z3', name: 'Moderate / Tempo', pace: '6:30 - 7:30', feel: 'Short sentences only', hr: '80-87% max HR' },
  { zone: 'RP', name: 'Race Pace', pace: '7:00 - 8:00', feel: 'Comfortably hard, sustainable', hr: '75-85% max HR' },
]

export const rpeScale = [
  { rpe: '1-2', description: 'Very easy, barely moving' },
  { rpe: '3-4', description: 'Easy, comfortable, could do this all day' },
  { rpe: '5-6', description: 'Moderate, aware of effort but sustainable' },
  { rpe: '7-8', description: 'Hard, breathing heavy, want to stop soon' },
  { rpe: '9-10', description: 'Maximum effort, cannot sustain' },
]

export const kneePainScale = [
  { level: '0', description: 'No pain at all' },
  { level: '1-2', description: 'Slight awareness, no impact on running' },
  { level: '3-4', description: 'Noticeable but manageable, monitor closely' },
  { level: '5-6', description: 'Moderate pain — consider stopping or switching to walking' },
  { level: '7+', description: 'STOP running immediately. Ice, rest, reassess.' },
]

export const warmUpRoutine = [
  { exercise: 'Brisk Walk', detail: '5-10 minutes (essential for knee warm-up)' },
  { exercise: 'Leg Swings', detail: '10 each leg, forward/back (gentle range)' },
  { exercise: 'Hip Circles', detail: '10 each direction' },
  { exercise: 'High Knees Walk', detail: '20 steps (controlled, knee-friendly)' },
  { exercise: 'Ankle Circles', detail: '10 each foot' },
  { exercise: 'Calf Raises', detail: '10 reps (rise up on toes, lower slowly)' },
  { exercise: 'Mini Squats', detail: '10 reps (partial range, pain-free only)' },
]

export const coolDownStretches = [
  { exercise: 'Standing Quad Stretch', detail: 'Pull heel to glute — hold 30s per side' },
  { exercise: 'Standing Calf Stretch', detail: 'Wall lean, straight back leg — hold 30s per side' },
  { exercise: 'Hip Flexor Stretch', detail: 'Lunge position, push hips forward — hold 30s per side' },
  { exercise: 'Hamstring Stretch', detail: 'Foot on low step, lean forward — hold 30s per side' },
  { exercise: 'IT Band Stretch', detail: 'Cross legs, lean to side — hold 30s per side' },
  { exercise: 'Ice Your Knee', detail: '15 minutes post-run (first 6 weeks mandatory)' },
]

export const strengthCircuit = [
  { exercise: 'Glute Bridges', reps: '3 x 12', target: 'Hip stability, reduces knee load' },
  { exercise: 'Kettlebell Swings', reps: '3 x 12', target: 'Explosive hip power + glute activation' },
  { exercise: 'Wall Sits', reps: '3 x 30 sec', target: 'Quad endurance without impact' },
  { exercise: 'Single-Leg Deadlift', reps: '3 x 10 each', target: 'Balance + posterior chain' },
  { exercise: 'Step-Ups (low box)', reps: '3 x 10 each', target: 'Functional knee strength' },
  { exercise: 'Calf Raises', reps: '3 x 15', target: 'Ankle stability' },
  { exercise: 'Side-Lying Leg Raises', reps: '3 x 12 each', target: 'Hip abductor strength' },
  { exercise: 'Plank', reps: '3 x 30-45 sec', target: 'Core stability for running form' },
]

export const heatTips = {
  timing: [
    'Train early morning (5:30 - 7:00 AM) or evening (6:30 - 7:30 PM)',
    'Avoid 10 AM - 4 PM entirely',
    'In Kedah heat, add 30-60 sec/km to your target pace',
  ],
  hydration: [
    'Before run: Drink 300-500 ml water 30 min before',
    'During run (30+ min): Sip 150-200 ml every 15-20 min',
    'After run: Drink until your urine is light yellow',
    'Electrolytes: ORS, 100PLUS, or coconut water on long run days',
    'Daily: Aim for 2.5 - 3.5 litres of water per day',
  ],
  safety: [
    'Wear light, breathable fabrics (singlet, not cotton)',
    'Wear a cap or visor for sun protection',
    'Apply sunscreen (SPF 30+) even for early morning runs',
    'Pour water on neck/wrists at aid stations during race',
    'If you feel dizzy, nauseous, or stop sweating — STOP immediately',
  ],
}

export const raceDayStrategy = {
  pacing: [
    { segment: 'Km 0-2', pace: 'Race Pace + 15s', strategy: 'Hold back, resist the crowd energy. Start slow.' },
    { segment: 'Km 2-5', pace: 'Race Pace', strategy: 'Find your rhythm, stay comfortable.' },
    { segment: 'Km 5-8', pace: 'Race Pace', strategy: 'Maintain, don\'t slow down. Stay mentally strong.' },
    { segment: 'Km 8-10', pace: 'Race Pace - 10s', strategy: 'Empty the tank if you feel good. Finish strong!' },
  ],
  finishEstimates: [
    { scenario: 'Conservative (with walk breaks)', pace: '8:30/km', time: '~85 min' },
    { scenario: 'Target (steady run)', pace: '7:30/km', time: '~75 min' },
    { scenario: 'Strong day', pace: '7:00/km', time: '~70 min' },
  ],
  aidStations: [
    'Sip water every 2-3 km, don\'t wait until thirsty',
    'Walk through every aid station',
    'Pour water on your head/neck if it\'s hot',
    'Skip energy gels unless you\'ve tested them in training',
  ],
}

export const commonMistakes = {
  training: [
    { mistake: 'Ignoring knee pain signals', tip: 'Sharp or increasing pain = stop immediately. DOMS soreness is normal; joint pain is not.' },
    { mistake: 'Running too fast on easy days', tip: 'Easy should feel EASY. If you can\'t talk, slow down.' },
    { mistake: 'Skipping strength work', tip: 'Knee stability exercises are non-negotiable for injury recovery. 2x/week minimum.' },
    { mistake: 'Skipping rest days', tip: 'Rest is when your body rebuilds — especially important recovering from injury.' },
    { mistake: 'Running on concrete', tip: 'Choose grass, track, or treadmill. Soft surfaces reduce knee impact.' },
    { mistake: 'Overstriding', tip: 'Shorten your stride and increase cadence. Reduces knee impact by up to 30%.' },
  ],
  raceDay: [
    { mistake: 'Starting too fast', tip: 'The adrenaline trap. Your first 2 km should feel embarrassingly slow.' },
    { mistake: 'Trying new food/gear', tip: 'Nothing new on race day. No new shoes, clothes, gels, or breakfast.' },
    { mistake: 'Skipping water stations', tip: 'In Malaysian heat, dehydration is real. Drink early and often.' },
    { mistake: 'Going out with the fast group', tip: 'Start at the back. You\'ll pass people later who went out too hard.' },
  ],
}

export const raceWeekChecklist = [
  {
    title: 'Monday - Tuesday (Pre-Race Week)',
    items: [
      'Confirm race logistics: start time, location, parking, bib collection',
      'Plan your route to the venue (arrive 45-60 min early)',
      'Continue eating normally — no drastic diet changes',
      'Check knee feels good — no lingering pain from last runs',
    ],
  },
  {
    title: 'Wednesday - Thursday',
    items: [
      'Lay out all race gear and do a dress rehearsal check',
      'Running shoes (the ones you\'ve been training in — nothing new!)',
      'Comfortable running clothes (tested in training)',
      'Race bib + safety pins',
      'Cap/visor + sunscreen',
      'Anti-chafe balm (tropical heat!)',
      'Knee support/tape if you\'ve been using it in training',
      'Slightly increase carbs at meals',
      'Hydrate well throughout the day',
    ],
  },
  {
    title: 'Thursday Evening (Race Eve)',
    items: [
      'Eat an early, familiar dinner (rice + chicken/fish — nothing adventurous)',
      'Prepare your race bag (bib pinned to shirt, shoes, water, snack, phone)',
      'Set TWO alarms',
      'Lay out race kit by the door',
      'Aim to sleep by 9-10 PM',
    ],
  },
  {
    title: 'Race Morning',
    items: [
      'Wake up 2.5-3 hours before race start',
      'Light breakfast: toast + banana + coffee (nothing new!)',
      'Sip 500ml water by 1 hour before start',
      'Apply sunscreen and anti-chafe',
      'Arrive at venue 45 min before start',
      'Light warm-up walk (10 min)',
      'Start SLOW — first km should feel too easy',
      'Deep breath. Smile. You trained for this.',
    ],
  },
]
