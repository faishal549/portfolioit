

import './App.css'
import Header from './component/Header'
import Tech from './component/Tech'
import Projects from './component/Projects'
import Contact from './component/Contact'
import Certificate from './component/Certificate'
import Footer from './component/Footer'
import Hero from './component/Hero'

function App() {
  return (
    <>
      <Header />

      <section id="home" className="min-h-screen">
        <Hero />
      </section>

      <section id="tech" className="min-h-screen">
        <Tech />
      </section>

      <section id="recognition" className="min-h-screen">
        <Certificate />
      </section>

      <section id="projects" className="min-h-screen">
        <Projects />
      </section>

      <section id="contact" className="min-h-screen">
        <Contact />
      </section>

      <Footer />
    </>
  )
}

export default App
