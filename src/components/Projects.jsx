// Projects.jsx

import { motion } from 'framer-motion'
import { stagger, fadeUp, useInView } from '../utils/animations'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Projects({ dark }) {
  const [ref, inView] = useInView()

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-28 px-6 md:px-20 transition-colors duration-300 relative overflow-hidden ${
        dark ? 'bg-gray-900' : 'bg-pink-50'
      }`}
    >
      {/* Pink Animated Ball */}
      <motion.div
        animate={{
          y: [0, -25, 0],
          x: [0, 15, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-20 right-10 -z-10"
      >
        <div
          className="w-60 h-60 rounded-full blur-3xl opacity-20"
          style={{
            background:
              'radial-gradient(circle, rgba(236,72,153,0.9) 0%, rgba(236,72,153,0.15) 70%, transparent 100%)',
          }}
        />
      </motion.div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs tracking-widest uppercase text-pink-500 font-medium mb-3"
          >
            Selected work
          </motion.p>

          <motion.h2
            variants={fadeUp}
            style={{ fontFamily: 'DM Serif Display, serif' }}
            className={`text-4xl md:text-5xl leading-[1.1] tracking-tight mb-12 ${
              dark ? 'text-white' : 'text-gray-900'
            }`}
          >
            Things I've built.
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                dark={dark}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}