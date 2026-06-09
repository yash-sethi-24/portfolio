import './App.css'
import Stars from './components/Stars'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div className="relative bg-[#040812] min-h-screen">
      <Stars />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <footer className="relative z-10 text-center py-8 text-slate-600 text-sm border-t border-[#4f8ef7]/5">
        <p>Designed & built by Yash Sethi · {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default App
