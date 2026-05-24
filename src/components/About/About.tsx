import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation, useInView } from '../../hooks/useScrollAnimation';
import { useCounterAnimation } from '../../hooks/useCounterAnimation';
import { TERMINAL_LINES } from '../../utils/animation-configs';

function TerminalWindow() {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasStarted = useRef(false);

  const inViewRef = useInView(
    (isInView) => {
      if (isInView && !hasStarted.current) {
        hasStarted.current = true;
        TERMINAL_LINES.forEach((line, i) => {
          setTimeout(() => {
            setVisibleLines((prev) => Math.max(prev, i + 1));
          }, line.delay);
        });
      }
    },
    { threshold: 0.3 }
  );

  return (
    <div
      ref={(el) => {
        // Assign both refs
        containerRef.current = el;
        if (el) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (inViewRef as any).current = el;
        }
      }}
      style={{
        background: 'rgba(13, 17, 23, 0.9)',
        border: '1px solid rgba(248, 250, 252, 0.06)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
      }}
    >
      {/* Terminal header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '12px 16px',
          borderBottom: '1px solid rgba(248, 250, 252, 0.04)',
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF5F56' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FFBD2E' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27C93F' }} />
        <span
          style={{
            marginLeft: 12,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            color: 'var(--text-tertiary)',
          }}
        >
          manoj_rs@system:~
        </span>
      </div>

      {/* Terminal body */}
      <div style={{ padding: '16px 20px', minHeight: 240 }}>
        {TERMINAL_LINES.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={
              i < visibleLines
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -10 }
            }
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(0.7rem, 1.2vw, 0.85rem)',
              color:
                line.text.includes('✓')
                  ? 'var(--emerald)'
                  : line.text.includes('status')
                  ? 'var(--cyan)'
                  : line.text.includes('availability')
                  ? 'var(--violet)'
                  : 'var(--text-secondary)',
              lineHeight: 2,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
            }}
          >
            {line.text}
          </motion.div>
        ))}
        {/* Blinking cursor */}
        <span
          style={{
            display: 'inline-block',
            width: 8,
            height: 16,
            background: 'var(--cyan)',
            animation: 'cursorBlink 1s step-end infinite',
            verticalAlign: 'middle',
          }}
        />
      </div>
    </div>
  );
}

function StatCard({
  value,
  label,
  suffix,
  decimals,
}: {
  value: number;
  label: string;
  suffix?: string;
  decimals?: number;
}) {
  const { ref, displayValue } = useCounterAnimation({
    end: value,
    duration: 2000,
    decimals: decimals || 0,
    suffix: suffix || '',
  });

  return (
    <div
      ref={ref}
      className="glass-card"
      style={{
        padding: 'var(--space-xl) var(--space-2xl)',
        textAlign: 'center',
        flex: '1 1 200px',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 700,
          color: 'var(--cyan)',
          letterSpacing: '-0.02em',
          marginBottom: 'var(--space-xs)',
        }}
      >
        {displayValue}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)',
          letterSpacing: '0.02em',
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function About() {
  const headlineRef = useScrollAnimation();

  return (
    <section
      id="about"
      className="section"
      style={{ position: 'relative' }}
    >
      <div className="container">
        {/* Section headline */}
        <div
          ref={headlineRef}
          style={{
            opacity: 0,
            transform: 'translateY(40px)',
            transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="animate-target"
        >
          <h2 className="section-headline">The Architecture</h2>
        </div>

        {/* Split layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 3fr)',
            gap: 'var(--space-3xl)',
            marginBottom: 'var(--space-3xl)',
          }}
          className="about-grid"
        >
          {/* Left: Terminal */}
          <TerminalWindow />

          {/* Right: Bio */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                maxWidth: 600,
              }}
            >
              Final-year ECE engineer from Mysuru building AI systems end-to-end.
              From fine-tuning transformers on 15GB of low-resource audio to
              architecting multi-agent LLM pipelines with adversarial evaluation
              and human-in-the-loop governance.
            </p>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                maxWidth: 600,
                marginTop: 'var(--space-lg)',
              }}
            >
              I understand what happens at the{' '}
              <span style={{ color: 'var(--cyan)' }}>model layer</span>, the{' '}
              <span style={{ color: 'var(--violet)' }}>agent layer</span>, the{' '}
              <span style={{ color: 'var(--emerald)' }}>evaluation layer</span>,
              and the production layer — not just how to call an API.
            </p>
          </div>
        </div>

        {/* Stat cards */}
        <div
          style={{
            display: 'flex',
            gap: 'var(--space-lg)',
            flexWrap: 'wrap',
          }}
        >
          <StatCard value={10} label="Systems Shipped" />
          <StatCard value={15} suffix="GB+" label="Data Processed" />
          <StatCard value={0.32} decimals={2} label="WER Achieved" />
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        .animate-target.animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
