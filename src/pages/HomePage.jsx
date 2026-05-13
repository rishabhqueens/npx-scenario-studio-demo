import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'

function DocIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="2" y="1" width="10" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <line x1="5" y1="5.5" x2="9" y2="5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="5" y1="8" x2="9" y2="8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="5" y1="10.5" x2="7.5" y2="10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M10 1v3h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}

function BookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 3C2 3 4 2 8 2s6 1 6 1v10s-2-1-6-1-6 1-6 1V3z" stroke="currentColor" strokeWidth="1.3"/>
      <line x1="8" y1="2" x2="8" y2="12" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  )
}

function TrendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <polyline points="1,12 5,7 8,9 12,4 15,5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="11,4 15,4 15,8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function BrainIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M5 6.5C5 5 6.5 4 8 4s3 1 3 2.5c0 1-0.7 1.8-1.5 2.2V11H6.5V8.7C5.7 8.3 5 7.5 5 6.5z" stroke="currentColor" strokeWidth="1.1"/>
      <line x1="6.5" y1="11" x2="9.5" y2="11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}

function HexIcon({ size = 18 }) {
  const r = size * 0.42
  const cx = size / 2, cy = size / 2
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 6
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`
  }).join(' ')
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <polygon points={pts} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2"/>
    </svg>
  )
}

const MAIN_BUTTONS = [
  { label: 'GENERATE', Icon: DocIcon, page: null },
  { label: 'KNOWLEDGE HUB', Icon: BookIcon, page: null },
  { label: 'INSIGHTS', Icon: TrendIcon, page: null },
]

const RECENT_CARDS = ['Onboarding', 'Summary', 'Work plan']

export default function HomePage({ onNavigate }) {
  const [hoveredBtn, setHoveredBtn] = useState(null)
  const [hoveredCard, setHoveredCard] = useState(null)
  const [hoveredScenario, setHoveredScenario] = useState(false)

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 50% 25%, #1c2660 0%, #0e1440 40%, #080d24 100%)',
      display: 'flex',
      flexDirection: 'column',
      color: '#fff',
    }}>
      <Navbar onNavigate={onNavigate} />

      {/* Main content */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 140,
        paddingBottom: 60,
      }}>
        {/* Heading */}
        <h1 style={{
          fontSize: 34,
          fontWeight: 300,
          letterSpacing: '0.01em',
          color: 'rgba(255,255,255,0.92)',
          marginBottom: 48,
          textAlign: 'center',
        }}>
          Hello, how can I help you today?
        </h1>

        {/* Primary CTA buttons */}
        <div style={{
          display: 'flex',
          gap: 20,
          marginBottom: 22,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {MAIN_BUTTONS.map(({ label, Icon }) => (
            <button
              key={label}
              onMouseEnter={() => setHoveredBtn(label)}
              onMouseLeave={() => setHoveredBtn(null)}
              style={{
                width: 220,
                height: 52,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 9,
                background: hoveredBtn === label ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)',
                border: `1.5px solid ${hoveredBtn === label ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.45)'}`,
                borderRadius: 28,
                color: hoveredBtn === label ? 'white' : 'rgba(255,255,255,0.78)',
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: '0.12em',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>

        {/* Scenario Intelligence Studio — standout amber CTA */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 44, width: 700, maxWidth: '90vw' }}>
          <button
            onMouseEnter={() => setHoveredScenario(true)}
            onMouseLeave={() => setHoveredScenario(false)}
            onClick={() => onNavigate('scenario')}
            style={{
              flex: 1,
              height: 52,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              background: hoveredScenario
                ? 'linear-gradient(90deg, rgba(245,158,11,0.28) 0%, rgba(217,119,6,0.28) 100%)'
                : 'linear-gradient(90deg, rgba(245,158,11,0.12) 0%, rgba(217,119,6,0.12) 100%)',
              border: `1.5px solid ${hoveredScenario ? 'rgba(251,191,36,0.8)' : 'rgba(251,191,36,0.45)'}`,
              borderRadius: 28,
              color: hoveredScenario ? '#fbbf24' : 'rgba(251,191,36,0.82)',
              fontSize: 11.5,
              fontWeight: 600,
              letterSpacing: '0.12em',
              cursor: 'pointer',
              transition: 'all 0.18s ease',
              position: 'relative',
            }}
          >
            <BrainIcon />
            SCENARIO INTELLIGENCE STUDIO
            <span style={{
              position: 'absolute',
              right: 18,
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: 'rgba(245,158,11,0.9)',
              background: 'rgba(245,158,11,0.15)',
              border: '1px solid rgba(245,158,11,0.35)',
              borderRadius: 4,
              padding: '2px 7px',
            }}>
              NEW
            </span>
          </button>
          <button
            onClick={() => onNavigate('about')}
            style={{
              height: 52, padding: '0 22px',
              background: 'linear-gradient(90deg, rgba(52,211,153,0.14) 0%, rgba(16,185,129,0.14) 100%)',
              border: '1.5px solid rgba(52,211,153,0.55)',
              borderRadius: 28,
              color: '#34d399',
              fontSize: 11.5, fontWeight: 700,
              letterSpacing: '0.1em',
              cursor: 'pointer',
              transition: 'all 0.15s',
              whiteSpace: 'nowrap',
            }}
          >
            READ HERE! ↗
          </button>
        </div>

        {/* RECENT section */}
        <div style={{ width: '100%', maxWidth: 700, padding: '0 24px' }}>
          <h3 style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.14em',
            color: 'rgba(255,255,255,0.85)',
            marginBottom: 14,
          }}>
            RECENT
          </h3>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {RECENT_CARDS.map(card => (
              <button
                key={card}
                onMouseEnter={() => setHoveredCard(card)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  flex: '1 1 180px',
                  minWidth: 160,
                  height: 52,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 18px',
                  background: hoveredCard === card ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${hoveredCard === card ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.13)'}`,
                  borderRadius: 10,
                  color: 'rgba(255,255,255,0.82)',
                  fontSize: 13.5,
                  fontWeight: 400,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {card}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 4l4 4-4 4" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
        paddingBottom: 24,
        opacity: 0.45,
      }}>
        <HexIcon size={16} />
        <span style={{ fontSize: 11.5, letterSpacing: '0.06em', color: 'rgba(255,255,255,0.8)' }}>
          Powered by NPX
        </span>
      </div>
    </div>
  )
}
