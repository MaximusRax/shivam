import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { GamingCorner } from './components/sections/GamingCorner'
import { Hero } from './components/sections/Hero'
import { Interests } from './components/sections/Interests'
import { Projects } from './components/sections/Projects'
import { SocialConnect } from './components/sections/SocialConnect'
import { AmbientBackground } from './components/visuals/AmbientBackground'
import { useInitialHashScroll } from './hooks/useInitialHashScroll'
import { ThemeProvider } from './providers/ThemeProvider'

export default function App() {
  useInitialHashScroll()

  return (
    <ThemeProvider>
      <a
        href="#main"
        className="skip-link rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-contrast"
      >
        Skip to content
      </a>
      <AmbientBackground />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Interests />
        <Projects />
        <GamingCorner />
        <SocialConnect />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  )
}
