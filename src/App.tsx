import './App.css'
import CursorSpotlight from './components/CursorSpotlight'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <CursorSpotlight />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <footer className="max-w-5xl mx-auto px-6 py-8 border-t border-[#1a1a1a]">
        <p className="text-[#333] text-xs">© {new Date().getFullYear()} Yash Sethi</p>
      </footer>
    </div>
  )
}

export default App
