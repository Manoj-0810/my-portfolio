import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { CERTIFICATIONS } from '../../constants/projects';

export default function Certifications() {
  const headlineRef = useScrollAnimation();

  return (
    <section className="section" style={{ paddingTop: 'var(--space-3xl)' }}>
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
          <h2
            className="section-headline"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            Certifications
          </h2>
        </div>

        {/* Cert cards row */}
        <div
          style={{
            display: 'flex',
            gap: 'var(--space-lg)',
            flexWrap: 'wrap',
          }}
        >
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.provider}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="glass-card"
              style={{
                flex: '1 1 280px',
                padding: 'var(--space-xl) var(--space-2xl)',
              }}
            >
              {/* Provider */}
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'var(--violet)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: 'var(--space-md)',
                }}
              >
                {cert.provider}
              </div>

              {/* Items */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 'var(--space-sm)',
                }}
              >
                {cert.items.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)',
                      background: 'var(--violet-dim)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid rgba(124, 58, 237, 0.1)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Verify link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          style={{ marginTop: 'var(--space-xl)', textAlign: 'center' }}
        >
          <a
            href="https://bit.ly/manoj-certificates"
            target="_blank"
            rel="noopener noreferrer"
            className="link-hover"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              cursor: 'none',
              letterSpacing: '0.03em',
            }}
          >
            Verify all certifications →
          </a>
        </motion.div>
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
