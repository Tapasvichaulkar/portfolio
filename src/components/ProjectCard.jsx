import { motion } from 'framer-motion'
import { fadeUp } from '../utils/animations'

const GitHubIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
)

const FigmaIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4zm0-20H4c-2.208 0-4 1.792-4 4s1.792 4 4 4h4V4zM12 0H8C5.792 0 4 1.792 4 4s1.792 4 4 4h4V0zm4 0c-2.208 0-4 1.792-4 4v4h4c2.208 0 4-1.792 4-4s-1.792-4-4-4zm0 8h-4v4h4c2.208 0 4-1.792 4-4s-1.792-4-4-4z"/>
  </svg>
)

export default function ProjectCard({ project, dark }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6, boxShadow: dark ? '0 16px 40px rgba(0,0,0,0.4)' : '0 16px 40px rgba(0,0,0,0.09)' }}
      style={{
        background: dark ? '#111827' : '#ffffff',
        borderRadius: '14px',
        border: dark ? '1.5px solid #1f2937' : '1.5px solid #e5e7eb',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'box-shadow 0.3s ease',
      }}
    >
      {/* Card top / placeholder */}
      <div
        style={{
          height: '140px',
          background: project.color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '3rem',
          position: 'relative',
          overflow: 'hidden',
          userSelect: 'none',
        }}
        aria-hidden="true"
      >
        <span style={{ filter: 'saturate(0.8)' }}>{project.emoji}</span>

        {/* Figma badge */}
        {project.figma && (
          <div style={{
            position: 'absolute', top: '10px', right: '10px',
            background: 'rgba(255,255,255,0.85)', borderRadius: '6px',
            padding: '3px 8px', fontSize: '0.65rem', fontWeight: 600,
            color: '#9d174d', display: 'flex', alignItems: 'center', gap: '4px'
          }}>
            <FigmaIcon /> Figma
          </div>
        )}

        {/* Tags */}
        <div style={{
          position: 'absolute', bottom: '8px', right: '8px',
          display: 'flex', gap: '4px', flexWrap: 'wrap', justifyContent: 'flex-end',
        }}>
          {project.tags.slice(0, 2).map((tag) => (
            <span key={tag} style={{
              fontSize: '0.6rem', padding: '2px 7px', borderRadius: '100px',
              background: 'rgba(255,255,255,0.75)', color: project.accent, fontWeight: 500,
            }}>{tag}</span>
          ))}
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
        <h3 style={{
          fontSize: '0.9rem', fontWeight: 500, letterSpacing: '-0.02em',
          color: dark ? '#f9fafb' : '#1c1c1c', lineHeight: 1.3,
        }}>
          {project.title}
        </h3>

        <p style={{
          fontSize: '0.8rem', color: dark ? '#e5e8ec' : '#13161a',
          lineHeight: 1.6, flex: 1,
        }}>
          {project.description}
        </p>

        {/* All tags row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
          {project.tags.map(tag => (
            <span key={tag} style={{
              fontSize: '0.6rem', padding: '2px 7px', borderRadius: '100px',
              border: `1px solid ${dark ? '#374151' : '#e5e7eb'}`,
              color: dark ? '#9ca3af' : '#6b7280',
            }}>{tag}</span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          {project.github && (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ color: '#ec4899' }}
              style={{
                fontSize: '0.78rem', color: dark ? '#6b7280' : '#9ca3af',
                display: 'inline-flex', alignItems: 'center', gap: '5px',
                fontWeight: 500, transition: 'color 0.2s',
              }}
            >
              <GitHubIcon /> GitHub →
            </motion.a>
          )}
          {project.figma && (
            <motion.a
              href={project.figma}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ color: '#ec4899' }}
              style={{
                fontSize: '0.78rem', color: dark ? '#6b7280' : '#9ca3af',
                display: 'inline-flex', alignItems: 'center', gap: '5px',
                fontWeight: 500, transition: 'color 0.2s',
              }}
            >
              <FigmaIcon /> Live Prototype →
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
