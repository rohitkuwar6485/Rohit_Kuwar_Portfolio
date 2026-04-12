import Navbar from "./layouts/Navbar"
import About from "./sections/About"
import Contacts from "./sections/Contacts"
import Education from "./sections/Education"
import Experience from "./sections/Experience"
import Hero from "./sections/Hero"
import Projects from "./sections/Projects"
import Skills from "./sections/Skills"


function App() {

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contacts />
      </main>
    </div>
  )
}

export default App
