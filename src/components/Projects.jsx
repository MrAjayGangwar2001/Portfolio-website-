import { useState, useRef } from 'react'
import { useInView } from '../hooks/useInView'
import { Github, ExternalLink, Star, Layers, Zap, Globe, Chrome, Ticket, Inbox } from 'lucide-react'

/* ── DATA ── */
const PROJECTS = [
  {
    id: 1,
    title: 'StubLine',
    subtitle: 'Real-Time Event Booking & Payment Platform',
    desc: 'Real-time seat booking with Redis distributed locking to stop double-bookings, live WebSocket seat sync, Razorpay payments and Kafka-driven ticket generation.',
    longDesc: 'Redis distributed locking (SETNX) + WebSocket/STOMP for race-free, live seat booking. Razorpay with HMAC-SHA256 verification and webhook backup; Kafka-driven PDF ticket & QR generation; JWT/RBAC auth with OTP and Google OAuth.',
    tech: ['Java', 'Spring Boot', 'Spring Security (JWT)', 'MySQL', 'Redis', 'Apache Kafka', 'WebSocket', 'React', 'Razorpay', 'Docker'],
    github: 'https://github.com/MrAjayGangwar2001/StubLine-Event-Booking-Platform.git',
    live: null,
    icon: <Ticket size={22} />,
    accent: '#6366f1',
    gradient: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.1))',
    tag: 'Featured',
    tagColor: '#6366f1',
    stats: [{ label: 'Redis Lock', val: '✓' }, { label: 'Kafka', val: '✓' }, { label: 'Razorpay', val: '₹' }],
    size: 'large', // bento size
  },
  {
    id: 2,
    title: 'AI Email Assistant',
    subtitle: 'Chrome Extension + Web App',
    desc: 'AI-powered email assistant with context-aware, tone-optimized replies via Gemini Generative AI. Chrome Extension (Manifest V3) for AI replies right inside the inbox.',
    longDesc: 'React (Vite) → Spring Boot REST APIs → Gemini AI, shipped to AWS EC2/S3/CloudFront with HTTPS and CDN. Resolved production CORS and 403/405 routing issues.',
    tech: ['React (Vite)', 'Spring Boot', 'Gemini AI', 'AWS EC2', 'S3', 'CloudFront', 'Material UI', 'Chrome Ext MV3'],
    github: 'https://github.com/MrAjayGangwar2001/Email_Assisstant_App.git',
    live: 'https://email-assisstant-app.vercel.app',
    icon: <Chrome size={22} />,
    accent: '#a855f7',
    gradient: 'linear-gradient(135deg, rgba(168,85,247,0.13), rgba(99,102,241,0.08))',
    tag: 'AI · Live',
    tagColor: '#a855f7',
    stats: [{ label: 'AWS', val: '✓' }, { label: 'Chrome Ext', val: 'MV3' }, { label: 'Gemini', val: '✓' }],
    size: 'medium',
  },
  {
    id: 3,
    title: 'TradeFlow',
    subtitle: 'Portfolio & Transaction Management',
    desc: 'Real-time trade & wallet management system with modular REST APIs for orders, wallets, and transactions. JWT-secured with Spring Actuator health checks.',
    longDesc: 'Modular REST APIs for orders, wallets and transactions. JWT-based Spring Security, Spring Data JPA + Hibernate, and Actuator health checks for observability.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Spring Data JPA', 'Hibernate', 'MySQL', 'Lombok'],
    github: 'https://github.com/MrAjayGangwar2001/TradeFlow_SpringMVC_Project.git',
    live: 'https://tradeflow-project.onrender.com',
    icon: <Layers size={22} />,
    accent: '#06b6d4',
    gradient: 'linear-gradient(135deg, rgba(6,182,212,0.12), rgba(99,102,241,0.08))',
    tag: 'Live',
    tagColor: '#06b6d4',
    stats: [{ label: 'REST APIs', val: '✓' }, { label: 'JWT Auth', val: '✓' }, { label: 'Actuator', val: '✓' }],
    size: 'medium',
  },
  {
    id: 4,
    title: 'Mail Manager',
    subtitle: 'AI Email Intelligence System',
    desc: 'Self-hosted AI pipeline that triages Gmail: an LLM sorts every email into 6 categories, Spring Boot + PostgreSQL keep what matters, and Telegram sends instant alerts.',
    longDesc: 'n8n polls Gmail, Groq (Llama 3.1) sorts mail into 6 categories, Spring Boot + PostgreSQL keep what matters, and a Telegram bot alerts instantly. React PWA dashboard for triage.',
    tech: ['Java', 'Spring Boot', 'React (Vite)', 'PostgreSQL', 'n8n', 'Groq / LLM', 'Docker', 'PWA', 'Telegram Bot API'],
    github: 'https://github.com/MrAjayGangwar2001/AI-Email-Intelligence-System.git',
    live: null,
    icon: <Inbox size={22} />,
    accent: '#f59e0b',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.10), rgba(168,85,247,0.07))',
    tag: 'AI',
    tagColor: '#f59e0b',
    stats: [{ label: 'Categories', val: '6' }, { label: 'LLM', val: '✓' }, { label: 'PWA', val: '✓' }],
    size: 'medium',
  },
  {
    id: 5,
    title: 'Personal Portfolio',
    subtitle: 'React + Vite + Vercel',
    desc: 'This site: a fully responsive portfolio with smooth scrolling, an interactive hero, a skills radar, a Web3Forms contact form, and one-click resume download. Deployed on Vercel.',
    longDesc: 'Built with React (Vite) and Tailwind CSS using reusable components. Lenis smooth scrolling, canvas animations that pause when off screen, Web3Forms contact integration, and Vercel deployment.',
    tech: ['React (Vite)', 'Tailwind CSS', 'Lenis', 'Web3Forms', 'Vercel'],
    github: 'https://github.com/MrAjayGangwar2001/Portfolio-website-.git',
    live: 'https://portfolio-ajay-gangwar.vercel.app',
    icon: <Globe size={22} />,
    accent: '#ec4899',
    gradient: 'linear-gradient(135deg, rgba(236,72,153,0.10), rgba(6,182,212,0.07))',
    tag: 'Live',
    tagColor: '#ec4899',
    stats: [{ label: 'Responsive', val: '✓' }, { label: 'Contact Form', val: '✓' }, { label: 'Vercel', val: '▲' }],
    size: 'medium',
  },
  {
    id: 6,
    title: 'NeoChat AI',
    subtitle: 'Interactive AI Chatbot',
    desc: 'Responsive chatbot with real-time, context-aware AI conversations and one-click copy for responses. Clean, intuitive interface with async API handling.',
    longDesc: 'Demonstrates frontend skills in vanilla JavaScript, asynchronous API handling, and user interaction design, powered by the Gemini API with a minimal yet polished UI.',
    tech: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Gemini API'],
    github: 'https://github.com/MrAjayGangwar2001/Personal-AI-Chatbot.git',
    live: null,
    icon: <Zap size={22} />,
    accent: '#84cc16',
    gradient: 'linear-gradient(135deg, rgba(132,204,22,0.1), rgba(6,182,212,0.06))',
    tag: 'AI',
    tagColor: '#84cc16',
    stats: [{ label: 'Gemini AI', val: '✓' }, { label: 'Vanilla JS', val: '✓' }, { label: 'Copy UX', val: '✓' }],
    size: 'small',
  },
]
/* ── 3D FLIP CARD ── */
function FlipCard({ project, index }) {
  const [flipped, setFlipped] = useState(false)
  const [ref, inView] = useInView()
  const cardRef = useRef(null)

  // Tilt on mouse move (front face only)
  const onMove = (e) => {
    if (flipped) return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`
  }
  const onLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = flipped
      ? 'perspective(1000px) rotateY(180deg)'
      : 'perspective(1000px) rotateY(0deg)'
  }

  const flip = () => {
    setFlipped(f => !f)
    if (cardRef.current) {
      cardRef.current.style.transform = !flipped
        ? 'perspective(1000px) rotateY(180deg)'
        : 'perspective(1000px) rotateY(0deg)'
    }
  }

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(50px)',
        transition: `opacity 0.7s ease ${index * 0.12}s, transform 0.7s ease ${index * 0.12}s`,
        height: '360px',
        perspective: '1000px',
        cursor: 'pointer',
      }}
      onClick={flip}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div
        ref={cardRef}
        style={{
          width: '100%', height: '100%',
          position: 'relative',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.65s cubic-bezier(0.23, 1, 0.32, 1)',
        }}
      >
        {/* ── FRONT ── */}
        <div style={{
          position: 'absolute', inset: 0,
          backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
          borderRadius: '18px', padding: '24px',
          background: project.gradient,
          border: `1px solid ${project.accent}30`,
          display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
        }}>
          {/* Glow orb */}
          <div style={{ position:'absolute', width:'180px', height:'180px', borderRadius:'50%', background:`radial-gradient(circle, ${project.accent}18 0%, transparent 70%)`, top:'-40px', right:'-40px', pointerEvents:'none' }} />

          {/* Top row */}
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'20px' }}>
            <div style={{
              width:'46px', height:'46px', borderRadius:'12px',
              background:`${project.accent}20`, border:`1px solid ${project.accent}40`,
              display:'flex', alignItems:'center', justifyContent:'center',
              color: project.accent,
            }}>
              {project.icon}
            </div>
            <span style={{
              fontSize:'11px', fontWeight:700, padding:'4px 10px', borderRadius:'20px',
              background:`${project.tagColor}18`, border:`1px solid ${project.tagColor}40`,
              color: project.tagColor, letterSpacing:'0.5px',
            }}>
              {project.tag}
            </span>
          </div>

          {/* Title */}
          <h3 style={{ fontSize:'19px', fontWeight:800, color:'#f1f5f9', letterSpacing:'-0.5px', marginBottom:'4px' }}>
            {project.title}
          </h3>
          <p style={{ fontSize:'12px', color: project.accent, fontWeight:600, marginBottom:'12px' }}>
            {project.subtitle}
          </p>
          <p style={{ fontSize:'13px', color:'#64748b', lineHeight:1.65, flex:1 }}>
            {project.desc}
          </p>

          {/* Stats */}
          <div style={{ display:'flex', gap:'8px', marginTop:'16px', flexWrap:'wrap' }}>
            {project.stats.map(s => (
              <div key={s.label} style={{
                fontSize:'11px', padding:'4px 10px', borderRadius:'6px',
                background:'rgba(14,14,26,0.7)', border:'1px solid #1e1e35',
                color:'#94a3b8', display:'flex', gap:'5px',
              }}>
                <span style={{ color: project.accent, fontWeight:700 }}>{s.val}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          {/* Flip hint */}
          <div style={{ textAlign:'center', marginTop:'14px' }}>
            <span style={{ fontSize:'10px', color:'#334155', letterSpacing:'1px' }}>
              CLICK TO FLIP ↻
            </span>
          </div>
        </div>

        {/* ── BACK ── */}
        <div style={{
          position: 'absolute', inset: 0,
          backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          borderRadius: '18px', padding: '24px',
          background: `linear-gradient(135deg, rgba(14,14,26,0.97), rgba(20,20,36,0.97))`,
          border: `1px solid ${project.accent}50`,
          display: 'flex', flexDirection: 'column', overflow: 'hidden',
          boxShadow: `0 0 30px ${project.accent}20`,
        }}>
          <h3 style={{ fontSize:'16px', fontWeight:800, color: project.accent, marginBottom:'10px' }}>
            {project.title} — Details
          </h3>
          <p data-lenis-prevent style={{ fontSize:'12.5px', color:'#94a3b8', lineHeight:1.65, marginBottom:'14px', flex:1, minHeight:0, overflowY:'auto' }}>
            {project.longDesc}
          </p>

          {/* Tech tags */}
          <div style={{ display:'flex', flexWrap:'wrap', gap:'6px', marginBottom:'16px' }}>
            {project.tech.length > 6 && (
              <span style={{ order:1, fontSize:'10.5px', padding:'3px 9px', borderRadius:'5px', background:'rgba(14,14,26,0.6)', border:'1px solid #1e1e35', color:'#64748b' }}>+{project.tech.length - 6}</span>
            )}
            {project.tech.slice(0, 6).map(t => (
              <span key={t} style={{
                fontSize:'10.5px', padding:'3px 9px', borderRadius:'5px',
                background:`${project.accent}12`, border:`1px solid ${project.accent}30`,
                color: project.accent, fontWeight:500,
              }}>{t}</span>
            ))}
          </div>

          {/* Links */}
          <div style={{ display:'flex', gap:'10px' }}>
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{
                flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'7px',
                padding:'10px', borderRadius:'10px', textDecoration:'none',
                background:'rgba(30,30,53,0.8)', border:'1px solid #2a2a4a',
                color:'#94a3b8', fontSize:'13px', fontWeight:600,
                transition:'all 0.2s',
              }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=project.accent;e.currentTarget.style.color='#f1f5f9'}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='#2a2a4a';e.currentTarget.style.color='#94a3b8'}}
            >
              <Github size={14}/> GitHub
            </a>
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                onClick={e => e.stopPropagation()}
                style={{
                  flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'7px',
                  padding:'10px', borderRadius:'10px', textDecoration:'none',
                  background:`linear-gradient(135deg, ${project.accent}cc, ${project.accent}88)`,
                  border:'none', color:'#fff', fontSize:'13px', fontWeight:600,
                  transition:'opacity 0.2s',
                }}
                onMouseEnter={e=>e.currentTarget.style.opacity='0.85'}
                onMouseLeave={e=>e.currentTarget.style.opacity='1'}
              >
                <ExternalLink size={14}/> Live Demo
              </a>
            )}
          </div>

          <div style={{ textAlign:'center', marginTop:'14px' }}>
            <span style={{ fontSize:'10px', color:'#334155', letterSpacing:'1px' }}>CLICK TO FLIP BACK ↺</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── FEATURED BENTO CARD (large) ── */
function BentoFeatured({ project, index }) {
  const [ref, inView] = useInView()
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef(null)

  const onMove = (e) => {
    const el = cardRef.current; if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(1200px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`
  }
  const onLeave = () => { if (cardRef.current) cardRef.current.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)'; setHovered(false) }

  return (
    <div ref={ref} style={{
      gridColumn: 'span 2',
      opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(40px)',
      transition: `all 0.7s ease ${index * 0.1}s`,
    }}>
      <div
        ref={cardRef}
        className="bento-featured-card"
        onMouseMove={onMove} onMouseLeave={onLeave}
        onMouseEnter={() => setHovered(true)}
        style={{
          borderRadius:'20px', padding:'32px', height:'100%', minHeight:'260px',
          background: project.gradient,
          border: `1px solid ${hovered ? project.accent + '60' : project.accent + '25'}`,
          transition:'border-color 0.3s, box-shadow 0.3s',
          boxShadow: hovered ? `0 16px 48px ${project.accent}20` : 'none',
          transformStyle:'preserve-3d', position:'relative', overflow:'hidden',
        }}
      >
        {/* BG glow */}
        <div style={{ position:'absolute', width:'300px', height:'300px', borderRadius:'50%', background:`radial-gradient(circle, ${project.accent}12 0%, transparent 70%)`, top:'-80px', right:'-60px', pointerEvents:'none' }} />

        <div className="bento-featured-grid" style={{ display:'grid', gridTemplateColumns:'1fr auto', gap:'24px', alignItems:'start', position:'relative', zIndex:1 }}>
          <div>
            <div className="bento-featured-head" style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'16px' }}>
              <div style={{ width:'48px', height:'48px', borderRadius:'12px', background:`${project.accent}20`, border:`1px solid ${project.accent}40`, display:'flex', alignItems:'center', justifyContent:'center', color:project.accent }}>
                {project.icon}
              </div>
              <div>
                <h3 style={{ fontSize:'22px', fontWeight:800, color:'#f1f5f9', letterSpacing:'-0.5px', margin:0 }}>{project.title}</h3>
                <p style={{ fontSize:'13px', color:project.accent, fontWeight:600, margin:0 }}>{project.subtitle}</p>
              </div>
              <span style={{ fontSize:'11px', fontWeight:700, padding:'4px 12px', borderRadius:'20px', background:`${project.tagColor}20`, border:`1px solid ${project.tagColor}40`, color:project.tagColor, marginLeft:'8px' }}>
                ⭐ {project.tag}
              </span>
            </div>

            <p style={{ fontSize:'14px', color:'#64748b', lineHeight:1.7, marginBottom:'20px', maxWidth:'540px' }}>
              {project.longDesc}
            </p>

            <div style={{ display:'flex', flexWrap:'wrap', gap:'6px', marginBottom:'20px' }}>
              {project.tech.map(t => (
                <span key={t} style={{ fontSize:'11px', padding:'4px 10px', borderRadius:'6px', background:`${project.accent}12`, border:`1px solid ${project.accent}30`, color:project.accent, fontWeight:500 }}>{t}</span>
              ))}
            </div>

            <div style={{ display:'flex', gap:'10px' }}>
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                style={{ display:'flex', alignItems:'center', gap:'7px', padding:'10px 18px', borderRadius:'10px', textDecoration:'none', background:'rgba(14,14,26,0.8)', border:'1px solid #1e1e35', color:'#94a3b8', fontSize:'13px', fontWeight:600, transition:'all 0.2s' }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=project.accent;e.currentTarget.style.color='#f1f5f9'}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='#1e1e35';e.currentTarget.style.color='#94a3b8'}}
              ><Github size={14}/> GitHub</a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer"
                  style={{ display:'flex', alignItems:'center', gap:'7px', padding:'10px 18px', borderRadius:'10px', textDecoration:'none', background:`linear-gradient(135deg,${project.accent},${project.accent}99)`, color:'#fff', fontSize:'13px', fontWeight:600, transition:'opacity 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.opacity='0.85'}
                  onMouseLeave={e=>e.currentTarget.style.opacity='1'}
                ><ExternalLink size={14}/> Live Demo</a>
              )}
            </div>
          </div>

          {/* Stats column */}
          <div className="bento-stats" style={{ display:'flex', flexDirection:'column', gap:'10px', minWidth:'120px' }}>
            {project.stats.map(s => (
              <div key={s.label} style={{ padding:'12px 14px', borderRadius:'10px', background:'rgba(14,14,26,0.7)', border:`1px solid ${project.accent}20`, textAlign:'center' }}>
                <div style={{ fontSize:'18px', fontWeight:800, color:project.accent }}>{s.val}</div>
                <div style={{ fontSize:'10px', color:'#475569', marginTop:'2px', letterSpacing:'0.3px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── MAIN ── */
export default function Projects() {
  const [sectionRef, inView] = useInView()
  const [view, setView] = useState('flip') // 'flip' | 'bento'

  const featuredProject = PROJECTS[0]
  const otherProjects   = PROJECTS.slice(1)

  return (
    <section id="projects" style={{ background:'#05050f', padding:'100px 24px', position:'relative', overflow:'hidden' }}>
      {/* BG glow */}
      <div style={{ position:'absolute', width:'600px', height:'600px', borderRadius:'50%', background:'radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)', top:'100px', right:'-150px', pointerEvents:'none' }} />
      <div style={{ position:'absolute', width:'400px', height:'400px', borderRadius:'50%', background:'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)', bottom:'-50px', left:'-80px', pointerEvents:'none' }} />

      <div style={{ maxWidth:'1100px', margin:'0 auto' }}>

        {/* Header */}
        <div ref={sectionRef} style={{ textAlign:'center', marginBottom:'56px' }}>
          <span style={{ display:'inline-block', fontSize:'11px', fontWeight:600, letterSpacing:'2.5px', textTransform:'uppercase', color:'#6366f1', marginBottom:'12px', opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(20px)', transition:'all 0.5s ease' }}>
            My Work
          </span>
          <h2 style={{ fontSize:'clamp(32px,5vw,52px)', fontWeight:800, color:'#f1f5f9', lineHeight:1.1, letterSpacing:'-1.5px', opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(20px)', transition:'all 0.6s ease 0.1s' }}>
            Featured{' '}
            <span style={{ background:'linear-gradient(135deg,#6366f1,#a855f7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Projects</span>
          </h2>
          <p style={{ fontSize:'14px', color:'#475569', marginTop:'12px', opacity:inView?1:0, transition:'all 0.6s ease 0.2s' }}>
            Click cards to flip • Hover for tilt effect
          </p>

          {/* View toggle */}
          <div style={{ display:'inline-flex', gap:'0', marginTop:'24px', borderRadius:'10px', background:'rgba(14,14,26,0.8)', border:'1px solid #1e1e35', padding:'4px', opacity:inView?1:0, transition:'all 0.6s ease 0.3s' }}>
            {[{id:'flip',label:'3D Flip'},{id:'bento',label:'Bento Grid'}].map(v => (
              <button key={v.id} onClick={()=>setView(v.id)} style={{
                padding:'7px 18px', borderRadius:'7px', border:'none', cursor:'pointer', fontSize:'13px', fontWeight:600,
                background: view===v.id ? 'linear-gradient(135deg,#6366f1,#a855f7)' : 'transparent',
                color: view===v.id ? '#fff' : '#475569',
                transition:'all 0.2s',
              }}>{v.label}</button>
            ))}
          </div>
        </div>

        {/* ── FLIP VIEW ── */}
        {view === 'flip' && (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:'20px' }}>
            {PROJECTS.map((p, i) => <FlipCard key={p.id} project={p} index={i} />)}
          </div>
        )}

        {/* ── BENTO VIEW ── */}
        {view === 'bento' && (
          <div className="bento-grid" style={{ display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:'16px' }}>
            <BentoFeatured project={featuredProject} index={0} />
            {otherProjects.map((p, i) => (
              <BentoCard key={p.id} project={p} index={i + 1} />
            ))}
          </div>
        )}

        {/* GitHub CTA */}
        <GitHubCTA inView={inView} />
      </div>

      <style>{`
        @media (max-width: 700px) {
          .bento-grid { grid-template-columns: 1fr !important; }
          .bento-grid > div { grid-column: auto !important; }
          .bento-featured-card { padding: 22px !important; }
          .bento-featured-grid { grid-template-columns: 1fr !important; }
          .bento-featured-head { flex-wrap: wrap; }
          .bento-stats { flex-direction: row !important; flex-wrap: wrap; min-width: 0 !important; }
          .bento-stats > div { flex: 1 1 90px; }
        }
      `}</style>
    </section>
  )
}

/* ── BENTO SMALL CARD ── */
function BentoCard({ project, index }) {
  const [ref, inView] = useInView()
  const [hovered, setHovered] = useState(false)

  return (
    <div ref={ref} style={{
      borderRadius:'18px', padding:'24px',
      background: project.gradient,
      border:`1px solid ${hovered ? project.accent+'50' : project.accent+'20'}`,
      opacity: inView?1:0, transform: inView?'translateY(0)':'translateY(30px)',
      transition:`all 0.6s ease ${index*0.1}s`,
      boxShadow: hovered?`0 8px 32px ${project.accent}18`:'none',
      position:'relative', overflow:'hidden',
    }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ position:'absolute', width:'150px', height:'150px', borderRadius:'50%', background:`radial-gradient(circle, ${project.accent}12 0%, transparent 70%)`, top:'-30px', right:'-30px', pointerEvents:'none' }} />

      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'14px' }}>
        <div style={{ width:'42px', height:'42px', borderRadius:'10px', background:`${project.accent}20`, border:`1px solid ${project.accent}40`, display:'flex', alignItems:'center', justifyContent:'center', color:project.accent }}>
          {project.icon}
        </div>
        <span style={{ fontSize:'10px', fontWeight:700, padding:'3px 9px', borderRadius:'20px', background:`${project.tagColor}18`, border:`1px solid ${project.tagColor}40`, color:project.tagColor }}>
          {project.tag}
        </span>
      </div>

      <h3 style={{ fontSize:'17px', fontWeight:800, color:'#f1f5f9', letterSpacing:'-0.3px', marginBottom:'3px' }}>{project.title}</h3>
      <p style={{ fontSize:'12px', color:project.accent, fontWeight:600, marginBottom:'10px' }}>{project.subtitle}</p>
      <p style={{ fontSize:'12.5px', color:'#64748b', lineHeight:1.6, marginBottom:'14px' }}>{project.desc}</p>

      <div style={{ display:'flex', flexWrap:'wrap', gap:'5px', marginBottom:'14px' }}>
        {project.tech.slice(0,4).map(t => (
          <span key={t} style={{ fontSize:'10px', padding:'3px 8px', borderRadius:'5px', background:`${project.accent}12`, border:`1px solid ${project.accent}25`, color:project.accent, fontWeight:500 }}>{t}</span>
        ))}
        {project.tech.length > 4 && <span style={{ fontSize:'10px', padding:'3px 8px', borderRadius:'5px', background:'rgba(14,14,26,0.6)', border:'1px solid #1e1e35', color:'#475569' }}>+{project.tech.length-4}</span>}
      </div>

      <div style={{ display:'flex', gap:'8px' }}>
        <a href={project.github} target="_blank" rel="noopener noreferrer"
          style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'6px', padding:'8px', borderRadius:'8px', textDecoration:'none', background:'rgba(14,14,26,0.7)', border:'1px solid #1e1e35', color:'#94a3b8', fontSize:'12px', fontWeight:600, transition:'all 0.2s' }}
          onMouseEnter={e=>{e.currentTarget.style.borderColor=project.accent;e.currentTarget.style.color='#f1f5f9'}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor='#1e1e35';e.currentTarget.style.color='#94a3b8'}}
        ><Github size={13}/> Code</a>
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer"
            style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'6px', padding:'8px', borderRadius:'8px', textDecoration:'none', background:`linear-gradient(135deg,${project.accent},${project.accent}88)`, color:'#fff', fontSize:'12px', fontWeight:600, transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.85'}
            onMouseLeave={e=>e.currentTarget.style.opacity='1'}
          ><ExternalLink size={13}/> Live</a>
        )}
      </div>
    </div>
  )
}

/* ── GITHUB CTA ── */
function GitHubCTA({ inView }) {
  const [ref, vis] = useInView()
  const [hovered, setHovered] = useState(false)
  return (
    <div ref={ref} style={{
      marginTop:'48px', textAlign:'center',
      opacity: vis?1:0, transform: vis?'translateY(0)':'translateY(30px)',
      transition:'all 0.7s ease 0.3s',
    }}>
      <div style={{
        display:'inline-block', padding:'32px 48px', borderRadius:'20px',
        background: hovered ? 'rgba(14,14,26,0.95)' : 'rgba(14,14,26,0.7)',
        border:`1px solid ${hovered ? '#6366f150' : '#1e1e35'}`,
        transition:'all 0.3s', boxShadow: hovered ? '0 16px 48px rgba(99,102,241,0.12)' : 'none',
      }}
        onMouseEnter={()=>setHovered(true)}
        onMouseLeave={()=>setHovered(false)}
      >
        <Star size={20} style={{ color:'#6366f1', marginBottom:'10px' }} />
        <h3 style={{ fontSize:'18px', fontWeight:700, color:'#f1f5f9', marginBottom:'8px' }}>
          More on GitHub
        </h3>
        <p style={{ fontSize:'13px', color:'#475569', marginBottom:'18px', maxWidth:'320px' }}>
          Check out more projects, open source contributions, and experiments.
        </p>
        <a href="https://github.com/MrAjayGangwar2001" target="_blank" rel="noopener noreferrer"
          style={{
            display:'inline-flex', alignItems:'center', gap:'8px', padding:'11px 24px',
            borderRadius:'10px', textDecoration:'none', fontWeight:600, fontSize:'14px',
            background:'linear-gradient(135deg,#6366f1,#a855f7)', color:'#fff',
            boxShadow:'0 0 20px rgba(99,102,241,0.3)', transition:'opacity 0.2s, transform 0.2s',
          }}
          onMouseEnter={e=>{e.currentTarget.style.opacity='0.88';e.currentTarget.style.transform='translateY(-1px)'}}
          onMouseLeave={e=>{e.currentTarget.style.opacity='1';e.currentTarget.style.transform='translateY(0)'}}
        >
          <Github size={16}/> View GitHub Profile
        </a>
      </div>
    </div>
  )
}