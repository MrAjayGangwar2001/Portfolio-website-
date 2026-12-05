import { useEffect, useRef } from 'react'
import { Github, Linkedin, Mail, Instagram, Heart } from 'lucide-react'

const SOCIALS = [
  { href:'https://github.com/MrAjayGangwar2001',           icon:<Github size={17}/>,    label:'GitHub',    color:'#f1f5f9' },
  { href:'https://linkedin.com/in/ajay-gangwar-5234b2268', icon:<Linkedin size={17}/>,  label:'LinkedIn',  color:'#0ea5e9' },
  { href:'https://instagram.com/ajaygangwar2907',          icon:<Instagram size={17}/>, label:'Instagram', color:'#e1306c' },
  { href:'mailto:gangwar030@gmail.com',                     icon:<Mail size={17}/>,      label:'Email',     color:'#6366f1' },
]

const NAV = [
  { label:'About',    href:'#about'    },
  { label:'Skills',   href:'#skills'   },
  { label:'Projects', href:'#projects' },
  { label:'Contact',  href:'#contact'  },
]

const TECH = ['Spring Boot','React.js','MySQL','Docker','AWS','Gemini AI','JWT','Git']

export default function Footer() {
  return (
    <footer style={{ background:'#030309', borderTop:'1px solid #1e1e35' }}>
      <div style={{ maxWidth:'1100px', margin:'0 auto', padding:'56px 24px 0' }}>
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr', gap:'40px', paddingBottom:'40px', borderBottom:'1px solid #1e1e35' }} className="footer-grid">

          {/* Brand col */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'14px' }}>
              <div style={{ width:'34px', height:'34px', borderRadius:'8px', background:'linear-gradient(135deg,#6366f1,#a855f7)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'13px', fontWeight:800, color:'#fff', boxShadow:'0 0 16px rgba(99,102,241,0.4)' }}>AG</div>
              <span style={{ fontSize:'16px', fontWeight:700, color:'#f1f5f9' }}>Ajay <span style={{ color:'#6366f1' }}>Gangwar</span></span>
            </div>
            <p style={{ fontSize:'13px', color:'#475569', lineHeight:1.75, maxWidth:'280px', marginBottom:'20px' }}>
              Full Stack Java Developer building scalable, AI-powered web applications with Spring Boot, React, and AWS.
            </p>
            {/* Tech chips */}
            <div style={{ display:'flex', flexWrap:'wrap', gap:'6px' }}>
              {TECH.map(t => (
                <span key={t} style={{ fontSize:'10.5px', padding:'3px 9px', borderRadius:'5px', background:'rgba(99,102,241,0.08)', border:'1px solid rgba(99,102,241,0.18)', color:'#6366f1', fontWeight:500 }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Nav col */}
          <div>
            <p style={{ fontSize:'11px', fontWeight:600, color:'#334155', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'16px' }}>Navigation</p>
            <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
              {NAV.map(l => (
                <a key={l.label} href={l.href} style={{ fontSize:'13.5px', color:'#475569', textDecoration:'none', transition:'color 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.color='#94a3b8'}
                  onMouseLeave={e=>e.currentTarget.style.color='#475569'}
                >{l.label}</a>
              ))}
            </div>
          </div>

          {/* Connect col */}
          <div>
            <p style={{ fontSize:'11px', fontWeight:600, color:'#334155', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'16px' }}>Connect</p>
            <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} target={s.href.startsWith('mailto')?undefined:'_blank'} rel="noopener noreferrer"
                  style={{ display:'flex', alignItems:'center', gap:'10px', fontSize:'13px', color:'#475569', textDecoration:'none', transition:'color 0.2s' }}
                  onMouseEnter={e=>{ e.currentTarget.style.color=s.color }}
                  onMouseLeave={e=>{ e.currentTarget.style.color='#475569' }}
                >
                  {s.icon} {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'20px 0', flexWrap:'wrap', gap:'10px' }}>
          <span style={{ fontSize:'12.5px', color:'#334155' }}>© 2026 Ajay Gangwar. All rights reserved.</span>
          <span style={{ fontSize:'12.5px', color:'#334155', display:'flex', alignItems:'center', gap:'5px' }}>
            Built with <Heart size={12} style={{ color:'#f87171', fill:'#f87171' }}/> using React, Vite &amp; Tailwind CSS
          </span>
        </div>
      </div>

      <style>{`
        @media(max-width:700px){ .footer-grid{ grid-template-columns:1fr !important; } }
      `}</style>
    </footer>
  )
}
