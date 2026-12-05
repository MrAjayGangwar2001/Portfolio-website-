import { useEffect, useRef, useState } from 'react'
import { Github, Linkedin, Mail, ArrowDown, ExternalLink } from 'lucide-react'

// Code snippets that float in background
const CODE_SNIPPETS = [
  '@RestController', 'useState()', 'docker run', '@SpringBootApplication',
  'git push origin', 'JWT.verify()', 'SELECT * FROM', 'npm run dev',
  '@GetMapping', 'useEffect([])', 'EC2.deploy()', '@Entity',
  'Spring Security', 'React.render()', 'Gemini.generate()', '@Autowired',
  'JPA.save()', 'axios.get()', 'mvn clean install', 'localStorage',
  '@Service', 'Promise.all()', 'Dockerfile', '@RequestBody',
]

// Stable reference so TypingText's effect doesn't restart on every Hero re-render
const TYPING_STRINGS = [
  'Full Stack Java Developer',
  'Spring Boot Engineer',
  'React Developer',
  'AWS & Docker Deployer',
  'AI Integration Builder',
]

// Particle canvas — tracks the mouse itself (no React re-renders) and only
// animates while the hero is on screen and the tab is visible.
function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    const mouse  = { x: -9999, y: -9999 }
    let particles = []
    let raf = null
    let visible = true
    let w = 0, h = 0

    const LINK = 90, LINK2 = LINK * LINK

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.offsetWidth
      h = canvas.offsetHeight
      canvas.width  = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = w < 640 ? 36 : w < 1024 ? 55 : 75
      particles = Array.from({ length: count }, () => ({
        x:  Math.random() * w,
        y:  Math.random() * h,
        r:  Math.random() * 1.8 + 0.4,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        o:  Math.random() * 0.5 + 0.1,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const n = particles.length

      for (let i = 0; i < n; i++) {
        const p = particles[i]
        const dx = p.x - mouse.x, dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 10000 && d2 > 0) {
          const d = Math.sqrt(d2)
          p.x += (dx / d) * 0.8
          p.y += (dy / d) * 0.8
        }
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = w; else if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h; else if (p.y > h) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(99,102,241,${p.o})`
        ctx.fill()
      }

      ctx.lineWidth = 0.6
      for (let i = 0; i < n; i++) {
        const a = particles[i]
        for (let j = i + 1; j < n; j++) {
          const b = particles[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < LINK2) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(99,102,241,${0.12 * (1 - Math.sqrt(d2) / LINK)})`
            ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(draw)
    }

    const start = () => { if (raf == null && visible && !document.hidden) raf = requestAnimationFrame(draw) }
    const stop  = () => { if (raf != null) { cancelAnimationFrame(raf); raf = null } }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onVis = () => (document.hidden ? stop() : start())
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      visible ? start() : stop()
    })

    resize()
    io.observe(canvas)
    start()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    return () => {
      stop()
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      id="hero-canvas"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    />
  )
}

// Floating code snippets
function CodeSnippets() {
  return (
    <>
      {CODE_SNIPPETS.map((snippet, i) => (
        <span
          key={i}
          className="code-snippet"
          style={{
            left:             `${5 + (i * 4.3) % 90}%`,
            bottom:           '-20px',
            '--r':            `${(i % 2 === 0 ? 1 : -1) * (i % 5)}deg`,
            animationDuration: `${12 + (i * 1.7) % 14}s`,
            animationDelay:    `${(i * 0.8) % 12}s`,
            fontSize:          `${10 + (i % 3)}px`,
            opacity:            0,
          }}
        >
          {snippet}
        </span>
      ))}
    </>
  )
}

// Tilt card effect
function TiltCard({ children }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el   = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x    = (e.clientX - rect.left) / rect.width  - 0.5
    const y    = (e.clientY - rect.top)  / rect.height - 0.5
    el.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`
  }
  const onLeave = () => { if (ref.current) ref.current.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)' }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transformStyle: 'preserve-3d', transition: 'transform 0.15s ease', willChange: 'transform' }}
    >
      {children}
    </div>
  )
}

// Typing effect (no dependency)
function TypingText({ strings }) {
  const [text, setText] = useState('')
  const [idx,  setIdx]  = useState(0)
  const [del,  setDel]  = useState(false)

  useEffect(() => {
    const current = strings[idx % strings.length]
    const timeout = setTimeout(() => {
      if (!del) {
        setText(current.slice(0, text.length + 1))
        if (text.length + 1 === current.length) setTimeout(() => setDel(true), 1400)
      } else {
        setText(current.slice(0, text.length - 1))
        if (text.length - 1 === 0) { setDel(false); setIdx(i => i + 1) }
      }
    }, del ? 45 : 80)
    return () => clearTimeout(timeout)
  }, [text, del, idx, strings])

  return (
    <span>
      <span style={{
        background: 'linear-gradient(135deg,#6366f1,#a855f7)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
      }}>{text}</span>
      <span style={{ color: '#6366f1', animation: 'blink 1s infinite' }}>|</span>
    </span>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-section"
      style={{
        minHeight: '100vh', position: 'relative', overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'radial-gradient(ellipse 100% 70% at 50% 0%, rgba(99,102,241,0.12) 0%, transparent 70%), #05050f',
      }}
    >
      {/* Particle canvas */}
      <ParticleCanvas />

      {/* Floating code snippets */}
      <div aria-hidden="true" className="hidden sm:block"><CodeSnippets /></div>

      {/* Gradient orbs */}
      <div style={{ position:'absolute', width:'500px', height:'500px', borderRadius:'50%', background:'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)', top:'-100px', left:'-100px', pointerEvents:'none' }} />
      <div style={{ position:'absolute', width:'400px', height:'400px', borderRadius:'50%', background:'radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%)', bottom:'0', right:'-80px', pointerEvents:'none' }} />

      {/* Main content */}
      <div style={{ maxWidth:'1100px', margin:'0 auto', padding:'0 24px', position:'relative', zIndex:2, textAlign:'center' }}>

        {/* Badge */}
        <div
          className="animate-fade-up"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '6px 16px', borderRadius: '20px', marginBottom: '28px',
            background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)',
            fontSize: '12px', color: '#818cf8', fontWeight: 500, letterSpacing: '0.3px',
            lineHeight: 1.4, maxWidth: '100%', textAlign: 'left',
            animationDelay: '0.1s', opacity: 0,
          }}
        >
          <span style={{ width:'7px', height:'7px', borderRadius:'50%', background:'#84cc16', animation:'blink 1.5s infinite', flexShrink:0 }} />
          Available for Full Stack Java Developer roles
        </div>

        {/* Name */}
        <TiltCard>
          <h1
            className="animate-fade-up"
            style={{
              fontSize: 'clamp(48px, 8vw, 88px)', fontWeight: 900,
              lineHeight: 1.05, letterSpacing: '-2px', marginBottom: '16px',
              color: '#f1f5f9', animationDelay: '0.2s', opacity: 0,
            }}
          >
            Hi, I'm{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #6366f1, #a855f7, #06b6d4)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                textShadow: 'none',
                filter: 'drop-shadow(0 0 30px rgba(99,102,241,0.4))',
              }}
            >
              Ajay Gangwar
            </span>
          </h1>
        </TiltCard>

        {/* Typing */}
        <h2
          className="animate-fade-up"
          style={{
            fontSize: 'clamp(20px, 3.5vw, 32px)', fontWeight: 600,
            color: '#475569', marginBottom: '24px', minHeight: '40px',
            animationDelay: '0.35s', opacity: 0,
          }}
        >
          <TypingText strings={TYPING_STRINGS} />
        </h2>

        {/* Tagline */}
        <p
          className="animate-fade-up"
          style={{
            fontSize: 'clamp(14px, 1.8vw, 17px)', color: '#64748b',
            maxWidth: '580px', margin: '0 auto 40px', lineHeight: 1.75,
            animationDelay: '0.5s', opacity: 0,
          }}
        >
          Building scalable web apps with <strong style={{color:'#818cf8'}}>Spring Boot</strong>,{' '}
          <strong style={{color:'#818cf8'}}>React</strong>, and{' '}
          <strong style={{color:'#818cf8'}}>AWS</strong>.
          1.4 years of shipping production apps, currently engineering an enterprise
          LIMS platform for <strong style={{color:'#818cf8'}}>ITC</strong>.
        </p>

        {/* CTA Buttons */}
        <div
          className="animate-fade-up"
          style={{ display:'flex', gap:'14px', justifyContent:'center', flexWrap:'wrap', marginBottom:'56px', animationDelay:'0.65s', opacity:0 }}
        >
          <a
            href="#projects"
           
            style={{
              padding:'13px 28px', borderRadius:'12px',
              background:'linear-gradient(135deg, #6366f1, #a855f7)',
              color:'#fff', textDecoration:'none', fontSize:'14px', fontWeight:600,
              boxShadow:'0 0 24px rgba(99,102,241,0.35)',
              transition:'transform 0.2s, box-shadow 0.2s', display:'flex', alignItems:'center', gap:'8px',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 0 36px rgba(99,102,241,0.5)' }}
            onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)';   e.currentTarget.style.boxShadow='0 0 24px rgba(99,102,241,0.35)' }}
          >
            View Projects <ExternalLink size={14} />
          </a>
          <a
            href="#contact"
           
            style={{
              padding:'13px 28px', borderRadius:'12px',
              background:'transparent', color:'#94a3b8',
              textDecoration:'none', fontSize:'14px', fontWeight:600,
              border:'1px solid #1e1e35', transition:'all 0.2s',
              display:'flex', alignItems:'center', gap:'8px',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='#6366f1'; e.currentTarget.style.color='#f1f5f9'; e.currentTarget.style.background='rgba(99,102,241,0.06)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='#1e1e35'; e.currentTarget.style.color='#94a3b8'; e.currentTarget.style.background='transparent' }}
          >
            <Mail size={14} /> Contact Me
          </a>
        </div>

        {/* Stats */}
        <div
          className="animate-fade-up hero-stats"
          style={{
            display:'flex', gap:'40px', justifyContent:'center', flexWrap:'wrap',
            marginBottom:'48px', animationDelay:'0.75s', opacity:0,
          }}
        >
          {[
            { val:'1.4',  unit:'yrs',  label:'Experience' },
            { val:'10+',  unit:'',     label:'Projects Built' },
            { val:'2',    unit:'',     label:'Companies' },
            { val:'AWS',  unit:'',     label:'EC2 · S3 · CloudFront' },
          ].map(s => (
            <div key={s.label} style={{ textAlign:'center' }}>
              <div style={{ fontSize:'28px', fontWeight:800, color:'#f1f5f9', lineHeight:1, letterSpacing:'-1px' }}>
                {s.val}<span style={{ fontSize:'16px', color:'#6366f1' }}>{s.unit}</span>
              </div>
              <div style={{ fontSize:'12px', color:'#475569', marginTop:'4px', letterSpacing:'0.5px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Social icons */}
        <div
          className="animate-fade-up"
          style={{ display:'flex', gap:'12px', justifyContent:'center', animationDelay:'0.85s', opacity:0 }}
        >
          {[
            { href:'https://github.com/MrAjayGangwar2001',           icon:<Github size={18}/>,   label:'GitHub'   },
            { href:'https://linkedin.com/in/ajay-gangwar-5234b2268', icon:<Linkedin size={18}/>, label:'LinkedIn' },
            { href:'mailto:gangwar030@gmail.com',                     icon:<Mail size={18}/>,     label:'Email'    },
          ].map(s => (
            <a
              key={s.label} href={s.href} target={s.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer" title={s.label}
              style={{
                width:'44px', height:'44px', borderRadius:'10px',
                background:'rgba(14,14,26,0.8)', border:'1px solid #1e1e35',
                color:'#64748b', display:'flex', alignItems:'center', justifyContent:'center',
                textDecoration:'none', transition:'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='#6366f1'; e.currentTarget.style.color='#818cf8'; e.currentTarget.style.background='rgba(99,102,241,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='#1e1e35'; e.currentTarget.style.color='#64748b'; e.currentTarget.style.background='rgba(14,14,26,0.8)' }}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        className="hero-scroll-hint"
        aria-label="Scroll to About"
        style={{
          position:'absolute', bottom:'28px', left:'50%', transform:'translateX(-50%)',
          display:'flex', flexDirection:'column', alignItems:'center', gap:'6px',
          textDecoration:'none', color:'#334155', fontSize:'11px', letterSpacing:'1.5px',
          textTransform:'uppercase', animation:'fadeInUp 1s ease 1.2s forwards', opacity:0,
        }}
      >
        scroll
        <ArrowDown size={16} style={{ animation:'bounce 2s infinite' }} />
        <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(5px)}}`}</style>
      </a>
    </section>
  )
}