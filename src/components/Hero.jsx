import { motion } from 'framer-motion'
import { fadeUp, stagger } from '../utils/animations'
import photo from '../assets/t.jpeg'

export default function Hero({ dark }) {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-20 px-6 md:px-20 max-w-6xl mx-auto w-full relative overflow-hidden"
    >
      {/* Pink animated ball */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -z-10 top-10 right-10"
      >
        <div
          className="w-40 h-40 rounded-full blur-3xl opacity-40"
          style={{
            background:
              'radial-gradient(circle, rgba(236,72,153,0.9) 0%, rgba(236,72,153,0.15) 70%, transparent 100%)',
          }}
        />
      </motion.div>

      <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-20 w-full py-16">
        
        {/* Left: Text */}
        <motion.div
          className="flex-1"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs tracking-widest uppercase text-pink-500 font-medium mb-4"
          >
            Available for Internship , Job
          </motion.p>

          <motion.h1
            variants={fadeUp}
            style={{ fontFamily: 'DM Serif Display, serif' }}
            className={`text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-3 ${
              dark ? 'text-white' : 'text-gray-900'
            }`}
          >
            Hi, I'm
            <br />
            <span className="text-pink-500">
              Tapasvi Chaulkar.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className={`text-lg md:text-xl font-light mb-3 tracking-tight ${
              dark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Full Stack Developer , web devloper
          </motion.p>

          <motion.p
            variants={fadeUp}
            className={`text-sm leading-relaxed max-w-md mb-8 ${
              dark ? 'text-gray-500' : 'text-gray-600'
            }`}
          >
            Fast-learning and adaptable software developer skilled in
            React.js, Next.js, Node.js, Express.js, and MongoDB with
            experience building responsive full-stack applications.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block px-6 py-3 bg-pink-500 text-white rounded-lg text-sm font-medium shadow-[0_4px_14px_rgba(236,72,153,0.3)]"
            >
              View Projects
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{
                borderColor: '#ec4899',
                color: '#ec4899',
                scale: 1.02,
                y: -2,
              }}
              whileTap={{ scale: 0.97 }}
              className={`inline-block px-6 py-3 rounded-lg text-sm font-medium border-[1.5px] transition-all duration-200 ${
                dark
                  ? 'border-gray-500 text-gray-100'
                  : 'border-gray-400 text-gray-500'
              }`}
            >
              Contact
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right: Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.2,
          }}
          className="relative flex-shrink-0"
        >
          {/* Photo frame */}
          <div
            style={{
              width: 'clamp(200px, 28vw, 300px)',
              height: 'clamp(240px, 33vw, 360px)',
              borderRadius: '140px 140px 100px 100px',
              border: dark
                ? '2px solid #374151'
                : '2px solid #fbcfe8',
              overflow: 'hidden',
              background: dark
                ? '#1f2937'
                : 'linear-gradient(160deg, #fdf2f8 0%, #fce7f3 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <img
              src={photo}
              alt="Tapasvi"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.parentNode.innerHTML += `
                  <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:8px;">
                    <div style="width:80px;height:80px;border-radius:50%;background:#ec4899;display:flex;align-items:center;justify-content:center;font-size:2rem;color:white;font-family:serif;">T</div>
                    <span style="font-size:0.7rem;color:#9ca3af;">Add your photo here</span>
                  </div>`
              }}
            />
          </div>

          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              repeat: Infinity,
              duration: 3,
              ease: 'easeInOut',
            }}
            className={`absolute -top-3 -right-4 rounded-xl px-3 py-2 text-xs font-medium text-pink-500 shadow-sm border-[1.5px] border-pink-200 ${
              dark ? 'bg-gray-900' : 'bg-white'
            }`}
          >
            ✦ Open to Work
          </motion.div>

          {/* Floating stack */}
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{
              repeat: Infinity,
              duration: 3.5,
              ease: 'easeInOut',
              delay: 0.5,
            }}
            className={`absolute -bottom-2 -left-5 rounded-xl px-3 py-2 text-xs shadow-sm border-[1.5px] ${
              dark
                ? 'bg-gray-900 border-gray-700 text-gray-400'
                : 'bg-white border-gray-100 text-gray-400'
            }`}
          >
            React · Next.js · Node.js ·express.js ·tailwind css
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}