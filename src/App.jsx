import { useLayoutEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import LoadingScreen from './components/LoadingScreen'
import ProfileMetadata from './components/ProfileMetadata'
import Header from './components/Header'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Thesis from './components/Thesis'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

const SHOW_LOADING_SCREEN = false

function Portfolio() {
  useLayoutEffect(() => {
    // The browser may look for the fragment before React mounts the sections.
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div className="portfolio-shell">
      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#home" className="site-mark" aria-label="Back to top">ADP<span>.</span></a>
        <div className="nav-links">
          {[
            ['Thesis', '#thesis'],
            ['Projects', '#projects'],
            ['Skills', '#skills'],
            ['Education', '#education'],
            ['Contact', '#contact'],
          ].map(([label, href]) => (
            <a key={href} href={href} className="nav-link">{label}</a>
          ))}
        </div>
      </nav>

      <main>
        <Header />
        <Thesis />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  const portfolio = <Portfolio />

  return (
    <>
      <ProfileMetadata />
      {SHOW_LOADING_SCREEN ? <LoadingScreen>{portfolio}</LoadingScreen> : portfolio}
      <Analytics />
    </>
  )
}

export default App
