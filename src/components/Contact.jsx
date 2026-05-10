import { useState } from 'react'
import { motion } from 'framer-motion'
import { fadeUp, stagger, useInView } from '../utils/animations'

const EMAIL = 'neelamgupta0584@gmail.com'
const SOCIALS = [
  { name: 'GitHub', href: 'https://github.com/neelam1106' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/neelam-gupta-546074298' },
  // { name: 'Dribbble', href: 'https://dribbble.com' },
]

export default function Contact({ dark }) {
  const [ref, inView] = useInView()
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <section id="contact" ref={ref} className="py-28 px-6 md:px-20">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.p variants={fadeUp} className="text-xs tracking-widest uppercase text-pink-500 font-medium mb-3">
            Say hello
          </motion.p>

          <motion.h2
            variants={fadeUp}
            style={{ fontFamily: 'DM Serif Display, serif' }}
            className={`text-4xl md:text-5xl leading-[1.1] tracking-tight mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}
          >
            Let's work together.
          </motion.h2>

          <motion.p variants={fadeUp} className={`text-sm leading-relaxed mb-10 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            I'm currently open to freelance projects, full-time roles, and interesting collaborations.
            If you're building something thoughtful, I'd love to hear about it.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center">
            <motion.a
              href={`mailto:${EMAIL}`}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block px-6 py-3 bg-pink-500 text-white rounded-lg text-sm font-medium shadow-[0_4px_14px_rgba(236,72,153,0.25)]"
            >
              {EMAIL}
            </motion.a>

            <motion.button
              onClick={handleCopy}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className={`px-5 py-3 rounded-lg border-[1.5px] text-sm cursor-pointer transition-all duration-200 ${
                dark
                  ? 'border-gray-700 bg-gray-900 text-gray-400 hover:border-pink-800 hover:text-pink-400'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-pink-200 hover:text-pink-400'
              }`}
            >
              {copied ? '✓ Copied!' : 'Copy email'}
            </motion.button>
          </motion.div>

          <motion.div variants={fadeUp} className="flex gap-6 justify-center mt-12">
            {SOCIALS.map((s) => (
              <motion.a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ color: '#ec4899', y: -2 }}
                className={`text-sm font-normal transition-all duration-200 ${dark ? 'text-gray-600' : 'text-gray-500'}`}
              >
                {s.name}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
