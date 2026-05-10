import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const toggleDark = () => setDark(d => !d)

  return (
    <div className={dark ? 'dark' : ''}>
      <div className={`min-h-screen transition-colors duration-300 ${dark ? 'bg-gray-950 text-white' : 'bg-[#fafaf9] text-gray-900'}`}>
        <Navbar dark={dark} toggleDark={toggleDark} />
        <main>
          <Hero dark={dark} />
          <About dark={dark} />
          <Projects dark={dark} />
          <Contact dark={dark} />
        </main>
        <Footer dark={dark} />
      </div>
    </div>
  )
}
