
import { motion } from 'framer-motion'
import { fadeUp, stagger, useInView } from '../utils/animations'

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'MongoDB',
  'MySQL',
  'Java',
  'Technical SEO',
  'On-Page SEO',
  'Docker',
  'GitHub',
  'Vercel',
]

export default function About({ dark }) {
  const [ref, inView] = useInView()

  return (
    <section
      id="about"
      ref={ref}
      className="py-28 px-6 md:px-20 max-w-6xl mx-auto relative overflow-hidden"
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
        className="absolute top-10 right-0 -z-10"
      >
        <div
          className="w-52 h-52 rounded-full blur-3xl opacity-30"
          style={{
            background:
              'radial-gradient(circle, rgba(236,72,153,0.9) 0%, rgba(236,72,153,0.15) 70%, transparent 100%)',
          }}
        />
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
      >
        {/* Left Side */}
        <div>
          <motion.p
            variants={fadeUp}
            className="text-xs tracking-widest uppercase text-pink-500 font-medium mb-4"
          >
            About me
          </motion.p>

          <motion.h2
            variants={fadeUp}
            style={{ fontFamily: 'DM Serif Display, serif' }}
            className={`text-4xl md:text-5xl leading-[1.1] tracking-tight mb-5 ${
              dark ? 'text-white' : 'text-gray-900'
            }`}
          >
            Building modern web
            <br />
            <em>experiences with passion.</em>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className={`text-sm leading-relaxed mb-4 ${
              dark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            I'm a full stack developer passionate about creating
            responsive, interactive, and user-friendly web applications
            using modern technologies like React.js, Next.js, Node.js,
            Express.js, and MongoDB.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className={`text-sm leading-relaxed ${
              dark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            I enjoy transforming ideas into real-world projects with
            clean UI, smooth animations, and strong performance while
            continuously learning and improving my development skills.
          </motion.p>
        </div>

        {/* Right Side */}
        <motion.div variants={fadeUp}>
          <p
            className={`text-xs tracking-widest uppercase mb-4 ${
              dark ? 'text-gray-600' : 'text-gray-300'
            }`}
          >
            Skills & Tools
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {skills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  delay: 0.3 + i * 0.05,
                  duration: 0.3,
                }}
                whileHover={{
                  borderColor: '#ec4899',
                  color: '#ec4899',
                  scale: 1.05,
                }}
                className={`px-4 py-1.5 rounded-full border-[1.5px] text-xs font-normal cursor-default transition-all duration-200 ${
                  dark
                    ? 'border-gray-700 text-gray-400 bg-gray-900'
                    : 'border-gray-200 text-gray-700 bg-white'
                }`}
              >
                {skill}
              </motion.span>
            ))}
          </div>

          {/* Quote Box */}
          <div
            style={{
              background: dark
                ? 'rgba(236,72,153,0.07)'
                : '#fdf2f8',
              border: dark
                ? '1px solid rgba(236,72,153,0.2)'
                : '1px solid #fbcfe8',
              borderRadius: '12px',
              padding: '1.25rem 1.5rem',
            }}
          >
            <p
              className={`text-sm leading-relaxed font-light italic ${
                dark ? 'text-pink-300' : 'text-pink-700'
              }`}
            >
              "Creating modern digital experiences with clean design,
              smooth interaction, and purposeful development."
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
