import { useEffect, useState } from 'react'

const NAME = ['A','J','A','Y']

export default function LoadingScreen({ onDone }) {
  const [phase, setPhase] = useState('letters') // letters | bar | out

  useEffect(() => {
    // After letters animate in (0.5s each + stagger), show bar
    const t1 = setTimeout(() => setPhase('bar'), 450)
    // Fade out whole loader (kept short so the site feels fast)
    let t3
    const t2 = setTimeout(() => { setPhase('out'); t3 = setTimeout(onDone, 350) }, 1150)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onDone])

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 99999,
        background: '#05050f',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: '32px',
        transition: 'opacity 0.35s ease',
        opacity: phase === 'out' ? 0 : 1,
        pointerEvents: phase === 'out' ? 'none' : 'all',
      }}
    >
      {/* Letters */}
      <div style={{ display: 'flex', gap: '12px' }}>
        {NAME.map((l, i) => (
          <span
            key={i}
            className="loader-letter"
            style={{
              fontSize: '64px', fontWeight: 900,
              fontFamily: 'Inter, sans-serif',
              background: 'linear-gradient(135deg, #6366f1, #a855f7)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              animationDelay: `${i * 0.12}s`,
              textShadow: 'none',
            }}
          >
            {l}
          </span>
        ))}
      </div>

      {/* Subtitle */}
      <p style={{ color: '#475569', fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase' }}>
        Full Stack Java Developer
      </p>

      {/* Progress bar */}
      {phase !== 'letters' && (
        <div style={{ width: '160px', height: '2px', background: '#1e1e35', borderRadius: '1px', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #6366f1, #a855f7)',
              borderRadius: '1px',
              animation: 'loadBar 0.7s ease forwards',
            }}
          />
        </div>
      )}

      <style>{`
        @keyframes loadBar {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  )
}
