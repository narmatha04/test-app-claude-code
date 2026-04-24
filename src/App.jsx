import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <span className="nav-logo">Portfolio</span>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <Hero />
      <About />
      <Projects />
      <Contact />
      <footer className="footer">
        <p>© 2026 · Built with React &amp; Vite</p>
      </footer>
    </div>
  )
}
