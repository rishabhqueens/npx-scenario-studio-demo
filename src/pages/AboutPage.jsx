import Navbar from '../components/Navbar.jsx'

const FEATURE_POINTS = [
  {
    icon: '→',
    accentColor: '#f59e0b',
    title: 'Extends NPX from current-state analysis to future-state planning',
    body: 'NPX already excels at helping users explore datasets, generate insights, and support present-day decisions. Scenario Intelligence Studio adds a new layer — forecasting future outcomes, comparing planning scenarios, and reasoning under real-world constraints. It turns NPX from an analytical tool into a strategic planning platform.',
  },
  {
    icon: '⬡',
    accentColor: '#7c83f5',
    title: 'Creates a guided workflow for better decision-making',
    body: 'Rather than asking users to upload data and manually guess what model to use, the feature starts with the user\'s objective — capacity expansion, outage planning, demand forecasting. It then guides them step by step through a readiness checklist, compatible data selection, model choice, constraints, and final reporting. The result is structured, reproducible decisions rather than ad hoc analysis.',
  },
  {
    icon: '◈',
    accentColor: '#34d399',
    title: 'Brings multiple data ecosystems into one planning workspace',
    body: 'Users can combine public datasets (NRCan, Statistics Canada, IESO, CER), enterprise systems, manual uploads, and existing NPX indexed datasets in a single scenario. This positions NPX as a central orchestration layer rather than a single-dataset AI interface — more valuable, more sticky, and harder to replace.',
  },
  {
    icon: '⊕',
    accentColor: '#06b6d4',
    title: 'Drives horizontal growth through partner integrations',
    body: 'By supporting external data connectors, partner-validated planning models, API-connected services, and SDK uploads, Scenario Intelligence Studio opens a path for NPX to grow through ecosystem partnerships. Other data providers, model vendors, and research institutions can plug into the platform — creating a network effect that strengthens NPX\'s position over time.',
  },
  {
    icon: '✦',
    accentColor: '#f472b6',
    title: 'Strengthens vertical growth through research and government credibility',
    body: 'In regulated industries, trust matters as much as functionality. By incorporating approved policy datasets, research-grade planning models, and partnerships with government or research agencies — Natural Resources Canada, Canada Energy Regulator, Energy Modelling Hub — NPX can deepen its credibility and position itself as a serious planning and decision-support platform in sectors where the stakes are high.',
  },
]

export default function AboutPage({ onNavigate }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 50% 15%, #1a2258 0%, #0d1235 55%, #07091f 100%)',
      color: '#fff',
      fontFamily: 'Inter, -apple-system, sans-serif',
    }}>
      <Navbar onNavigate={onNavigate} />

      {/* Breadcrumb */}
      <div style={{
        height: 46, marginTop: 64,
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', padding: '0 40px', gap: 10,
      }}>
        <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.45)', fontSize: 12.5, cursor: 'pointer' }}>
          ← Home
        </button>
        <span style={{ color: 'rgba(255,255,255,0.15)' }}>›</span>
        <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.7)' }}>About Scenario Intelligence Studio</span>
      </div>

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '52px 40px 80px' }}>

        {/* Header */}
        <div style={{ marginBottom: 52, borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 40 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '4px 12px', borderRadius: 20,
            background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.35)',
            fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: '#f59e0b',
            marginBottom: 18,
          }}>
            NEW FEATURE · SCENARIO INTELLIGENCE STUDIO
          </div>
          <h1 style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.25, marginBottom: 16, color: '#fff' }}>
            A new planning layer for NPX AI
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, maxWidth: 640 }}>
            Scenario Intelligence Studio extends NPX from current-state AI analysis to future-state scenario planning — guided, governed, and built for regulated industries.
          </p>
        </div>

        {/* Feature points */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, marginBottom: 56 }}>
          {FEATURE_POINTS.map((point, i) => (
            <div key={i} style={{
              display: 'flex', gap: 20,
              padding: '24px 26px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 14,
              borderLeft: `3px solid ${point.accentColor}`,
            }}>
              <div style={{
                width: 36, height: 36, flexShrink: 0, borderRadius: 9,
                background: point.accentColor + '18',
                border: `1px solid ${point.accentColor}40`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, color: point.accentColor,
              }}>
                {point.icon}
              </div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: '#fff', marginBottom: 10, lineHeight: 1.4 }}>
                  {point.title}
                </h3>
                <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
                  {point.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Author note */}
        <div style={{
          padding: '28px 32px', borderRadius: 14,
          background: 'rgba(124,131,245,0.08)',
          border: '1px solid rgba(124,131,245,0.25)',
          marginBottom: 48,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, fontWeight: 700, color: '#fff', flexShrink: 0,
            }}>
              RU
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#fff' }}>Rishabh Uniyal</div>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.5)' }}>Product Manager · Previously Energy Modelling Hub</div>
            </div>
          </div>
          <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.65)', lineHeight: 1.85 }}>
            This idea is especially meaningful to me because it closely reflects my previous work at the{' '}
            <span style={{ color: '#a5b4fc', fontWeight: 500 }}>Energy Modelling Hub</span>, where I helped connect structured data foundations, modelling workflows, and decision-support interfaces into one governed platform. In that sense, Scenario Intelligence Studio is not just a feature idea — it is a proven product pattern adapted to NPX's context and user base.
          </p>
        </div>

        {/* Workflow CTA */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 56 }}>
          <button
            onClick={() => onNavigate('scenario')}
            style={{
              padding: '13px 28px', borderRadius: 10,
              background: 'rgba(245,158,11,0.15)',
              border: '1.5px solid rgba(251,191,36,0.5)',
              color: '#fbbf24', fontSize: 13, fontWeight: 600,
              letterSpacing: '0.05em', cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            Launch Scenario Intelligence Studio →
          </button>
          <button
            onClick={() => onNavigate('home')}
            style={{
              padding: '13px 24px', borderRadius: 10,
              background: 'rgba(255,255,255,0.03)',
              border: '1.5px solid rgba(255,255,255,0.12)',
              color: 'rgba(255,255,255,0.55)', fontSize: 13, fontWeight: 500,
              cursor: 'pointer', transition: 'all 0.15s',
            }}
          >
            Back to Home
          </button>
        </div>

        {/* Resume section */}
        <div>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: 18,
          }}>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 4 }}>
                Resume — Rishabh Uniyal
              </h2>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Product Manager</p>
            </div>
            <a
              href="/resume.pdf"
              download="Rishabh_Uniyal_PM_Resume.pdf"
              style={{
                padding: '8px 18px', borderRadius: 8,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'rgba(255,255,255,0.7)', fontSize: 12.5,
                textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6,
                transition: 'all 0.15s',
              }}
            >
              ↓ Download PDF
            </a>
          </div>
          <div style={{
            borderRadius: 12, overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.1)',
            background: '#fff',
            height: 860,
          }}>
            <iframe
              src="/resume.pdf#toolbar=0&navpanes=0&scrollbar=1&view=FitH"
              title="Rishabh Uniyal Resume"
              style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
