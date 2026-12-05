import { useRef, useEffect, useState } from 'react'
import { useInView } from '../hooks/useInView'
import { Briefcase, GraduationCap, Rocket, Code2, MapPin, Mail, Github, Linkedin, Download } from 'lucide-react'

/* ── DATA ── */
const TIMELINE = [
  {
    type: 'work',
    icon: <Briefcase size={16} />,
    year: 'Aug 2026 – Present',
    title: 'Java Developer',
    org: 'Vibe Internet Solutions · Mohali, Punjab',
    desc: "Engineering enterprise features for ITC's Laboratory Information Management System (LIMS) on Angular 15 and a distributed multi-service Java Spring backend. Delivered MIS, TDS & Forecast modules end to end, with metadata-driven, configuration-first design and MongoDB-backed data layers.",
    color: '#f59e0b',
    badge: 'Current',
  },
  {
    type: 'work',
    icon: <Briefcase size={16} />,
    year: 'Apr 2025 – Apr 2026',
    title: 'Full Stack Java Developer',
    org: 'Uncodemy · Noida, UP',
    desc: 'Built and deployed full-stack apps with Spring Boot, MySQL and React. REST APIs with validation, pagination and Spring Security + JWT (RBAC). Lazy loading & code splitting gave ~20% faster page loads. Containerized with Docker and deployed on AWS EC2, S3 and CloudFront.',
    color: '#6366f1',
    badge: '1.1 yrs',
  },
  {
    type: 'project',
    icon: <Rocket size={16} />,
    year: 'Project',
    title: 'StubLine — Real-Time Event Booking',
    org: 'Spring Boot · Redis · Kafka · WebSocket',
    desc: 'Real-time seat booking with Redis distributed locking and live WebSocket seat sync, Razorpay payments with HMAC verification, and Kafka-driven PDF ticket & QR generation.',
    color: '#06b6d4',
  },
  {
    type: 'project',
    icon: <Code2 size={16} />,
    year: 'Project',
    title: 'AI Email Assistant — Chrome Extension',
    org: 'React · Spring Boot · Gemini AI · AWS',
    desc: 'Chrome Extension (Manifest V3) + web app for context-aware, tone-optimized email replies via Gemini AI. Deployed on AWS EC2, S3 and CloudFront with HTTPS & CDN.',
    color: '#84cc16',
  },
  {
    type: 'edu',
    icon: <GraduationCap size={16} />,
    year: '2022 – 2024',
    title: 'Master of Computer Application (MCA)',
    org: 'AKTU — Dr. A.P.J. Abdul Kalam Technical University',
    desc: 'Specialized in software engineering, data structures, and full-stack web development. Built a strong foundation in Java and object-oriented programming.',
    color: '#a855f7',
  },
]

const INFO_CARDS = [
  { icon: <MapPin size={15} />,    label: 'Location',  value: 'Mohali, Punjab' },
  { icon: <Briefcase size={15} />, label: 'Experience', value: '1.4 Years' },
  { icon: <Mail size={15} />,      label: 'Email',      value: 'gangwar030@gmail.com', href: 'mailto:gangwar030@gmail.com' },
]

/* ── TIMELINE ITEM ── */
function TimelineItem({ item, index }) {
  const [ref, inView] = useInView()
  const isLeft = index % 2 === 0

  return (
    <div
      ref={ref}
      className="tl-row"
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 48px 1fr',
        gap: '0 0',
        marginBottom: '8px',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`,
      }}
    >
      {/* Left content */}
      <div className="tl-side tl-left" style={{ padding: '0 24px 0 0', display: 'flex', justifyContent: 'flex-end' }}>
        {isLeft ? <TimelineCard item={item} align="right" /> : <div />}
      </div>

      {/* Center spine */}
      <div className="tl-spine" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Dot */}
        <div style={{
          width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0,
          background: `${item.color}1a`, border: `2px solid ${item.color}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: item.color, zIndex: 2, position: 'relative',
          boxShadow: `0 0 16px ${item.color}40`,
        }}>
          {item.icon}
        </div>
        {/* Line down */}
        <div style={{ width: '2px', flex: 1, background: 'linear-gradient(180deg, #1e1e35 0%, transparent 100%)', minHeight: '40px' }} />
      </div>

      {/* Right content */}
      <div className="tl-side tl-right" style={{ padding: '0 0 0 24px' }}>
        {!isLeft ? <TimelineCard item={item} align="left" /> : <div />}
      </div>
    </div>
  )
}

function TimelineCard({ item, align }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className="tl-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'rgba(20,20,36,0.95)' : 'rgba(14,14,26,0.8)',
        border: `1px solid ${hovered ? item.color + '60' : '#1e1e35'}`,
        borderRadius: '14px', padding: '18px 20px',
        maxWidth: '340px', width: '100%',
        textAlign: align === 'right' ? 'right' : 'left',
        transition: 'all 0.3s ease',
        boxShadow: hovered ? `0 8px 32px ${item.color}20` : 'none',
      }}
    >
      <div className="tl-meta" style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: align === 'right' ? 'flex-end' : 'flex-start', marginBottom: '6px' }}>
        <span style={{ fontSize: '11px', color: item.color, fontWeight: 600, letterSpacing: '0.5px' }}>{item.year}</span>
        {item.badge && (
          <span style={{ fontSize: '10px', padding: '2px 8px', borderRadius: '10px', background: `${item.color}20`, color: item.color, fontWeight: 600 }}>
            {item.badge}
          </span>
        )}
      </div>
      <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#f1f5f9', marginBottom: '3px', lineHeight: 1.3 }}>{item.title}</h4>
      <p style={{ fontSize: '12px', color: item.color, fontWeight: 500, marginBottom: '8px' }}>{item.org}</p>
      <p style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.6 }}>{item.desc}</p>
    </div>
  )
}

/* ── PHOTO CARD ── */
function PhotoCard({ inView }) {
  const cardRef = useRef(null)

  const onMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(600px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`
  }
  const onLeave = () => { if (cardRef.current) cardRef.current.style.transform = 'perspective(600px) rotateY(0deg) rotateX(0deg)' }

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transformStyle: 'preserve-3d',
        transition: 'transform 0.15s ease',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateX(0)' : 'translateX(-40px)',
        transitionProperty: 'opacity, transform',
        transitionDuration: '0.8s',
      }}
    >
      {/* Glow ring */}
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <div style={{
          position: 'absolute', inset: '-3px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #6366f1, #a855f7, #06b6d4)',
          animation: 'spin 6s linear infinite',
          zIndex: 0,
        }} />
        <img
          src="https://avatars.githubusercontent.com/u/149433023?v=4"
          alt="Ajay Gangwar"
          width="180" height="180" loading="lazy"
          style={{
            width: '180px', height: '180px', borderRadius: '50%',
            objectFit: 'cover', position: 'relative', zIndex: 1,
            border: '4px solid #05050f',
          }}
        />
        {/* Online dot */}
        <div style={{
          position: 'absolute', bottom: '12px', right: '8px',
          width: '20px', height: '20px', borderRadius: '50%',
          background: '#84cc16', border: '3px solid #05050f', zIndex: 2,
          boxShadow: '0 0 10px rgba(132,204,22,0.6)',
        }} />
      </div>

      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
    </div>
  )
}

/* ── MAIN COMPONENT ── */
export default function About() {
  const [sectionRef, inView] = useInView()

  return (
    <section id="about" style={{ background: '#05050f', padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Background glow */}
      <div style={{ position:'absolute', width:'600px', height:'600px', borderRadius:'50%', background:'radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 70%)', top:'0', right:'-100px', pointerEvents:'none' }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Section header */}
        <div ref={sectionRef} style={{ textAlign: 'center', marginBottom: '70px' }}>
          <span style={{
            display: 'inline-block', fontSize: '11px', fontWeight: 600,
            letterSpacing: '2.5px', textTransform: 'uppercase', color: '#6366f1',
            marginBottom: '12px', opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.5s ease',
          }}>
            About Me
          </span>
          <h2 style={{
            fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800,
            color: '#f1f5f9', lineHeight: 1.1, letterSpacing: '-1.5px',
            opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.6s ease 0.1s',
          }}>
            My{' '}
            <span style={{ background:'linear-gradient(135deg,#6366f1,#a855f7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
              Journey
            </span>
          </h2>
        </div>

        {/* Top: Photo + Bio */}
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '60px', alignItems: 'center', marginBottom: '80px' }}
             className="about-top-grid">
          <PhotoCard inView={inView} />

          <div style={{
            opacity: inView ? 1 : 0, transform: inView ? 'translateX(0)' : 'translateX(40px)',
            transition: 'all 0.8s ease 0.2s',
          }}>
            <h3 style={{ fontSize: '26px', fontWeight: 700, color: '#f1f5f9', marginBottom: '14px', letterSpacing: '-0.5px' }}>
              Hi, I'm Ajay 👋
            </h3>
            <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.8, marginBottom: '20px' }}>
              A <strong style={{color:'#818cf8'}}>Full Stack Java Developer</strong> with 1.4 years of hands-on experience
              building scalable web applications. Currently a <strong style={{color:'#818cf8'}}>Java Developer at Vibe Internet Solutions</strong>, working on an enterprise
              Angular + Spring platform. I love bridging backend power with clean frontend experiences.
            </p>
            <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.8, marginBottom: '28px' }}>
              I've shipped <strong style={{color:'#818cf8'}}>AI-integrated products</strong> using Gemini API,
              built Chrome Extensions, and deployed production-grade apps on <strong style={{color:'#818cf8'}}>AWS EC2, S3 & CloudFront</strong>.
              Passionate about clean architecture and solving real-world problems.
            </p>

            {/* Info cards */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '24px' }}>
              {INFO_CARDS.map(c => (
                <div key={c.label} style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '8px 14px', borderRadius: '8px',
                  background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)',
                }}>
                  <span style={{ color: '#6366f1' }}>{c.icon}</span>
                  <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                    <span style={{ color: '#64748b', marginRight: '4px' }}>{c.label}:</span>
                    {c.href ? <a href={c.href} style={{ color: '#94a3b8', textDecoration: 'none' }}>{c.value}</a> : c.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Social + Resume */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {[
                { href:'https://github.com/MrAjayGangwar2001', icon:<Github size={15}/>, label:'GitHub' },
                { href:'https://linkedin.com/in/ajay-gangwar-5234b2268', icon:<Linkedin size={15}/>, label:'LinkedIn' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{
                    display:'flex', alignItems:'center', gap:'6px', padding:'8px 14px',
                    borderRadius:'8px', background:'rgba(14,14,26,0.8)', border:'1px solid #1e1e35',
                    color:'#94a3b8', textDecoration:'none', fontSize:'13px', fontWeight:500,
                    transition:'all 0.2s',
                  }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor='#6366f1';e.currentTarget.style.color='#818cf8'}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor='#1e1e35';e.currentTarget.style.color='#94a3b8'}}
                >
                  {s.icon} {s.label}
                </a>
              ))}
              <a href="/AjayResume.pdf" download="Ajay-Gangwar-Resume.pdf"
                style={{
                  display:'flex', alignItems:'center', gap:'6px', padding:'8px 18px',
                  borderRadius:'8px', background:'linear-gradient(135deg,#6366f1,#a855f7)',
                  color:'#fff', textDecoration:'none', fontSize:'13px', fontWeight:600,
                  transition:'opacity 0.2s',
                }}
                onMouseEnter={e=>e.currentTarget.style.opacity='0.85'}
                onMouseLeave={e=>e.currentTarget.style.opacity='1'}
              >
                <Download size={14}/> Resume
              </a>
            </div>
          </div>
        </div>

        {/* Timeline heading */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.5px' }}>
            Experience & <span style={{ background:'linear-gradient(135deg,#6366f1,#a855f7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Projects</span>
          </h3>
          <p style={{ fontSize: '13px', color: '#475569', marginTop: '6px' }}>Most recent first</p>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Center vertical line */}
          <div className="tl-line" style={{
            position: 'absolute', left: '50%', top: 0, bottom: 0,
            width: '2px', background: 'linear-gradient(180deg, #6366f1 0%, #a855f7 50%, transparent 100%)',
            transform: 'translateX(-50%)', zIndex: 0,
          }} />

          {TIMELINE.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} />
          ))}
        </div>

      </div>

      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 700px) {
          .about-top-grid { grid-template-columns: 1fr !important; text-align: center; }
          /* Timeline: single column with the spine on the left (cards were ~120px wide) */
          .tl-row   { grid-template-columns: 40px 1fr !important; column-gap: 14px !important; }
          .tl-spine { grid-column: 1; grid-row: 1; }
          .tl-side  { grid-column: 2; grid-row: 1; padding: 0 !important; justify-content: flex-start !important; pointer-events: none; }
          .tl-card  { max-width: none !important; text-align: left !important; pointer-events: auto; }
          .tl-meta  { justify-content: flex-start !important; }
          .tl-line  { left: 20px !important; }
        }
      `}</style>
    </section>
  )
}