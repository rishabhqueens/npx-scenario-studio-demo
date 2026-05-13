import { useState, useEffect, useRef } from 'react'
import Navbar from '../components/Navbar.jsx'

// ─── Theme ──────────────────────────────────────────────────────────────────
const C = {
  bg: 'radial-gradient(ellipse at 50% 20%, #1a2258 0%, #0d1235 55%, #07091f 100%)',
  card: 'rgba(255,255,255,0.04)',
  cardHover: 'rgba(255,255,255,0.07)',
  border: 'rgba(255,255,255,0.09)',
  borderHover: 'rgba(255,255,255,0.22)',
  accent: '#7c83f5',
  accentLight: 'rgba(124,131,245,0.12)',
  accentBorder: 'rgba(124,131,245,0.4)',
  success: '#4ade80',
  successBg: 'rgba(74,222,128,0.1)',
  warning: '#fbbf24',
  warningBg: 'rgba(251,191,36,0.1)',
  error: '#f87171',
  errorBg: 'rgba(248,113,113,0.1)',
  text: '#fff',
  textSub: 'rgba(255,255,255,0.45)',
  textMid: 'rgba(255,255,255,0.72)',
}

// ─── Sidebar config ─────────────────────────────────────────────────────────
const STEP_GROUPS = [
  {
    label: 'Planning Definition',
    steps: [
      { n: 1, label: 'Define Objective' },
      { n: 2, label: 'What Will You Need?' },
    ],
  },
  {
    label: 'Data Readiness',
    steps: [
      { n: 3, label: 'Connect Data Sources' },
    ],
  },
  {
    label: 'Model Configuration',
    steps: [
      { n: 4, label: 'Model Selection' },
      { n: 5, label: 'Constraints & Assumptions' },
    ],
  },
  {
    label: 'Review & Execute',
    steps: [
      { n: 6, label: 'Readiness Review' },
      { n: 7, label: 'Run Scenario' },
    ],
  },
  {
    label: 'Outputs',
    steps: [
      { n: 8, label: 'Results Dashboard' },
      { n: 9, label: 'Report Export' },
    ],
  },
]

const TOTAL_STEPS = 9

const DEFAULT_STATE = {
  scenarioName: 'Bruce Expansion 2035',
  businessObjective: 'Capacity Expansion Planning',
  geography: 'Ontario, Canada',
  horizon: '2035',
  constraints: {
    budget: '$50M',
    timeline: '12 months',
    policy: 'Aligned with CER 2050',
  },
  connectedSources: ['nrcan', 'ontariopower'],
  selectedModel: 'capacity-expansion',
  runComplete: false,
  showExplorePlatforms: false,
}

// ─── Shared primitives ───────────────────────────────────────────────────────
function Btn({ children, onClick, disabled, variant = 'primary', style = {} }) {
  const [hov, setHov] = useState(false)
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: 7,
    padding: '0 22px', height: 40, borderRadius: 20,
    fontSize: 12, fontWeight: 700, letterSpacing: '0.1em',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.38 : 1,
    border: 'none', transition: 'all 0.15s ease',
    ...style,
  }
  if (variant === 'primary') return (
    <button onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      onClick={onClick} disabled={disabled}
      style={{ ...base, background: hov && !disabled ? '#8f96f7' : C.accent, color: '#fff' }}>
      {children}
    </button>
  )
  if (variant === 'ghost') return (
    <button onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      onClick={onClick} disabled={disabled}
      style={{ ...base, background: hov && !disabled ? 'rgba(255,255,255,0.07)' : 'transparent', color: C.textMid, border: `1px solid ${C.border}` }}>
      {children}
    </button>
  )
  if (variant === 'amber') return (
    <button onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      onClick={onClick} disabled={disabled}
      style={{ ...base, background: hov && !disabled ? 'rgba(245,158,11,0.35)' : 'rgba(245,158,11,0.18)', color: C.warning, border: `1.5px solid rgba(251,191,36,${hov ? '0.7' : '0.4'})` }}>
      {children}
    </button>
  )
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: C.card, border: `1px solid ${C.border}`,
      borderRadius: 12, padding: '20px 24px', ...style,
    }}>
      {children}
    </div>
  )
}

function Tag({ children, color }) {
  const map = {
    accent: { bg: C.accentLight, border: C.accentBorder, text: C.accent },
    success: { bg: C.successBg, border: 'rgba(74,222,128,0.3)', text: C.success },
    warning: { bg: C.warningBg, border: 'rgba(251,191,36,0.3)', text: C.warning },
    muted: { bg: 'rgba(255,255,255,0.06)', border: C.border, text: C.textMid },
  }
  const s = map[color] || map.muted
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 20, background: s.bg, border: `1px solid ${s.border}`, color: s.text, fontSize: 11, fontWeight: 600, letterSpacing: '0.08em' }}>
      {children}
    </span>
  )
}

function Label({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: C.textSub, marginBottom: 7, textTransform: 'uppercase' }}>{children}</div>
}

function FieldInput({ label, value, onChange, placeholder }) {
  return (
    <div>
      <Label>{label}</Label>
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', background: 'rgba(255,255,255,0.06)', border: `1px solid ${C.border}`, borderRadius: 8, color: '#fff', padding: '9px 12px', fontSize: 13.5, outline: 'none', boxSizing: 'border-box' }}/>
    </div>
  )
}

function FieldSelect({ label, value, onChange, options }) {
  return (
    <div>
      <Label>{label}</Label>
      <select value={value} onChange={e => onChange(e.target.value)}
        style={{ width: '100%', background: 'rgba(255,255,255,0.06)', border: `1px solid ${C.border}`, borderRadius: 8, color: '#fff', padding: '9px 12px', fontSize: 13.5, outline: 'none', cursor: 'pointer' }}>
        {options.map(o => <option key={o} value={o} style={{ background: '#0d1235' }}>{o}</option>)}
      </select>
    </div>
  )
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, fontWeight: 600, color: C.text, margin: 0, marginBottom: sub ? 6 : 0 }}>{children}</h2>
      {sub && <p style={{ fontSize: 13.5, color: C.textMid, margin: 0 }}>{sub}</p>}
    </div>
  )
}

// ─── Charts ──────────────────────────────────────────────────────────────────
const CHART_YEARS = [2025, 2027, 2029, 2031, 2033, 2035]
const CHART_BASELINE = [12.1, 12.8, 13.2, 13.9, 14.5, 15.0]
const CHART_EXPANDED = [12.1, 13.4, 14.5, 16.1, 17.8, 19.2]
const CHART_DEMAND = [12.5, 13.8, 15.2, 16.7, 18.4, 20.1]

function ForecastChart() {
  const W = 500, H = 220, PL = 44, PR = 20, PT = 16, PB = 32
  const cW = W - PL - PR, cH = H - PT - PB
  const yMin = 10, yMax = 22
  const xs = i => PL + (i / (CHART_YEARS.length - 1)) * cW
  const ys = v => PT + cH - ((v - yMin) / (yMax - yMin)) * cH

  const lines = [
    { data: CHART_DEMAND, color: C.warning, label: 'Demand', dash: false },
    { data: CHART_EXPANDED, color: C.accent, label: 'Expansion', dash: false },
    { data: CHART_BASELINE, color: 'rgba(255,255,255,0.35)', label: 'Baseline', dash: true },
  ]
  const gridYs = [10, 12, 14, 16, 18, 20, 22]

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      {gridYs.map(v => (
        <g key={v}>
          <line x1={PL} x2={W - PR} y1={ys(v)} y2={ys(v)} stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
          <text x={PL - 6} y={ys(v) + 4} textAnchor="end" fontSize="9" fill="rgba(255,255,255,0.35)">{v}</text>
        </g>
      ))}
      {CHART_YEARS.map((yr, i) => (
        <text key={yr} x={xs(i)} y={H - 4} textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.35)">{yr}</text>
      ))}
      {lines.map(({ data, color, label, dash }) => {
        const pts = data.map((v, i) => `${xs(i)},${ys(v)}`).join(' ')
        return (
          <g key={label}>
            <polyline points={pts} stroke={color} strokeWidth="2" fill="none"
              strokeDasharray={dash ? '5,3' : undefined} strokeLinejoin="round" strokeLinecap="round"/>
            <text x={xs(data.length - 1) + 5} y={ys(data[data.length - 1]) + 4} fontSize="9" fill={color}>{label}</text>
          </g>
        )
      })}
    </svg>
  )
}

const BAR_SCENARIOS = [
  { label: 'Baseline', value: 15.0, color: 'rgba(255,255,255,0.3)' },
  { label: 'Low Growth', value: 16.8, color: '#60a5fa' },
  { label: 'Expansion', value: 19.2, color: C.accent },
  { label: 'High Demand', value: 21.5, color: C.warning },
]

function CapacityBarChart() {
  const W = 440, H = 180, PL = 60, PR = 20, PT = 16, PB = 32
  const cW = W - PL - PR, cH = H - PT - PB
  const maxV = 24
  const barW = Math.floor(cW / BAR_SCENARIOS.length) - 14

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      {[0, 6, 12, 18, 24].map(v => {
        const y = PT + cH - (v / maxV) * cH
        return (
          <g key={v}>
            <line x1={PL} x2={W - PR} y1={y} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
            <text x={PL - 6} y={y + 4} textAnchor="end" fontSize="9" fill="rgba(255,255,255,0.35)">{v} GW</text>
          </g>
        )
      })}
      {BAR_SCENARIOS.map(({ label, value, color }, i) => {
        const bH = (value / maxV) * cH
        const x = PL + i * (cW / BAR_SCENARIOS.length) + 7
        const y = PT + cH - bH
        return (
          <g key={label}>
            <rect x={x} y={y} width={barW} height={bH} rx="3" fill={color} opacity="0.85"/>
            <text x={x + barW / 2} y={y - 4} textAnchor="middle" fontSize="9" fill={color} fontWeight="600">{value}</text>
            <text x={x + barW / 2} y={H - 4} textAnchor="middle" fontSize="8.5" fill="rgba(255,255,255,0.4)">{label}</text>
          </g>
        )
      })}
    </svg>
  )
}

// ─── Run log messages ─────────────────────────────────────────────────────────
const LOG_MSGS = [
  'Initialising scenario engine...',
  'Loading NRCan energy futures dataset (2025–2035)...',
  'Applying Ontario Power Generation fleet constraints...',
  'Running capacity expansion optimisation model...',
  'Evaluating 847 feasible expansion pathways...',
  'Applying policy and budget constraints...',
  'Aggregating probabilistic demand scenarios...',
  'Calibrating output confidence intervals...',
  'Generating comparative scenario results...',
  'Scenario run complete. Results ready.',
]

// ─── Source tiles ─────────────────────────────────────────────────────────────
const SOURCE_TILES = [
  {
    id: 'nrcan',
    name: 'NRCan',
    fullName: 'Natural Resources Canada',
    logo: '/logos/nrcan.png',
    datasets: ['Energy Futures 2023', 'Electricity Generation Stats'],
    status: 'connected',
  },
  {
    id: 'statcan',
    name: 'StatsCan',
    fullName: 'Statistics Canada',
    logo: '/logos/statcan.jpg',
    datasets: ['Electric Power Generation', 'Energy Supply & Demand'],
    status: 'connected',
  },
  {
    id: 'ontariopower',
    name: 'Ontario Power',
    fullName: 'Ontario Power Generation',
    logo: '/logos/ontariopower.svg',
    datasets: ['Nuclear Fleet Data', 'Generation Capacity Reports'],
    status: 'connected',
  },
  {
    id: 'openpower',
    name: 'OpenPOWER',
    fullName: 'OpenPOWER Foundation',
    logo: '/logos/openpower.jpg',
    datasets: ['Grid Interoperability Data', 'Load Profiles'],
    status: 'available',
  },
]

const EXPLORE_PLATFORMS = [
  { name: 'IESO Data Directory', url: '#', desc: 'Ontario electricity market & grid data' },
  { name: 'Open Canada Portal', url: '#', desc: 'Federal government open datasets' },
  { name: 'Ontario Data Catalogue', url: '#', desc: 'Provincial data across energy, environment, and infrastructure' },
  { name: 'CER Energy Futures', url: '#', desc: 'Canada Energy Regulator long-range outlooks' },
  { name: 'EIA Open Data', url: '#', desc: 'U.S. Energy Information Administration APIs' },
  { name: 'IEA Data Services', url: '#', desc: 'International Energy Agency — global energy statistics' },
  { name: 'World Bank Energy Data', url: '#', desc: 'Cross-country energy access and consumption data' },
]

// ─── What Will You Need — data requirements ───────────────────────────────────
const DATA_REQUIREMENTS = [
  {
    category: 'Generation Capacity Data',
    items: [
      { name: 'Installed Capacity by Fuel Type', desc: 'Current and historical nameplate capacity broken down by generation source.' },
      { name: 'Fleet Age & Lifecycle Schedule', desc: 'Unit-level commissioning dates, planned refurbishments, and retirement timelines.' },
      { name: 'Availability Factors', desc: 'Planned and forced outage rates for each generation technology in the fleet.' },
    ],
  },
  {
    category: 'Demand & Forecast Data',
    items: [
      { name: 'Historical Electricity Demand', desc: 'Hourly or monthly load data for at least the past 10 years to calibrate the model.' },
      { name: 'Load Growth Projections', desc: 'Sector-level demand forecasts covering electrification of transport, heating, and industry.' },
      { name: 'Peak Demand Profiles', desc: 'Seasonal and hourly peak patterns used to size reserve margins and capacity requirements.' },
    ],
  },
  {
    category: 'Policy & Regulatory Inputs',
    items: [
      { name: 'Emissions Reduction Targets', desc: 'Applicable federal and provincial carbon policy pathways and binding milestones.' },
      { name: 'Capacity Market Rules', desc: 'Procurement obligations, capacity credit methodologies, and auction parameters.' },
      { name: 'Grid Interconnection Standards', desc: 'Technical requirements for new capacity additions, including transmission constraints.' },
    ],
  },
  {
    category: 'Cost & Financial Parameters',
    items: [
      { name: 'Capital Cost Estimates (CAPEX)', desc: 'Technology-specific overnight costs and contingency ranges for new build options.' },
      { name: 'Operating Cost Assumptions (OPEX)', desc: 'Fixed and variable O&M, fuel costs, and insurance for each generation type.' },
      { name: 'Discount Rate & Financing Terms', desc: 'Weighted average cost of capital and project financing structure assumptions.' },
    ],
  },
]

// ─── Models ───────────────────────────────────────────────────────────────────
const MODELS = [
  {
    id: 'capacity-expansion',
    name: 'Capacity Expansion',
    tag: 'Recommended',
    tagColor: 'success',
    desc: 'Long-run least-cost optimisation that determines the optimal mix and timing of new generation capacity additions to meet projected demand at minimum total system cost.',
    params: ['Planning horizon', 'Demand growth rate', 'Technology cost curves', 'Policy constraints'],
  },
  {
    id: 'dispatch',
    name: 'Unit Commitment & Dispatch',
    tag: 'Operational',
    tagColor: 'accent',
    desc: 'Short-run merit-order dispatch model simulating hourly unit commitment decisions, accounting for ramp rates, minimum run times, and reserve requirements.',
    params: ['Hourly demand profile', 'Fuel prices', 'Unit technical parameters', 'Reserve margin'],
  },
  {
    id: 'probabilistic',
    name: 'Probabilistic Adequacy',
    tag: 'Risk',
    tagColor: 'warning',
    desc: 'Monte Carlo simulation assessing generation system adequacy under uncertainty in demand, outages, and weather. Outputs LOLE and EUE reliability metrics.',
    params: ['Forced outage rates', 'Demand uncertainty bands', 'Weather scenarios', 'Reliability standard'],
  },
]

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ScenarioStudio({ onNavigate }) {
  const [step, setStep] = useState(1)
  const [state, setState] = useState(DEFAULT_STATE)
  const [logs, setLogs] = useState([])
  const [running, setRunning] = useState(false)
  const [progress, setProgress] = useState(0)
  const logRef = useRef(null)

  function update(key, val) {
    setState(s => ({ ...s, [key]: val }))
  }

  function updateConstraint(key, val) {
    setState(s => ({ ...s, constraints: { ...s.constraints, [key]: val } }))
  }

  function toggleSource(id) {
    setState(s => ({
      ...s,
      connectedSources: s.connectedSources.includes(id)
        ? s.connectedSources.filter(x => x !== id)
        : [...s.connectedSources, id],
    }))
  }

  function canProceed() {
    if (step === 7) return state.runComplete
    return true
  }

  function runModel() {
    if (running || state.runComplete) return
    setRunning(true)
    setLogs([])
    setProgress(0)
    LOG_MSGS.forEach((msg, i) => {
      setTimeout(() => {
        setLogs(l => [...l, msg])
        setProgress(Math.round(((i + 1) / LOG_MSGS.length) * 100))
        if (i === LOG_MSGS.length - 1) {
          setRunning(false)
          setState(s => ({ ...s, runComplete: true }))
        }
      }, 400 + i * 550)
    })
  }

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [logs])

  // ── Sidebar ────────────────────────────────────────────────────────────────
  function Sidebar() {
    return (
      <div style={{
        width: 240, minWidth: 240,
        background: 'rgba(255,255,255,0.025)',
        borderRight: `1px solid ${C.border}`,
        padding: '28px 0',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ padding: '0 20px 24px' }}>
          <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.1em', color: C.textSub, marginBottom: 4 }}>SCENARIO</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.text, lineHeight: 1.4 }}>{state.scenarioName}</div>
          <div style={{ fontSize: 11.5, color: C.textSub, marginTop: 2 }}>{state.geography}</div>
        </div>
        <div style={{ borderTop: `1px solid ${C.border}`, marginBottom: 8 }}/>

        {STEP_GROUPS.map(({ label, steps }) => (
          <div key={label} style={{ marginBottom: 4 }}>
            <div style={{ padding: '6px 20px', fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', color: C.textSub }}>{label.toUpperCase()}</div>
            {steps.map(({ n, label: stepLabel }) => {
              const isActive = step === n
              const isDone = step > n
              return (
                <button key={n} onClick={() => { if (isDone || isActive) setStep(n) }}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 11,
                    padding: '9px 20px',
                    background: isActive ? C.accentLight : 'transparent',
                    border: 'none',
                    borderLeft: `2px solid ${isActive ? C.accent : 'transparent'}`,
                    cursor: isDone ? 'pointer' : 'default',
                    transition: 'all 0.15s', textAlign: 'left',
                  }}>
                  <span style={{
                    width: 20, height: 20, borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 9.5, fontWeight: 700, flexShrink: 0,
                    background: isActive ? C.accent : isDone ? C.successBg : 'rgba(255,255,255,0.06)',
                    color: isActive ? '#fff' : isDone ? C.success : C.textSub,
                    border: `1.5px solid ${isActive ? C.accent : isDone ? 'rgba(74,222,128,0.4)' : C.border}`,
                  }}>
                    {isDone ? '✓' : n}
                  </span>
                  <span style={{ fontSize: 12.5, color: isActive ? '#fff' : isDone ? C.textMid : C.textSub, fontWeight: isActive ? 600 : 400 }}>
                    {stepLabel}
                  </span>
                </button>
              )
            })}
          </div>
        ))}
      </div>
    )
  }

  // ── Step content ───────────────────────────────────────────────────────────
  function StepContent() {

    // Step 1 — Define Objective
    if (step === 1) return (
      <div>
        <SectionTitle sub="Name your scenario, choose a business objective, and set the planning geography.">
          Define Objective
        </SectionTitle>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
          <FieldInput label="Scenario Name" value={state.scenarioName} onChange={v => update('scenarioName', v)} placeholder="e.g. Bruce Expansion 2035"/>
          <FieldSelect label="Planning Geography" value={state.geography} onChange={v => update('geography', v)}
            options={['Ontario, Canada', 'Alberta, Canada', 'British Columbia, Canada', 'Québec, Canada', 'Canada (National)', 'Northeast U.S.']}/>
        </div>

        <Card>
          <Label>Business Objective</Label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 4 }}>
            {[
              {
                key: 'Capacity Planning',
                desc: 'Assess whether existing generation capacity meets projected demand over a defined planning horizon.',
                icon: '⚡',
              },
              {
                key: 'Capacity Expansion Planning',
                desc: 'Determine the least-cost mix and timing of new generation additions needed to meet future load growth.',
                icon: '🔋',
              },
              {
                key: 'Demand Forecasting',
                desc: 'Project future electricity consumption by sector, incorporating electrification and growth trends.',
                icon: '📈',
              },
            ].map(({ key, desc, icon }) => {
              const isSelected = state.businessObjective === key
              return (
                <div key={key} onClick={() => update('businessObjective', key)} style={{
                  padding: '16px 14px', borderRadius: 10, cursor: 'pointer',
                  background: isSelected ? C.accentLight : 'rgba(255,255,255,0.03)',
                  border: `1.5px solid ${isSelected ? C.accentBorder : C.border}`,
                  transition: 'all 0.15s',
                }}>
                  <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: isSelected ? C.accent : C.text, marginBottom: 6, lineHeight: 1.3 }}>{key}</div>
                  <div style={{ fontSize: 11, color: C.textSub, lineHeight: 1.5 }}>{desc}</div>
                </div>
              )
            })}
          </div>
        </Card>

        <div style={{ marginTop: 16 }}>
          <FieldSelect label="Planning Horizon" value={state.horizon} onChange={v => update('horizon', v)}
            options={['2030', '2035', '2040', '2050']}/>
        </div>
      </div>
    )

    // Step 2 — What Will You Need?
    if (step === 2) return (
      <div>
        <SectionTitle sub="Prepare these data inputs before running the scenario. All categories are required for a complete model run.">
          What Will You Need?
        </SectionTitle>

        {DATA_REQUIREMENTS.map(({ category, items }) => (
          <Card key={category} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: C.textSub, marginBottom: 14 }}>{category.toUpperCase()}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {items.map(({ name, desc }) => (
                <div key={name} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: '50%', flexShrink: 0, marginTop: 1,
                    background: C.accentLight, border: `1.5px solid ${C.accentBorder}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: C.accent }}/>
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 2 }}>{name}</div>
                    <div style={{ fontSize: 12, color: C.textSub, lineHeight: 1.5 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    )

    // Step 3 — Connect Data Sources
    if (step === 3) return (
      <div>
        <SectionTitle sub="Connect your data platforms. Click a tile to toggle the connection.">
          Connect Data Sources
        </SectionTitle>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, marginBottom: 20 }}>
          {SOURCE_TILES.map(({ id, name, fullName, logo, datasets, status }) => {
            const isConnected = state.connectedSources.includes(id)
            return (
              <div key={id} onClick={() => toggleSource(id)} style={{
                padding: '16px 18px', borderRadius: 12, cursor: 'pointer',
                background: isConnected ? C.accentLight : C.card,
                border: `1.5px solid ${isConnected ? C.accentBorder : C.border}`,
                transition: 'all 0.18s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                  <div style={{ width: 40, height: 32, background: '#fff', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
                    <img src={logo} alt={name} style={{ maxWidth: 36, maxHeight: 28, objectFit: 'contain' }}/>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: isConnected ? C.accent : C.text }}>{name}</div>
                    <div style={{ fontSize: 11, color: C.textSub, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{fullName}</div>
                  </div>
                  <Tag color={isConnected ? 'success' : 'muted'}>{isConnected ? 'Connected' : status === 'connected' ? 'Available' : 'Available'}</Tag>
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {datasets.map(d => (
                    <span key={d} style={{ fontSize: 10.5, color: C.textSub, background: 'rgba(255,255,255,0.05)', border: `1px solid ${C.border}`, borderRadius: 4, padding: '2px 7px' }}>{d}</span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Manual Upload + NPX Native */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
          {/* Manual Upload */}
          <div onClick={() => toggleSource('manual')} style={{
            padding: '16px 18px', borderRadius: 12, cursor: 'pointer',
            background: state.connectedSources.includes('manual') ? 'rgba(74,222,128,0.08)' : C.card,
            border: `1.5px solid ${state.connectedSources.includes('manual') ? 'rgba(74,222,128,0.4)' : C.border}`,
            transition: 'all 0.18s',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <div style={{ width: 40, height: 32, background: 'rgba(74,222,128,0.12)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 2v9M6 5l3-3 3 3" stroke="#4ade80" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M3 13v1a1 1 0 001 1h10a1 1 0 001-1v-1" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: state.connectedSources.includes('manual') ? C.success : C.text }}>Manual Upload</div>
                <div style={{ fontSize: 11, color: C.textSub }}>CSV, XLSX, JSON</div>
              </div>
              <Tag color={state.connectedSources.includes('manual') ? 'success' : 'muted'}>
                {state.connectedSources.includes('manual') ? 'Active' : 'Upload'}
              </Tag>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['Capacity tables', 'Demand time-series', 'Cost assumptions'].map(d => (
                <span key={d} style={{ fontSize: 10.5, color: C.textSub, background: 'rgba(255,255,255,0.05)', border: `1px solid ${C.border}`, borderRadius: 4, padding: '2px 7px' }}>{d}</span>
              ))}
            </div>
          </div>

          {/* NPX Native Data */}
          <div onClick={() => toggleSource('npx')} style={{
            padding: '16px 18px', borderRadius: 12, cursor: 'pointer',
            background: state.connectedSources.includes('npx') ? 'rgba(124,131,245,0.12)' : C.card,
            border: `1.5px solid ${state.connectedSources.includes('npx') ? C.accentBorder : C.border}`,
            transition: 'all 0.18s',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <div style={{ width: 40, height: 32, background: C.accentLight, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <polygon points="9,2 15.5,5.5 15.5,12.5 9,16 2.5,12.5 2.5,5.5" stroke="#7c83f5" strokeWidth="1.4" fill="none"/>
                  <circle cx="9" cy="9" r="2.5" stroke="#7c83f5" strokeWidth="1.3"/>
                </svg>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: state.connectedSources.includes('npx') ? C.accent : C.text }}>NPX Native Data</div>
                <div style={{ fontSize: 11, color: C.textSub }}>Built-in platform datasets</div>
              </div>
              <Tag color={state.connectedSources.includes('npx') ? 'accent' : 'muted'}>
                {state.connectedSources.includes('npx') ? 'Connected' : 'Available'}
              </Tag>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['NPX Energy Index', 'Benchmarking library', 'Scenario templates'].map(d => (
                <span key={d} style={{ fontSize: 10.5, color: C.textSub, background: 'rgba(255,255,255,0.05)', border: `1px solid ${C.border}`, borderRadius: 4, padding: '2px 7px' }}>{d}</span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1, height: 1, background: C.border }}/>
          <button onClick={() => update('showExplorePlatforms', !state.showExplorePlatforms)} style={{
            display: 'flex', alignItems: 'center', gap: 7,
            padding: '8px 18px', borderRadius: 20, cursor: 'pointer',
            background: 'rgba(124,131,245,0.1)', border: `1.5px solid ${C.accentBorder}`,
            color: C.accent, fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', transition: 'all 0.15s',
          }}>
            {state.showExplorePlatforms ? '▲ HIDE PLATFORMS' : '+ EXPLORE MORE PLATFORMS'}
          </button>
          <div style={{ flex: 1, height: 1, background: C.border }}/>
        </div>

        {state.showExplorePlatforms && (
          <Card style={{ marginTop: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: C.textSub, marginBottom: 14 }}>ADDITIONAL DATA PLATFORMS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {EXPLORE_PLATFORMS.map(({ name, desc }) => (
                <div key={name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'rgba(255,255,255,0.03)', border: `1px solid ${C.border}`, borderRadius: 8 }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{name}</div>
                    <div style={{ fontSize: 11.5, color: C.textSub, marginTop: 2 }}>{desc}</div>
                  </div>
                  <button style={{ background: 'none', border: `1px solid ${C.border}`, borderRadius: 6, color: C.textSub, fontSize: 11, padding: '4px 10px', cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0, marginLeft: 12 }}>
                    View ↗
                  </button>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    )

    // Step 4 — Model Selection (renamed from Forecasting Method)
    if (step === 4) return (
      <div>
        <SectionTitle sub="Select the analytical model that best fits your planning objective.">
          Model Selection
        </SectionTitle>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {MODELS.map(({ id, name, tag, tagColor, desc, params }) => {
            const isSelected = state.selectedModel === id
            return (
              <div key={id} onClick={() => update('selectedModel', id)} style={{
                padding: '18px 20px', borderRadius: 12, cursor: 'pointer',
                background: isSelected ? C.accentLight : C.card,
                border: `1.5px solid ${isSelected ? C.accentBorder : C.border}`,
                transition: 'all 0.18s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: isSelected ? C.accent : C.text }}>{name}</div>
                  <Tag color={tagColor}>{tag}</Tag>
                  {isSelected && <Tag color="accent">Selected</Tag>}
                </div>
                <p style={{ margin: '0 0 12px', fontSize: 13, color: C.textMid, lineHeight: 1.6 }}>{desc}</p>
                <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                  {params.map(p => (
                    <span key={p} style={{ fontSize: 10.5, color: C.textSub, background: 'rgba(255,255,255,0.05)', border: `1px solid ${C.border}`, borderRadius: 4, padding: '2px 8px' }}>{p}</span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )

    // Step 5 — Constraints & Assumptions
    if (step === 5) return (
      <div>
        <SectionTitle sub="Set the financial, operational, and policy constraints that govern the model run.">
          Constraints & Assumptions
        </SectionTitle>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <FieldSelect label="Budget Envelope" value={state.constraints.budget} onChange={v => updateConstraint('budget', v)}
            options={['$10M', '$25M', '$50M', '$100M', '$250M', '$500M+']}/>
          <FieldSelect label="Planning Timeline" value={state.constraints.timeline} onChange={v => updateConstraint('timeline', v)}
            options={['6 months', '12 months', '2 years', '5 years', '10 years']}/>
        </div>

        <Card style={{ marginBottom: 16 }}>
          <Label>Policy Alignment</Label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 4 }}>
            {['Aligned with CER 2050', 'Net-zero by 2035', 'Current Policy Only', 'Custom'].map(opt => {
              const isSel = state.constraints.policy === opt
              return (
                <div key={opt} onClick={() => updateConstraint('policy', opt)} style={{
                  padding: '10px 12px', borderRadius: 8, cursor: 'pointer', textAlign: 'center',
                  background: isSel ? C.accentLight : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${isSel ? C.accentBorder : C.border}`,
                  fontSize: 12, fontWeight: isSel ? 600 : 400, color: isSel ? C.accent : C.textMid,
                  transition: 'all 0.15s',
                }}>{opt}</div>
              )
            })}
          </div>
        </Card>

        <Card>
          <Label>Model Assumptions</Label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
            {[
              { label: 'Discount Rate', value: '7.5%' },
              { label: 'Demand Elasticity', value: 'Low (−0.15)' },
              { label: 'Reserve Margin', value: '15%' },
              { label: 'Carbon Price (2035)', value: '$170 / tCO₂' },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 14px', background: 'rgba(255,255,255,0.03)', border: `1px solid ${C.border}`, borderRadius: 8 }}>
                <span style={{ fontSize: 13, color: C.textMid }}>{label}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    )

    // Step 6 — Readiness Review
    if (step === 6) return (
      <div>
        <SectionTitle sub="Review your scenario configuration before running the model.">
          Readiness Review
        </SectionTitle>

        {[
          {
            section: 'Objective',
            items: [
              { label: 'Scenario Name', value: state.scenarioName },
              { label: 'Business Objective', value: state.businessObjective },
              { label: 'Geography', value: state.geography },
              { label: 'Planning Horizon', value: state.horizon },
            ],
          },
          {
            section: 'Data Sources',
            items: SOURCE_TILES.filter(t => state.connectedSources.includes(t.id)).map(t => ({
              label: t.name, value: `${t.datasets.length} datasets connected`,
            })),
            emptyMsg: 'No data sources connected.',
          },
          {
            section: 'Model & Constraints',
            items: [
              { label: 'Model', value: MODELS.find(m => m.id === state.selectedModel)?.name || '—' },
              { label: 'Budget', value: state.constraints.budget },
              { label: 'Timeline', value: state.constraints.timeline },
              { label: 'Policy', value: state.constraints.policy },
            ],
          },
        ].map(({ section, items, emptyMsg }) => (
          <Card key={section} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: C.textSub, marginBottom: 12 }}>{section.toUpperCase()}</div>
            {items.length === 0 && emptyMsg
              ? <div style={{ fontSize: 12.5, color: C.textSub, fontStyle: 'italic' }}>{emptyMsg}</div>
              : items.map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: `1px solid ${C.border}` }}>
                  <span style={{ fontSize: 12.5, color: C.textSub }}>{label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{value}</span>
                </div>
              ))}
          </Card>
        ))}

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '12px 16px', background: C.successBg, border: `1px solid rgba(74,222,128,0.25)`, borderRadius: 10 }}>
          <span style={{ fontSize: 16 }}>✓</span>
          <span style={{ fontSize: 13, color: C.success }}>All required fields are complete. You're ready to run the scenario.</span>
        </div>
      </div>
    )

    // Step 7 — Run Scenario
    if (step === 7) return (
      <div>
        <SectionTitle sub="Execute the model run. This process typically completes in under 30 seconds.">
          Run Scenario
        </SectionTitle>

        {!state.runComplete && (
          <Card style={{ marginBottom: 20, textAlign: 'center', padding: '36px 24px' }}>
            <div style={{ fontSize: 13.5, color: C.textMid, marginBottom: 22 }}>
              Scenario: <strong style={{ color: C.text }}>{state.scenarioName}</strong> · {state.geography} · {state.businessObjective}
            </div>
            <Btn variant="amber" onClick={runModel} disabled={running}>
              {running ? 'RUNNING...' : 'RUN SCENARIO'}
            </Btn>
          </Card>
        )}

        {(logs.length > 0 || state.runComplete) && (
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: C.textSub }}>EXECUTION LOG</div>
              {state.runComplete && <Tag color="success">COMPLETE</Tag>}
            </div>

            {running && (
              <div style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 11, color: C.textSub }}>Progress</span>
                  <span style={{ fontSize: 11, color: C.accent }}>{progress}%</span>
                </div>
                <div style={{ height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${progress}%`, background: C.accent, borderRadius: 2, transition: 'width 0.4s ease' }}/>
                </div>
              </div>
            )}

            <div ref={logRef} style={{
              fontFamily: 'monospace', fontSize: 12, lineHeight: 1.7,
              background: 'rgba(0,0,0,0.3)', borderRadius: 8, padding: '12px 14px',
              maxHeight: 220, overflowY: 'auto', color: C.textMid,
            }}>
              {logs.map((l, i) => (
                <div key={i} style={{ color: i === logs.length - 1 && state.runComplete ? C.success : C.textMid }}>
                  <span style={{ color: C.textSub, marginRight: 8 }}>[{String(i + 1).padStart(2, '0')}]</span>{l}
                </div>
              ))}
              {running && <span style={{ color: C.accent }}>▋</span>}
            </div>
          </Card>
        )}
      </div>
    )

    // Step 8 — Results Dashboard
    if (step === 8) return (
      <div>
        <SectionTitle sub={`Capacity expansion results for ${state.scenarioName} — ${state.geography}, ${state.horizon}`}>
          Results Dashboard
        </SectionTitle>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
          {[
            { label: 'Required Capacity (2035)', value: '19.2 GW', delta: '+7.1 GW', color: C.accent },
            { label: 'Peak Demand (2035)', value: '20.1 GW', delta: '+6.8 GW', color: C.warning },
            { label: 'Reserve Margin', value: '4.7%', delta: '↓ needs 15%', color: C.error },
            { label: 'Expansion Cost', value: '$48.2B', delta: 'NPV 2025–2035', color: C.success },
          ].map(({ label, value, delta, color }) => (
            <Card key={label} style={{ padding: '14px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: 10.5, color: C.textSub, marginBottom: 6, lineHeight: 1.4 }}>{label}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color, marginBottom: 4 }}>{value}</div>
              <div style={{ fontSize: 10.5, color: C.textSub }}>{delta}</div>
            </Card>
          ))}
        </div>

        <Card style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: C.textSub, marginBottom: 14 }}>CAPACITY FORECAST (GW) — 2025–2035</div>
          <ForecastChart/>
          <div style={{ display: 'flex', gap: 16, marginTop: 10, justifyContent: 'center' }}>
            {[{ color: C.warning, label: 'Demand' }, { color: C.accent, label: 'Expansion' }, { color: 'rgba(255,255,255,0.35)', label: 'Baseline' }].map(({ color, label }) => (
              <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: C.textSub }}>
                <span style={{ width: 18, height: 2.5, background: color, borderRadius: 2, display: 'inline-block' }}/>
                {label}
              </span>
            ))}
          </div>
        </Card>

        <Card>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: C.textSub, marginBottom: 14 }}>CAPACITY BY SCENARIO (GW AT {state.horizon})</div>
          <CapacityBarChart/>
        </Card>
      </div>
    )

    // Step 9 — Report Export
    if (step === 9) return (
      <div>
        <SectionTitle sub="Download or share your scenario results.">
          Report Export
        </SectionTitle>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 20 }}>
          {[
            { icon: '📄', label: 'Executive Summary', format: 'PDF', desc: '3-page briefing with key findings and charts' },
            { icon: '📊', label: 'Full Results Pack', format: 'XLSX', desc: 'All scenario outputs with raw model data' },
            { icon: '🗂️', label: 'Scenario Archive', format: 'JSON', desc: 'Complete model config and outputs for replay' },
          ].map(({ icon, label, format, desc }) => (
            <Card key={label} style={{ textAlign: 'center', padding: '22px 16px' }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: C.text, marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 11, color: C.textSub, marginBottom: 14, lineHeight: 1.5 }}>{desc}</div>
              <Btn variant="ghost" style={{ width: '100%', justifyContent: 'center' }}>Download {format}</Btn>
            </Card>
          ))}
        </div>

        <Card>
          <Label>Share Scenario</Label>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 4 }}>
            <div style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: `1px solid ${C.border}`, borderRadius: 8, padding: '9px 14px', fontSize: 12.5, color: C.textSub, fontFamily: 'monospace' }}>
              npx.ai/scenario/bruce-expansion-2035-a3f9k
            </div>
            <Btn>Copy Link</Btn>
          </div>
        </Card>
      </div>
    )

    return null
  }

  // ── Page shell ─────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: '100vh', background: C.bg, display: 'flex', flexDirection: 'column', color: '#fff' }}>
      <Navbar onNavigate={onNavigate}/>

      {/* Breadcrumb */}
      <div style={{ padding: '14px 32px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', color: C.textSub, fontSize: 12.5, cursor: 'pointer', padding: 0 }}>Home</button>
        <span style={{ color: C.textSub, fontSize: 12 }}>›</span>
        <span style={{ fontSize: 12.5, color: C.accent, fontWeight: 600 }}>Scenario Intelligence Studio</span>
        <span style={{ marginLeft: 'auto' }}>
          <Tag color="accent">{state.businessObjective}</Tag>
        </span>
      </div>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <Sidebar/>

        {/* Main content area */}
        <div style={{ flex: 1, padding: '32px 36px', overflowY: 'auto' }}>
          <StepContent/>

          {/* Nav footer */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginTop: 32, paddingTop: 20, borderTop: `1px solid ${C.border}`,
          }}>
            <Btn variant="ghost" onClick={() => setStep(s => Math.max(1, s - 1))} disabled={step === 1}>
              ← Back
            </Btn>
            <span style={{ fontSize: 12, color: C.textSub }}>Step {step} of {TOTAL_STEPS}</span>
            {step < TOTAL_STEPS
              ? <Btn onClick={() => { if (canProceed()) setStep(s => s + 1) }} disabled={!canProceed()}>
                  {step === 7 && !state.runComplete ? 'Run scenario to continue' : 'Next →'}
                </Btn>
              : <Btn variant="ghost" onClick={() => onNavigate('home')}>Back to Home</Btn>
            }
          </div>
        </div>
      </div>
    </div>
  )
}
