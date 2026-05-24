import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { SKILLS_DATA } from '../../constants/projects';

const colorMap = {
  cyan: { color: 'var(--cyan)', dim: 'var(--cyan-dim)' },
  violet: { color: 'var(--violet)', dim: 'var(--violet-dim)' },
  emerald: { color: 'var(--emerald)', dim: 'var(--emerald-dim)' },
};

function SkillRow({
  category,
  skills,
  color,
  rowIndex,
}: {
  category: string;
  skills: string[];
  color: 'cyan' | 'violet' | 'emerald';
  rowIndex: number;
}) {
  const colors = colorMap[color];
  const rowRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={rowRef}
      style={{
        display: 'grid',
        gridTemplateColumns: '200px 1fr',
        gap: 'var(--space-xl)',
        alignItems: 'center',
        padding: 'var(--space-lg) 0',
        borderBottom: '1px solid rgba(248, 250, 252, 0.04)',
      }}
      className="skill-row"
    >
      {/* Category label */}
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: rowIndex * 0.1, duration: 0.5 }}
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
          fontWeight: 600,
          color: colors.color,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}
      >
        {category}
      </motion.span>

      {/* Skill pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
        {skills.map((skill, i) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: rowIndex * 0.1 + i * 0.05,
              duration: 0.4,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ scale: 1.05 }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 500,
              color: colors.color,
              background: colors.dim,
              padding: '0.375rem 0.875rem',
              borderRadius: 'var(--radius-full)',
              border: `1px solid ${colors.color}15`,
              letterSpacing: '0.02em',
              cursor: 'none',
              transition: 'background 0.2s ease, transform 0.2s ease',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.background = `${colors.color}25`;
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.background = colors.dim;
            }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const headlineRef = useScrollAnimation();

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Section headline */}
        <div
          ref={headlineRef}
          style={{
            opacity: 0,
            transform: 'translateY(40px)',
            transition:
              'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="animate-target"
        >
          <h2 className="section-headline">The Stack</h2>
        </div>

        {/* Skill rows */}
        <div>
          {SKILLS_DATA.map((row, i) => (
            <SkillRow
              key={row.category}
              category={row.category}
              skills={row.skills}
              color={row.color}
              rowIndex={i}
            />
          ))}
        </div>
      </div>

      <style>{`
        .animate-target.animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        @media (max-width: 768px) {
          .skill-row {
            grid-template-columns: 1fr !important;
            gap: var(--space-sm) !important;
          }
        }
      `}</style>
    </section>
  );
}
