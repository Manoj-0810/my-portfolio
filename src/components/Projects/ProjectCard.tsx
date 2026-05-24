import { motion } from 'framer-motion';
import type { Project } from '../../constants/projects';

const colorVars = {
  cyan: {
    color: 'var(--cyan)',
    dim: 'var(--cyan-dim)',
    glow: 'var(--cyan-glow)',
  },
  violet: {
    color: 'var(--violet)',
    dim: 'var(--violet-dim)',
    glow: 'var(--violet-glow)',
  },
  emerald: {
    color: 'var(--emerald)',
    dim: 'var(--emerald-dim)',
    glow: 'var(--emerald-glow)',
  },
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const colors = colorVars[project.color];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        delay: index * 0.08,
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      onHoverStart={(e) => {
        const el = e.target as HTMLElement;
        if (el.closest('.project-card')) {
          const card = el.closest('.project-card') as HTMLElement;
          card.style.boxShadow = `0 0 24px ${colors.glow}`;
          card.style.borderColor = colors.color;
        }
      }}
      onHoverEnd={(e) => {
        const el = e.target as HTMLElement;
        if (el.closest('.project-card')) {
          const card = el.closest('.project-card') as HTMLElement;
          card.style.boxShadow = 'none';
          card.style.borderColor = 'rgba(248, 250, 252, 0.06)';
        }
      }}
      className={`project-card bento-${project.bentoSize.toLowerCase()}`}
      style={{
        background: 'rgba(13, 17, 23, 0.8)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(248, 250, 252, 0.06)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-xl)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-md)',
        transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
        cursor: 'none',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Gradient border glow accent */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${colors.color}, transparent)`,
          opacity: 0.3,
        }}
      />

      {/* Node inspector header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${colors.color}40`, paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: colors.color, boxShadow: `0 0 10px ${colors.glow}` }} />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              fontWeight: 600,
              color: colors.color,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            NODE_{project.id.toUpperCase()} // {project.category}
          </span>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-tertiary)' }}>INSPECT_MODE: ACTIVE</span>
      </div>

      {/* Project name */}
      <h3
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: project.bentoSize === 'LARGE' ? 'clamp(1.25rem, 2vw, 1.75rem)' : '1.25rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          letterSpacing: '-0.01em',
          lineHeight: 1.2,
          textTransform: 'uppercase',
        }}
      >
        &gt; {project.title}
      </h3>

      {/* Tagline */}
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
          flex: 1,
        }}
      >
        {project.tagline}
      </p>

      {/* Impact metric (Data Stream) */}
      {project.impactMetric && (
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '0.75rem', borderRadius: '4px', borderLeft: `2px solid ${colors.color}`, display: 'flex', alignItems: 'baseline', gap: 'var(--space-xs)', marginTop: '0.5rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: project.bentoSize === 'LARGE' ? 'clamp(1.5rem, 3vw, 2.5rem)' : '1.5rem',
              fontWeight: 700,
              color: colors.color,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              textShadow: `0 0 10px ${colors.glow}`,
            }}
          >
            {project.impactMetric}
          </span>
          {project.impactLabel && (
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--text-secondary)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              {project.impactLabel}
            </span>
          )}
        </div>
      )}

      {/* Tech stack data points */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--space-xs)',
          marginTop: 'auto',
          borderTop: '1px dashed rgba(248, 250, 252, 0.1)',
          paddingTop: '0.75rem',
        }}
      >
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="mono-badge"
            style={{
              color: 'var(--text-secondary)',
              background: 'transparent',
              border: `1px solid ${colors.color}30`,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              padding: '0.2rem 0.5rem',
            }}
          >
            [{tech}]
          </span>
        ))}
      </div>

      {/* Links */}
      {(project.github || project.live) && (
        <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'var(--space-xs)' }}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                padding: '0.375rem 0.875rem',
                border: '1px solid rgba(248, 250, 252, 0.1)',
                borderRadius: 'var(--radius-full)',
                transition: 'all 0.2s ease',
                cursor: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors.color;
                e.currentTarget.style.color = colors.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(248, 250, 252, 0.1)';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live demo`}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                padding: '0.375rem 0.875rem',
                border: '1px solid rgba(248, 250, 252, 0.1)',
                borderRadius: 'var(--radius-full)',
                transition: 'all 0.2s ease',
                cursor: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors.color;
                e.currentTarget.style.color = colors.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(248, 250, 252, 0.1)';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Live Demo
            </a>
          )}
        </div>
      )}
    </motion.article>
  );
}
