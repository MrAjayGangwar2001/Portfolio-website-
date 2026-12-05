import { useState, useEffect } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { useScrollProgressBar } from '../hooks/useScrollProgress'

const NAV_LINKS = [
  { label: 'Home',     href: '#home'     },
  { label: 'About',    href: '#about'    },
  { label: 'Skills',   href: '#skills'   },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact'  },
]

export default function Navbar() {
  const [open,      setOpen]      = useState(false)
  const [scrolled,  setScrolled]  = useState(false)
  const [activeSection, setActive] = useState('home')
  const progressRef = useScrollProgressBar()

  // Shrink on scroll
  useEffect(() => {
    // setState only fires a re-render when the boolean actually flips
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Active section highlight
  useEffect(() => {
    const sections = NAV_LINKS.map(l => l.href.slice(1))
    // A thin band across the middle of the viewport: works for sections of any
    // height (the old 40% threshold never fired for sections taller than 2.5 screens)
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const downloadResume = (e) => {
    e.preventDefault()
    const a = document.createElement('a')
    a.href = '/AjayResume.pdf'
    a.download = 'Ajay-Gangwar-Resume.pdf'
    a.click()
  }

  return (
    <>
      {/* Scroll progress bar */}
      <div ref={progressRef} className="scroll-progress" />

      <nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          // solid bar also while the mobile menu is open, so the hero doesn't show through the header
          background: (scrolled || open) ? 'rgba(5,5,15,0.88)' : 'transparent',
          backdropFilter: (scrolled || open) ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: (scrolled || open) ? 'blur(20px)' : 'none',
          borderBottom: (scrolled || open) ? '1px solid rgba(30,30,53,0.8)' : '1px solid transparent',
          transition: 'background 0.4s ease, border-color 0.4s ease, padding 0.4s ease',
          padding: scrolled ? '10px 0' : '18px 0',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Brand */}
          <a href="#home" aria-label="Ajay Gangwar, back to top" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '34px', height: '34px', borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366f1, #a855f7)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px', fontWeight: 800, color: '#fff', letterSpacing: '-0.5px',
              boxShadow: '0 0 16px rgba(99,102,241,0.4)',
            }}>AG</div>
            <span style={{ fontSize: '16px', fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.3px' }}>
              Ajay <span style={{ color: '#6366f1' }}>Gangwar</span>
            </span>
          </a>

          {/* Desktop nav */}
          <ul style={{ gap: '4px', listStyle: 'none', margin: 0, padding: 0, alignItems: 'center' }}
              className="hidden md:flex">
            {NAV_LINKS.map(link => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    style={{
                      textDecoration: 'none',
                      padding: '7px 14px',
                      borderRadius: '8px',
                      fontSize: '13.5px',
                      fontWeight: 500,
                      color: isActive ? '#f1f5f9' : '#64748b',
                      background: isActive ? 'rgba(99,102,241,0.12)' : 'transparent',
                      border: isActive ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
                      transition: 'all 0.2s ease',
                      display: 'block',
                    }}
                    onMouseEnter={e => { if(!isActive) e.currentTarget.style.color = '#94a3b8' }}
                    onMouseLeave={e => { if(!isActive) e.currentTarget.style.color = '#64748b' }}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}

            {/* Hire Me button */}
            <li style={{ marginLeft: '8px' }}>
              <button
                onClick={downloadResume}
                style={{
                  display: 'flex', alignItems: 'center', gap: '7px',
                  padding: '8px 18px', borderRadius: '20px',
                  background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                  border: 'none', color: '#fff',
                  fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                  boxShadow: '0 0 16px rgba(99,102,241,0.3)',
                  transition: 'opacity 0.2s, transform 0.15s',
                }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.85'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <Download size={13} /> Resume
              </button>
            </li>
          </ul>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}
            className="flex md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div style={{
            background: 'rgba(5,5,15,0.97)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid #1e1e35',
            padding: '16px 24px 20px',
          }}
          className="flex md:hidden flex-col gap-1">
            {NAV_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{
                  textDecoration: 'none', color: '#94a3b8',
                  padding: '11px 14px', borderRadius: '8px',
                  fontSize: '15px', fontWeight: 500,
                  transition: 'background 0.2s, color 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#1e1e35'; e.currentTarget.style.color = '#f1f5f9' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94a3b8' }}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={downloadResume}
              style={{
                marginTop: '8px', padding: '11px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                border: 'none', color: '#fff',
                fontSize: '14px', fontWeight: 600, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              }}
            >
              <Download size={15} /> Download Resume
            </button>
          </div>
        )}
      </nav>
    </>
  )
}