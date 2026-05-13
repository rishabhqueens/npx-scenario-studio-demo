import { useState } from 'react'

const NAV_LINKS = ['Services', 'Playbook', 'Launch', 'Forum', 'Support']

function HexLogo({ size = 32 }) {
  const r = size * 0.44
  const cx = size / 2
  const cy = size / 2
  const pts = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 6
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`
  }).join(' ')
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
      <polygon points={pts} stroke="rgba(255,255,255,0.85)" strokeWidth="1.4" fill="none" />
      <text
        x={cx} y={cy + 3.5}
        textAnchor="middle"
        fill="white"
        fontSize={size * 0.26}
        fontWeight="700"
        fontFamily="Inter, sans-serif"
        letterSpacing="0.5"
      >
        NPX
      </text>
    </svg>
  )
}

export default function Navbar({ onNavigate, currentPage = 'home' }) {
  const [hovered, setHovered] = useState(null)

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 100,
      height: 64,
      display: 'flex',
      alignItems: 'center',
      padding: '0 32px',
      background: 'rgba(7, 11, 32, 0.7)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
    }}>
      {/* Logo */}
      <button
        onClick={() => onNavigate('home')}
        style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'none', border: 'none', color: 'white',
          cursor: 'pointer', padding: 0,
        }}
      >
        <HexLogo size={34} />
        <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '0.02em' }}>
          NPX{' '}
          <span style={{ fontSize: 13, fontWeight: 400, color: 'rgba(255,255,255,0.65)' }}>ai</span>
        </span>
      </button>

      {/* Center nav links */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center',
        justifyContent: 'center', gap: 36,
      }}>
        {NAV_LINKS.map(link => (
          <button
            key={link}
            onMouseEnter={() => setHovered(link)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: 'none', border: 'none',
              color: hovered === link ? 'white' : 'rgba(255,255,255,0.6)',
              fontSize: 13.5, fontWeight: 400, cursor: 'pointer',
              letterSpacing: '0.02em',
              transition: 'color 0.15s',
              padding: '4px 2px',
            }}
          >
            {link}
          </button>
        ))}
      </div>

      {/* User info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.75)', fontWeight: 400 }}>
          Rishabh Uniyal
        </span>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
          border: '1.5px solid rgba(255,255,255,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.95)',
          letterSpacing: '0.03em',
        }}>
          RU
        </div>
      </div>
    </nav>
  )
}
