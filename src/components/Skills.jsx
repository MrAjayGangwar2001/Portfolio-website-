import { useEffect, useRef, useState } from 'react'
import { useInView } from '../hooks/useInView'

/* ── DATA ── */
const SKILL_CATEGORIES = [
  {
    label: 'Backend',
    color: '#6366f1',
    icon: '⚙️',
    skills: [
      { name: 'Java',            level: 82 },
      { name: 'Spring Boot',     level: 80 },
      { name: 'Spring Security', level: 76 },
      { name: 'Spring Data JPA', level: 78 },
      { name: 'Hibernate',       level: 76 },
      { name: 'REST APIs',       level: 85 },
      { name: 'Microservices',   level: 68 },
      { name: 'JWT / OAuth2',    level: 74 },
      { name: 'Apache Kafka',    level: 62 },
      { name: 'WebSocket/STOMP', level: 65 },
    ],
  },
  {
    label: 'Frontend',
    color: '#06b6d4',
    icon: '🖥️',
    skills: [
      { name: 'React.js',        level: 76 },
      { name: 'Angular',         level: 65 },
      { name: 'JavaScript ES6+', level: 80 },
      { name: 'HTML5 & CSS3',    level: 86 },
      { name: 'Bootstrap',       level: 85 },
      { name: 'Material UI',     level: 72 },
      { name: 'Redux',           level: 65 },
      { name: 'Tailwind CSS',    level: 70 },
    ],
  },
  {
    label: 'DevOps & Cloud',
    color: '#f59e0b',
    icon: '☁️',
    skills: [
      { name: 'Docker',          level: 72 },
      { name: 'AWS EC2',         level: 70 },
      { name: 'AWS S3',          level: 72 },
      { name: 'CloudFront',      level: 68 },
      { name: 'GitHub Actions',  level: 66 },
      { name: 'Vercel / Render', level: 78 },
    ],
  },
  {
    label: 'Tools & AI',
    color: '#84cc16',
    icon: '🤖',
    skills: [
      { name: 'Gemini AI API',   level: 74 },
      { name: 'MySQL',           level: 80 },
      { name: 'MongoDB',         level: 70 },
      { name: 'Redis',           level: 66 },
      { name: 'Git & GitHub',    level: 83 },
      { name: 'Postman',         level: 82 },
      { name: 'IntelliJ IDEA',   level: 84 },
      { name: 'Maven',           level: 76 },
      { name: 'Swagger/OpenAPI', level: 70 },
    ],
  },
]

const RADAR_POINTS = [
  { label: 'Backend',  value: 80 },
  { label: 'Frontend', value: 76 },
  { label: 'DevOps',   value: 70 },
  { label: 'Database', value: 80 },
  { label: 'AI / API', value: 74 },
  { label: 'Problem\nSolving', value: 80 },
]

/* ── RADAR CHART ── */
function RadarChart({ animated }) {
  const size    = 260
  const cx      = size / 2
  const cy      = size / 2
  const maxR    = 100
  const levels  = 4
  const n       = RADAR_POINTS.length
  const [prog, setProg] = useState(0)

  useEffect(() => {
    if (!animated) return
    let start = null
    const duration = 1200
    const step = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      setProg(p)
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [animated])

  const angle = (i) => (i / n) * 2 * Math.PI - Math.PI / 2

  const point = (i, r) => ({
    x: cx + r * Math.cos(angle(i)),
    y: cy + r * Math.sin(angle(i)),
  })

  // Level circles
  const levelPaths = Array.from({ length: levels }, (_, l) => {
    const r = (maxR / levels) * (l + 1)
    const pts = Array.from({ length: n }, (_, i) => point(i, r))
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ') + 'Z'
  })

  // Data polygon
  const dataPts = RADAR_POINTS.map((p, i) => point(i, (p.value / 100) * maxR * prog))
  const dataPath = dataPts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ') + 'Z'

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: 'visible' }}>
      {/* Level rings */}
      {levelPaths.map((d, l) => (
        <path key={l} d={d} fill="none" stroke="#1e1e35" strokeWidth="1" />
      ))}

      {/* Axis spokes */}
      {RADAR_POINTS.map((_, i) => {
        const outer = point(i, maxR)
        return <line key={i} x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="#1e1e35" strokeWidth="1" />
      })}

      {/* Data fill */}
      <path d={dataPath} fill="rgba(99,102,241,0.15)" stroke="#6366f1" strokeWidth="2"
        style={{ filter: 'drop-shadow(0 0 8px rgba(99,102,241,0.4))' }} />

      {/* Data dots */}
      {dataPts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill="#6366f1"
          style={{ filter: 'drop-shadow(0 0 6px rgba(99,102,241,0.8))' }} />
      ))}

      {/* Labels */}
      {RADAR_POINTS.map((pt, i) => {
        const outer = point(i, maxR + 24)
        return (
          <text key={i} x={outer.x} y={outer.y}
            textAnchor="middle" dominantBaseline="middle"
            style={{ fontSize: '11px', fill: '#94a3b8', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>
            {pt.label.split('\n').map((line, li) => (
              <tspan key={li} x={outer.x} dy={li === 0 ? 0 : 14}>{line}</tspan>
            ))}
          </text>
        )
      })}

    </svg>
  )
}

/* ── ANIMATED PROGRESS BAR ── */
function SkillBar({ name, level, color, delay, animated }) {
  const [width, setWidth] = useState(0)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    if (!animated) return
    const t = setTimeout(() => setWidth(level), delay)
    return () => clearTimeout(t)
  }, [animated, level, delay])

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '10px 12px', borderRadius: '10px',
        background: hovered ? 'rgba(20,20,36,0.9)' : 'transparent',
        border: `1px solid ${hovered ? color + '40' : 'transparent'}`,
        transition: 'all 0.2s ease', cursor: 'default',
      }}
    >
      <div style={{ marginBottom: '6px' }}>
        <span style={{ fontSize: '12.5px', fontWeight: 600, color: hovered ? '#f1f5f9' : '#94a3b8', transition: 'color 0.2s' }}>
          {name}
        </span>
      </div>
      <div style={{ height: '5px', background: '#1e1e35', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: '3px',
          background: `linear-gradient(90deg, ${color}, ${color}99)`,
          width: `${width}%`,
          transition: `width 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}ms`,
          boxShadow: hovered ? `0 0 8px ${color}60` : 'none',
        }} />
      </div>
    </div>
  )
}

/* ── CATEGORY TAB ── */
function CategoryTab({ cat, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: '7px',
        padding: "9px 18px", borderRadius: "10px", cursor: "pointer",
        background: active ? `${cat.color}18` : 'transparent',
        border: `1px solid ${active ? cat.color + '50' : '#1e1e35'}`,
        color: active ? cat.color : '#475569',
        fontSize: '13px', fontWeight: 600,
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={e => { if(!active) { e.currentTarget.style.borderColor = cat.color + '30'; e.currentTarget.style.color = '#94a3b8' } }}
      onMouseLeave={e => { if(!active) { e.currentTarget.style.borderColor = '#1e1e35'; e.currentTarget.style.color = '#475569' } }}
    >
      <span style={{ fontSize: '14px' }}>{cat.icon}</span>
      {cat.label}
    </button>
  )
}

/* ── BOTTOM STAT CARD ── */
function StatCard({ s, i }) {
  const [ref, vis] = useInView()
  return (
    <div ref={ref} style={{
      textAlign: 'center', padding: '20px',
      background: 'rgba(14,14,26,0.6)', borderRadius: '14px',
      border: `1px solid ${vis ? s.color + '30' : '#1e1e35'}`,
      opacity: vis ? 1 : 0, transform: vis ? 'translateY(0)' : 'translateY(20px)',
      transition: `all 0.6s ease ${i * 0.1}s`,
    }}>
      <div style={{ fontSize: '32px', fontWeight: 800, color: s.color, lineHeight: 1, letterSpacing: '-1px' }}>
        {s.val}<span style={{ fontSize: '16px' }}>{s.unit}</span>
      </div>
      <div style={{ fontSize: '12px', color: '#475569', marginTop: '6px', fontWeight: 500 }}>{s.label}</div>
    </div>
  )
}

/* ── MAIN ── */
export default function Skills() {
  const [sectionRef, inView] = useInView()
  const [activeIdx, setActiveIdx]   = useState(0)
  const [radarRef,  radarInView]    = useInView()

  const activeCat = SKILL_CATEGORIES[activeIdx]

  return (
    <section id="skills" style={{ background: '#07071a', padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* BG glow */}
      <div style={{ position:'absolute', width:'500px', height:'500px', borderRadius:'50%', background:'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)', bottom:'-100px', left:'-80px', pointerEvents:'none' }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Header */}
        <div ref={sectionRef} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ display:'inline-block', fontSize:'11px', fontWeight:600, letterSpacing:'2.5px', textTransform:'uppercase', color:'#6366f1', marginBottom:'12px', opacity: inView?1:0, transform: inView?'translateY(0)':'translateY(20px)', transition:'all 0.5s ease' }}>
            Technical Skills
          </span>
          <h2 style={{ fontSize:'clamp(32px,5vw,52px)', fontWeight:800, color:'#f1f5f9', lineHeight:1.1, letterSpacing:'-1.5px', opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(20px)', transition:'all 0.6s ease 0.1s' }}>
            What I{' '}
            <span style={{ background:'linear-gradient(135deg,#6366f1,#a855f7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
              Work With
            </span>
          </h2>
          <p style={{ fontSize:'14px', color:'#475569', marginTop:'12px', opacity:inView?1:0, transition:'all 0.6s ease 0.2s' }}>
            Skills I've built through real projects and production deployments
          </p>
        </div>

        {/* Main grid: Bars left, Radar right */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '48px', alignItems: 'start' }} className="skills-grid">

          {/* LEFT — Category tabs + skill bars */}
          <div>
            {/* Tabs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
              {SKILL_CATEGORIES.map((cat, i) => (
                <CategoryTab key={cat.label} cat={cat} active={activeIdx === i} onClick={() => setActiveIdx(i)} />
              ))}
            </div>

            {/* Skills list */}
            <div style={{
              background: 'rgba(14,14,26,0.6)', borderRadius: '16px',
              border: '1px solid #1e1e35', padding: '20px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #1e1e35' }}>
                <span style={{ fontSize: '18px' }}>{activeCat.icon}</span>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: activeCat.color, margin: 0 }}>{activeCat.label}</h3>
                <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#334155', background: '#0e0e1a', padding: '3px 10px', borderRadius: '10px', border: '1px solid #1e1e35' }}>
                  {activeCat.skills.length} skills
                </span>
              </div>

              <div style={{ display: 'grid', gap: '4px' }}>
                {activeCat.skills.map((skill, i) => (
                  <SkillBar
                    key={`${activeIdx}-${skill.name}`}
                    name={skill.name} level={skill.level}
                    color={activeCat.color} delay={i * 60} animated={inView}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Radar chart */}
          <div ref={radarRef} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
            opacity: radarInView ? 1 : 0, transform: radarInView ? 'scale(1)' : 'scale(0.85)',
            transition: 'all 0.8s ease',
          }}>
            <div style={{
              background: 'rgba(14,14,26,0.8)', borderRadius: '20px',
              border: '1px solid #1e1e35', padding: '28px 24px',
            }}>
              <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#334155', textAlign: 'center', marginBottom: '16px' }}>
                Skill Overview
              </p>
              <RadarChart animated={radarInView} />
            </div>

            {/* Quick tech tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', maxWidth: '300px' }}>
              {['Spring Boot', 'React.js', 'Angular', 'Docker', 'AWS', 'Redis', 'Kafka', 'MySQL', 'MongoDB', 'JWT'].map(t => (
                <span key={t} style={{
                  fontSize: '11px', padding: '4px 10px', borderRadius: '6px',
                  background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)',
                  color: '#818cf8', fontWeight: 500,
                }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginTop: '48px',
        }} className="stats-grid">
          {[
            { val: '1.4', unit: ' yrs', label: 'Professional Exp.', color: '#6366f1' },
            { val: '10+', unit: '',     label: 'Projects Built',    color: '#a855f7' },
            { val: '3',   unit: '',     label: 'Live Deployments',  color: '#06b6d4' },
            { val: '30+', unit: '',     label: 'Technologies Used', color: '#84cc16' },
          ].map((s, i) => <StatCard key={s.label} s={s} i={i} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid  { grid-template-columns: 1fr !important; }
          .stats-grid   { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  )
}