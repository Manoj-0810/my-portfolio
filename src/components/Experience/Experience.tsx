import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { EXPERIENCE_DATA } from '../../constants/projects';

function TimelineNode({
  item,
  index,
}: {
  item: typeof EXPERIENCE_DATA[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        delay: index * 0.2,
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        display: 'flex',
        gap: 'var(--space-xl)',
        position: 'relative',
        paddingBottom: 'var(--space-3xl)',
      }}
    >
      {/* Timeline line + dot */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          flexShrink: 0,
          width: 24,
        }}
      >
        {/* Dot */}
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            background: item.isCurrent ? 'var(--emerald)' : 'var(--cyan)',
            border: `2px solid ${item.isCurrent ? 'var(--emerald)' : 'var(--cyan)'}`,
            animation: item.isCurrent ? 'dotPulse 2s ease-in-out infinite' : 'none',
            flexShrink: 0,
            zIndex: 2,
            position: 'relative',
          }}
        />
        {/* Line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: index * 0.2 + 0.3,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            width: 1,
            flex: 1,
            background: 'linear-gradient(to bottom, rgba(0, 217, 255, 0.3), transparent)',
            transformOrigin: 'top',
          }}
        />
      </div>

      {/* Content */}
      <div style={{ flex: 1, paddingTop: 0 }}>
        {/* Period badge */}
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            color: item.isCurrent ? 'var(--emerald)' : 'var(--text-tertiary)',
            letterSpacing: '0.05em',
            marginBottom: 'var(--space-xs)',
            display: 'block',
          }}
        >
          {item.period}
        </span>

        {/* Title */}
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: 'var(--space-xs)',
            letterSpacing: '-0.01em',
          }}
        >
          {item.title}
        </h3>

        {/* Company + Location */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.9rem',
            color: item.isCurrent ? 'var(--cyan)' : 'var(--text-secondary)',
            marginBottom: 'var(--space-md)',
          }}
        >
          {item.company}
          <span style={{ color: 'var(--text-tertiary)', margin: '0 8px' }}>·</span>
          {item.location}
        </p>

        {/* Bullets */}
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          {item.bullets.map((bullet, bi) => (
            <motion.li
              key={bi}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 + bi * 0.1 + 0.3 }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                paddingLeft: 'var(--space-md)',
                position: 'relative',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  color: 'var(--cyan)',
                  fontSize: '0.7rem',
                  top: 5,
                }}
              >
                ▸
              </span>
              {bullet}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const headlineRef = useScrollAnimation();

  return (
    <section id="experience" className="section">
      <div className="container" style={{ maxWidth: 800 }}>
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
          <h2 className="section-headline">The Signal</h2>
        </div>

        {/* Timeline */}
        <div>
          {EXPERIENCE_DATA.map((item, i) => (
            <TimelineNode key={i} item={item} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        .animate-target.animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
}
