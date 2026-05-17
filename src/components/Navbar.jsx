import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const navLinks = ['About', 'Projects', 'Contact']

export default function Navbar({ dark, toggleDark }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-20 h-16 transition-all duration-300 ${
        scrolled
          ? dark
            ? 'bg-gray-950/90 backdrop-blur-md border-b border-gray-800'
            : 'bg-[#fafaf9]/90 backdrop-blur-md border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      {/* Logo */}
      <span
        style={{ fontFamily: 'DM Serif Display, serif' }}
        className={`text-xl tracking-tight ${dark ? 'text-white' : 'text-gray-900'}`}
      >
        Tapasvi <span className="text-pink-500">.</span>
      </span>

      {/* Links + Toggle */}
      <div className="flex items-center gap-6">
        {navLinks.map((link) => (
          <motion.a
            key={link}
            href={`#${link.toLowerCase()}`}
            whileHover={{ color: '#ec4899' }}
            className={`text-sm font-normal transition-colors duration-200 hidden sm:block ${dark ? 'text-gray-400' : 'text-gray-400'}`}
          >
            {link}
          </motion.a>
        ))}

        {/* Dark mode toggle */}
        <motion.button
          onClick={toggleDark}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle dark mode"
          className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-all duration-200 ${
            dark
              ? 'border-gray-700 bg-gray-800 text-yellow-300'
              : 'border-gray-200 bg-white text-gray-500'
          }`}
        >
          {dark ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="5"/>
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </motion.button>
      </div>
    </motion.nav>
  )
}
