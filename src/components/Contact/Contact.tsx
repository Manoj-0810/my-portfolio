import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation, useInView } from '../../hooks/useScrollAnimation';

const CONTACT_LINES = [
  { label: 'to', value: 'manoj_rs@system', color: 'var(--cyan)' },
  { label: 'status', value: 'available_june_2026', color: 'var(--emerald)' },
  { label: 'location', value: 'bengaluru | remote', color: 'var(--text-secondary)' },
  { label: 'email', value: 'manojshyva123@gmail.com', color: 'var(--cyan)', href: 'mailto:manojshyva123@gmail.com' },
  { label: 'phone', value: '+91 6360800896', color: 'var(--text-secondary)', href: 'tel:+916360800896' },
  { label: 'github', value: 'github.com/Manoj-0810', color: 'var(--violet)', href: 'https://github.com/Manoj-0810' },
  { label: 'linkedin', value: 'linkedin.com/in/manoj-r-s-644560275', color: 'var(--violet)', href: 'https://www.linkedin.com/in/manoj-r-s-644560275/' },
];

const SOCIAL_ICONS = [
  {
    name: 'GitHub',
    url: 'https://github.com/Manoj-0810',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/manoj-r-s-644560275/',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/Manoj__RS/',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
  },
  {
    name: 'Email',
    url: 'mailto:manojshyva123@gmail.com',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

export default function Contact() {
  const headlineRef = useScrollAnimation();
  const [visibleLines, setVisibleLines] = useState(0);
  const hasStarted = useRef(false);

  const terminalRef = useInView(
    (inView) => {
      if (inView && !hasStarted.current) {
        hasStarted.current = true;
        CONTACT_LINES.forEach((_, i) => {
          setTimeout(() => setVisibleLines((p) => Math.max(p, i + 1)), i * 200);
        });
      }
    },
    { threshold: 0.3 }
  );

  return (
    <section
      id="contact"
      className="section"
      style={{
        background: 'linear-gradient(to bottom, var(--bg-deep), #0A0F1A)',
      }}
    >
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
          <h2 className="section-headline">Initiate Connection</h2>
        </div>

        {/* Terminal contact block */}
        <div
          ref={terminalRef}
          style={{
            background: 'rgba(13, 17, 23, 0.9)',
            border: '1px solid rgba(248, 250, 252, 0.06)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            marginBottom: 'var(--space-3xl)',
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
              connection@manoj_rs:~
            </span>
          </div>

          {/* Terminal body */}
          <div style={{ padding: '20px 24px' }}>
            {CONTACT_LINES.map((line, i) => (
              <motion.div
                key={line.label}
                initial={{ opacity: 0, x: -10 }}
                animate={i < visibleLines ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.3 }}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'clamp(0.75rem, 1.2vw, 0.9rem)',
                  lineHeight: 2.2,
                  display: 'flex',
                  gap: 'var(--space-sm)',
                }}
              >
                <span style={{ color: 'var(--text-tertiary)' }}>{'>'}</span>
                <span style={{ color: 'var(--text-tertiary)' }}>{line.label}:</span>
                {line.href ? (
                  <a
                    href={line.href}
                    target={line.href.startsWith('mailto') || line.href.startsWith('tel') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="link-hover"
                    style={{
                      color: line.color,
                      textDecoration: 'none',
                      cursor: 'none',
                    }}
                  >
                    {line.value}
                  </a>
                ) : (
                  <span style={{ color: line.color }}>{line.value}</span>
                )}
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
                marginTop: 8,
              }}
            />
          </div>
        </div>

        {/* Social icon links */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 'var(--space-xl)',
            flexWrap: 'wrap',
          }}
        >
          {SOCIAL_ICONS.map((social, i) => (
            <motion.a
              key={social.name}
              href={social.url}
              target={social.url.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={`Connect on ${social.name}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.15 }}
              style={{
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 48,
                height: 48,
                borderRadius: '50%',
                border: '1px solid rgba(248, 250, 252, 0.1)',
                transition: 'all 0.3s ease',
                cursor: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--cyan)';
                e.currentTarget.style.borderColor = 'var(--cyan)';
                e.currentTarget.style.boxShadow = '0 0 20px var(--cyan-glow)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.borderColor = 'rgba(248, 250, 252, 0.1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {social.svg}
            </motion.a>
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
