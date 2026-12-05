import { useEffect, useState, useRef } from 'react'

// Konami Code sequence
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']

function Confetti() {
  const canvasRef = useRef(null)
  const rafRef    = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    canvas.width  = window.innerWidth
    canvas.height = window.innerHeight

    const COLORS = ['#6366f1','#a855f7','#06b6d4','#84cc16','#f59e0b','#f1f5f9']
    const pieces = Array.from({ length: 160 }, () => ({
      x:   Math.random() * canvas.width,
      y:   Math.random() * -canvas.height,
      w:   Math.random() * 10 + 5,
      h:   Math.random() * 6  + 3,
      vx:  (Math.random() - 0.5) * 3,
      vy:  Math.random() * 4 + 2,
      rot: Math.random() * 360,
      vr:  (Math.random() - 0.5) * 6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      opacity: 1,
    }))

    let frame = 0
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      frame++
      pieces.forEach(p => {
        p.x   += p.vx
        p.y   += p.vy
        p.rot += p.vr
        p.vy  += 0.05
        if (frame > 120) p.opacity -= 0.008

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot * Math.PI / 180)
        ctx.globalAlpha = Math.max(0, p.opacity)
        ctx.fillStyle   = p.color
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()
      })
      if (frame < 240) rafRef.current = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <canvas ref={canvasRef} style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:99990 }} />
  )
}

export default function EasterEgg() {
  const [seq,     setSeq]     = useState([])
  const [active,  setActive]  = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handler = (e) => {
      setSeq(prev => {
        const next = [...prev, e.key].slice(-KONAMI.length)
        if (next.join(',') === KONAMI.join(',')) {
          setActive(true)
          setVisible(true)
          setTimeout(() => setVisible(false), 4000)
          setTimeout(() => setActive(false), 4500)
        }
        return next
      })
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  if (!active) return null

  return (
    <>
      <Confetti />
      {visible && (
        <div style={{
          position:'fixed', top:'50%', left:'50%', transform:'translate(-50%,-50%)',
          zIndex:99991, textAlign:'center', pointerEvents:'none',
          animation:'eggPop 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards',
        }}>
          <div style={{ fontSize:'64px', marginBottom:'12px' }}>🎉</div>
          <div style={{
            background:'rgba(14,14,26,0.95)', border:'1px solid #6366f1',
            borderRadius:'20px', padding:'24px 36px',
            boxShadow:'0 0 48px rgba(99,102,241,0.4)',
          }}>
            <p style={{ fontSize:'22px', fontWeight:800, color:'#f1f5f9', marginBottom:'6px', letterSpacing:'-0.5px' }}>
              🕹️ Konami Code Unlocked!
            </p>
            <p style={{ fontSize:'14px', color:'#6366f1', fontWeight:600 }}>
              You found the Easter Egg 🥚
            </p>
            <p style={{ fontSize:'12px', color:'#475569', marginTop:'8px' }}>
              ↑↑↓↓←→←→BA — nice moves!
            </p>
          </div>
        </div>
      )}
      <style>{`
        @keyframes eggPop {
          from { opacity:0; transform:translate(-50%,-50%) scale(0.5); }
          to   { opacity:1; transform:translate(-50%,-50%) scale(1); }
        }
      `}</style>
    </>
  )
}
