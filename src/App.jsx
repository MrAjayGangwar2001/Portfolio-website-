import { useState, useCallback } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Navbar        from './components/Navbar'
import Hero          from './components/Hero'
import About         from './components/About'
import Skills        from './components/Skills'
import Projects      from './components/Projects'
import Contact       from './components/Contact'
import Footer        from './components/Footer'
import EasterEgg     from './components/EasterEgg'
import { useSmoothScroll } from './hooks/useSmoothScroll'

function Site() {
  useSmoothScroll()
  return (
    <div style={{ background:'#05050f', minHeight:'100vh' }}>
      <EasterEgg />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])

  return (
    <>
      {loading ? <LoadingScreen onDone={done} /> : <Site />}
    </>
  )
}
