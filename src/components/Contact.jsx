import { useState, useEffect, useRef } from 'react'
import { useInView } from '../hooks/useInView'
import { Mail, MapPin, Phone, Github, Linkedin, Send, CheckCircle, XCircle } from 'lucide-react'

// Web3Forms public access key (same one the current live site uses; it's designed to be public)
const WEB3FORMS_KEY = 'd26628f9-7385-4687-b864-4244032ee876'

/* ── MINI 3D GLOBE (CSS + Canvas) ── */
function Globe() {
  const canvasRef = useRef(null)
  const rafRef    = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    const W = 240, H = 240
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width  = W * dpr
    canvas.height = H * dpr
    canvas.style.width  = W + 'px'
    canvas.style.height = H + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const cx = W / 2, cy = H / 2, R = 90
    let angle = 0

    // Mohali coordinates → sphere coords
    const MOHALI = { lat: 30.7046, lng: 76.7179 }

    const latLngToXYZ = (lat, lng, r, rot) => {
      const phi   = (90 - lat) * (Math.PI / 180)
      const theta = (lng + rot) * (Math.PI / 180)
      return {
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.cos(phi),
        z: r * Math.sin(phi) * Math.sin(theta),
      }
    }

    // Generate grid lines
    const gridLines = []
    for (let lat = -80; lat <= 80; lat += 20) {
      const line = []
      for (let lng = 0; lng <= 360; lng += 4) line.push({ lat, lng })
      gridLines.push(line)
    }
    for (let lng = 0; lng < 360; lng += 20) {
      const line = []
      for (let lat = -90; lat <= 90; lat += 4) line.push({ lat, lng })
      gridLines.push(line)
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      angle += 0.4

      // Sphere base glow
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, R)
      grad.addColorStop(0,   'rgba(99,102,241,0.08)')
      grad.addColorStop(0.7, 'rgba(99,102,241,0.04)')
      grad.addColorStop(1,   'transparent')
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.fillStyle = grad
      ctx.fill()

      // Outer ring
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(99,102,241,0.2)'
      ctx.lineWidth = 1
      ctx.stroke()

      // Grid lines
      gridLines.forEach(line => {
        let started = false
        ctx.beginPath()
        line.forEach(pt => {
          const p = latLngToXYZ(pt.lat, pt.lng, R, angle)
          if (p.z < 0) { started = false; return }
          const sx = cx + p.x, sy = cy - p.y
          const opacity = (p.z / R) * 0.25
          if (!started) { ctx.moveTo(sx, sy); started = true }
          else ctx.lineTo(sx, sy)
        })
        ctx.strokeStyle = `rgba(99,102,241,${0.12})`
        ctx.lineWidth = 0.5
        ctx.stroke()
      })

      // Mohali pin
      const pin = latLngToXYZ(MOHALI.lat, MOHALI.lng, R, angle)
      if (pin.z > 0) {
        const px = cx + pin.x, py = cy - pin.y
        const glow = ctx.createRadialGradient(px, py, 0, px, py, 12)
        glow.addColorStop(0,   'rgba(132,204,22,0.8)')
        glow.addColorStop(0.5, 'rgba(132,204,22,0.3)')
        glow.addColorStop(1,   'transparent')
        ctx.beginPath()
        ctx.arc(px, py, 12, 0, Math.PI * 2)
        ctx.fillStyle = glow
        ctx.fill()
        ctx.beginPath()
        ctx.arc(px, py, 4, 0, Math.PI * 2)
        ctx.fillStyle = '#84cc16'
        ctx.shadowColor = '#84cc16'
        ctx.shadowBlur = 10
        ctx.fill()
        ctx.shadowBlur = 0

        // Ping animation
        const ping = ((Date.now() / 1000) % 2) / 2
        ctx.beginPath()
        ctx.arc(px, py, 4 + ping * 16, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(132,204,22,${0.6 - ping * 0.6})`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      if (running) rafRef.current = requestAnimationFrame(draw)
    }

    // Only spin while the globe is actually on screen
    let running = false
    const start = () => { if (!running) { running = true; rafRef.current = requestAnimationFrame(draw) } }
    const stop  = () => { running = false; cancelAnimationFrame(rafRef.current) }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    io.observe(canvas)
    return () => { stop(); io.disconnect() }
  }, [])

  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'12px' }}>
      <canvas ref={canvasRef} style={{ borderRadius:'50%', display:'block' }} />
      <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
        <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:'#84cc16', boxShadow:'0 0 8px rgba(132,204,22,0.7)', animation:'pulse 2s infinite' }} />
        <span style={{ fontSize:'12px', color:'#64748b', fontWeight:500 }}>Mohali, India</span>
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.7;transform:scale(1.1)}}`}</style>
    </div>
  )
}

/* ── CONTACT INFO ITEM ── */
function InfoItem({ icon, label, value, href }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:'14px' }}>
      <div style={{ width:'40px', height:'40px', borderRadius:'10px', background:'rgba(99,102,241,0.1)', border:'1px solid rgba(99,102,241,0.2)', display:'flex', alignItems:'center', justifyContent:'center', color:'#818cf8', flexShrink:0 }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize:'10.5px', color:'#475569', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'2px' }}>{label}</div>
        {href
          ? <a href={href} style={{ fontSize:'13.5px', color:'#94a3b8', textDecoration:'none', transition:'color 0.2s' }}
              onMouseEnter={e=>e.currentTarget.style.color='#f1f5f9'}
              onMouseLeave={e=>e.currentTarget.style.color='#94a3b8'}
            >{value}</a>
          : <div style={{ fontSize:'13.5px', color:'#94a3b8' }}>{value}</div>
        }
      </div>
    </div>
  )
}

/* ── MAIN ── */
export default function Contact() {
  const [sectionRef, inView] = useInView()
  const [form,   setForm]   = useState({ name:'', email:'', message:'' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const fd = new FormData()
    fd.append('access_key', WEB3FORMS_KEY)
    fd.append('subject', `Portfolio message from ${form.name}`)
    fd.append('name',    form.name)
    fd.append('email',   form.email)
    fd.append('message', form.message)
    try {
      const res    = await fetch('https://api.web3forms.com/submit', { method:'POST', body:fd })
      const result = await res.json()
      if (result.success) { setStatus('success'); setForm({ name:'', email:'', message:'' }) }
      else setStatus('error')
    } catch { setStatus('error') }
  }

  return (
    <section id="contact" style={{ background:'#07071a', padding:'100px 24px', position:'relative', overflow:'hidden' }}>
      {/* BG glow */}
      <div style={{ position:'absolute', width:'500px', height:'500px', borderRadius:'50%', background:'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)', top:'-80px', left:'-100px', pointerEvents:'none' }} />
      <div style={{ position:'absolute', width:'400px', height:'400px', borderRadius:'50%', background:'radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 70%)', bottom:'-60px', right:'-80px', pointerEvents:'none' }} />

      <div style={{ maxWidth:'1100px', margin:'0 auto' }}>

        {/* Header */}
        <div ref={sectionRef} style={{ textAlign:'center', marginBottom:'64px' }}>
          <span style={{ display:'inline-block', fontSize:'11px', fontWeight:600, letterSpacing:'2.5px', textTransform:'uppercase', color:'#6366f1', marginBottom:'12px', opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(20px)', transition:'all 0.5s ease' }}>
            Get In Touch
          </span>
          <h2 style={{ fontSize:'clamp(32px,5vw,52px)', fontWeight:800, color:'#f1f5f9', lineHeight:1.1, letterSpacing:'-1.5px', opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(20px)', transition:'all 0.6s ease 0.1s' }}>
            Let's{' '}
            <span style={{ background:'linear-gradient(135deg,#6366f1,#a855f7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Connect</span>
          </h2>
          <p style={{ fontSize:'14px', color:'#475569', marginTop:'12px', maxWidth:'480px', margin:'12px auto 0', opacity:inView?1:0, transition:'all 0.6s ease 0.2s' }}>
            Open to full-stack roles, freelance projects, and collabs. I reply within 24 hours.
          </p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'32px', alignItems:'start' }} className="contact-grid">

          {/* LEFT — Globe + Info */}
          <div style={{ opacity:inView?1:0, transform:inView?'translateX(0)':'translateX(-30px)', transition:'all 0.8s ease 0.2s', display:'flex', flexDirection:'column', gap:'28px' }}>

            {/* Globe card */}
            <div style={{ padding:'28px', borderRadius:'20px', background:'rgba(14,14,26,0.8)', border:'1px solid #1e1e35', display:'flex', flexDirection:'column', alignItems:'center', gap:'8px' }}>
              <Globe />
            </div>

            {/* Contact info */}
            <div style={{ padding:'24px', borderRadius:'20px', background:'rgba(14,14,26,0.8)', border:'1px solid #1e1e35', display:'flex', flexDirection:'column', gap:'18px' }}>
              <InfoItem icon={<MapPin size={16}/>}    label="Location"  value="Mohali, Punjab" />
              <div style={{ height:'1px', background:'#1e1e35' }} />
              <InfoItem icon={<Phone size={16}/>}     label="Phone"     value="+91-9720576210" href="tel:+919720576210" />
              <div style={{ height:'1px', background:'#1e1e35' }} />
              <InfoItem icon={<Mail size={16}/>}      label="Email"     value="gangwar030@gmail.com" href="mailto:gangwar030@gmail.com" />
            </div>

            {/* Socials */}
            <div style={{ padding:'20px 24px', borderRadius:'20px', background:'rgba(14,14,26,0.8)', border:'1px solid #1e1e35' }}>
              <p style={{ fontSize:'11px', color:'#334155', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'14px' }}>Find me on</p>
              <div style={{ display:'flex', gap:'10px' }}>
                {[
                  { href:'https://github.com/MrAjayGangwar2001',           icon:<Github size={17}/>,   label:'GitHub',   color:'#f1f5f9' },
                  { href:'https://linkedin.com/in/ajay-gangwar-5234b2268', icon:<Linkedin size={17}/>, label:'LinkedIn', color:'#0ea5e9' },
                  { href:'mailto:gangwar030@gmail.com',                     icon:<Mail size={17}/>,     label:'Email',    color:'#6366f1' },
                ].map(s => (
                  <a key={s.label} href={s.href} target={s.href.startsWith('mailto')?undefined:'_blank'} rel="noopener noreferrer" title={s.label}
                    style={{ width:'44px', height:'44px', borderRadius:'10px', background:'#0e0e1a', border:'1px solid #1e1e35', color:'#64748b', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none', transition:'all 0.2s' }}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor=s.color+'60';e.currentTarget.style.color=s.color;e.currentTarget.style.background='rgba(99,102,241,0.08)'}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor='#1e1e35';e.currentTarget.style.color='#64748b';e.currentTarget.style.background='#0e0e1a'}}
                  >{s.icon}</a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Form */}
          <div style={{ opacity:inView?1:0, transform:inView?'translateX(0)':'translateX(30px)', transition:'all 0.8s ease 0.35s' }}>
            <div style={{ padding:'32px', borderRadius:'20px', background:'rgba(14,14,26,0.8)', border:'1px solid #1e1e35' }}>
              <h3 style={{ fontSize:'18px', fontWeight:700, color:'#f1f5f9', marginBottom:'6px' }}>Send a Message</h3>
              <p style={{ fontSize:'13px', color:'#475569', marginBottom:'28px' }}>I'll get back to you as soon as possible.</p>

              <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
                {/* Name */}
                <FormField label="Name" name="name" type="text" placeholder="Your name" value={form.name} onChange={handleChange} />
                {/* Email */}
                <FormField label="Email" name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} />
                {/* Message */}
                <div>
                  <label style={{ display:'block', fontSize:'12px', fontWeight:600, color:'#64748b', textTransform:'uppercase', letterSpacing:'0.8px', marginBottom:'8px' }}>Message</label>
                  <textarea
                    name="message" rows={5} placeholder="Tell me about your project or opportunity..."
                    value={form.message} onChange={handleChange} required
                    style={{ width:'100%', padding:'12px 14px', borderRadius:'10px', background:'rgba(30,30,53,0.5)', border:'1px solid #1e1e35', color:'#f1f5f9', fontSize:'13.5px', fontFamily:'Inter,sans-serif', resize:'vertical', outline:'none', transition:'border-color 0.2s', lineHeight:1.6 }}
                    onFocus={e=>e.target.style.borderColor='#6366f1'}
                    onBlur={e=>e.target.style.borderColor='#1e1e35'}
                  />
                </div>

                {/* Submit */}
                <button type="submit" disabled={status==='sending'}
                  style={{ padding:'13px', borderRadius:'12px', border:'none', cursor:status==='sending'?'not-allowed':'pointer', background:'linear-gradient(135deg,#6366f1,#a855f7)', color:'#fff', fontSize:'14px', fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', opacity:status==='sending'?0.7:1, transition:'opacity 0.2s, transform 0.15s', boxShadow:'0 0 20px rgba(99,102,241,0.3)' }}
                  onMouseEnter={e=>{if(status!=='sending'){e.currentTarget.style.transform='translateY(-1px)';e.currentTarget.style.boxShadow='0 0 32px rgba(99,102,241,0.45)'}}}
                  onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 0 20px rgba(99,102,241,0.3)'}}
                >
                  <Send size={15}/>
                  {status==='sending' ? 'Sending...' : 'Send Message'}
                </button>

                {/* Status messages */}
                {status==='success' && (
                  <div style={{ display:'flex', alignItems:'center', gap:'10px', padding:'14px', borderRadius:'10px', background:'rgba(74,222,128,0.08)', border:'1px solid rgba(74,222,128,0.25)', color:'#4ade80', fontSize:'13.5px' }}>
                    <CheckCircle size={16}/> Message sent! I'll get back to you soon.
                  </div>
                )}
                {status==='error' && (
                  <div style={{ display:'flex', alignItems:'center', gap:'10px', padding:'14px', borderRadius:'10px', background:'rgba(248,113,113,0.08)', border:'1px solid rgba(248,113,113,0.25)', color:'#f87171', fontSize:'13.5px' }}>
                    <XCircle size={16}/> Something went wrong. Please try again.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){ .contact-grid{ grid-template-columns:1fr !important; } }
      `}</style>
    </section>
  )
}

function FormField({ label, name, type, placeholder, value, onChange }) {
  return (
    <div>
      <label style={{ display:'block', fontSize:'12px', fontWeight:600, color:'#64748b', textTransform:'uppercase', letterSpacing:'0.8px', marginBottom:'8px' }}>{label}</label>
      <input type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} required
        style={{ width:'100%', padding:'12px 14px', borderRadius:'10px', background:'rgba(30,30,53,0.5)', border:'1px solid #1e1e35', color:'#f1f5f9', fontSize:'13.5px', fontFamily:'Inter,sans-serif', outline:'none', transition:'border-color 0.2s' }}
        onFocus={e=>e.target.style.borderColor='#6366f1'}
        onBlur={e=>e.target.style.borderColor='#1e1e35'}
      />
    </div>
  )
}