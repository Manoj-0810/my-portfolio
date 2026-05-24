import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMagneticEffect } from '../../hooks/useMagneticEffect';
import { TYPEWRITER, LOAD_SEQUENCE } from '../../utils/animation-configs';

export default function HeroContent() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [showScroll, setShowScroll] = useState(true);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const ctaRef1 = useMagneticEffect({ radius: 100, strength: 0.25 });
  const ctaRef2 = useMagneticEffect({ radius: 100, strength: 0.25 });

  // Page load sequence
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Typewriter cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % TYPEWRITER.roles.length);
    }, TYPEWRITER.displayDuration);
    return () => clearInterval(interval);
  }, []);

  // Auto-hide scroll indicator
  useEffect(() => {
    scrollTimerRef.current = setTimeout(() => setShowScroll(false), 5000);
    return () => {
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  // Name split into letters for stagger
  const nameLetters = 'MANOJ RS'.split('');

  return (
    <div
      style={{
        position: 'relative',
        zIndex: 'var(--z-content)' as unknown as number,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        textAlign: 'center',
        padding: '0 var(--container-padding)',
      }}
    >
      {/* Name — staggered letter animation */}
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3rem, 8vw, 6rem)',
          fontWeight: 800,
          letterSpacing: '-0.04em',
          lineHeight: 1,
          marginBottom: 'var(--space-lg)',
          display: 'flex',
          gap: '0.02em',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {nameLetters.map((letter, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{
              delay: (i * LOAD_SEQUENCE.nameStagger) / 1000,
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="gradient-text"
            style={{
              display: 'inline-block',
              minWidth: letter === ' ' ? '0.3em' : undefined,
            }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </motion.span>
        ))}
      </h1>

      {/* Typewriter subtitle */}
      <div
        style={{
          height: 36,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 'var(--space-md)',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={roleIndex}
            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
              color: 'var(--cyan)',
              fontWeight: 500,
              letterSpacing: '0.05em',
            }}
          >
            {TYPEWRITER.roles[roleIndex]}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* One-liner tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : {}}
        transition={{ delay: LOAD_SEQUENCE.subtitleStart / 1000, duration: 0.6 }}
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(0.875rem, 1.5vw, 1.125rem)',
          color: 'var(--text-secondary)',
          letterSpacing: '0.05em',
          maxWidth: 500,
          marginBottom: 'var(--space-2xl)',
          lineHeight: 1.6,
        }}
      >
        I don&apos;t run notebooks. I ship production AI systems.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        transition={{
          delay: LOAD_SEQUENCE.ctaStart / 1000,
          duration: 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          display: 'flex',
          gap: 'var(--space-md)',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: 'var(--space-3xl)',
        }}
      >
        {/* Primary CTA */}
        <motion.button
          ref={ctaRef1}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          }}
          aria-label="Explore my work"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.9rem',
            fontWeight: 600,
            color: 'var(--bg-deep)',
            background: 'var(--cyan)',
            border: 'none',
            borderRadius: 'var(--radius-full)',
            padding: '0.875rem 2rem',
            cursor: 'none',
            letterSpacing: '0.02em',
            transition: 'box-shadow 0.3s ease',
            boxShadow: '0 0 20px rgba(0, 217, 255, 0.2)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 0 40px rgba(0, 217, 255, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 217, 255, 0.2)';
          }}
        >
          Explore My Work
        </motion.button>

        {/* Secondary CTA */}
        <motion.button
          ref={ctaRef2}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            window.open('https://drive.google.com/file/d/19MFaDH4qgrmqSvsVUJNy32VDGCiTyO-2/view?usp=drive_link', '_blank');
          }}
          aria-label="Download resume"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.9rem',
            fontWeight: 600,
            color: 'var(--cyan)',
            background: 'transparent',
            border: '1.5px solid var(--cyan)',
            borderRadius: 'var(--radius-full)',
            padding: '0.875rem 2rem',
            cursor: 'none',
            letterSpacing: '0.02em',
            transition: 'box-shadow 0.3s ease, background 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 0 24px rgba(0, 217, 255, 0.2)';
            e.currentTarget.style.background = 'rgba(0, 217, 255, 0.06)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.background = 'transparent';
          }}
        >
          Download Resume
        </motion.button>
      </motion.div>

      {/* Animated scroll indicator */}
      <AnimatePresence>
        {showScroll && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'absolute',
              bottom: 100,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
            }}
            aria-hidden="true"
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                color: 'var(--text-tertiary)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
            >
              Scroll
            </span>
            <div
              style={{
                width: 1,
                height: 40,
                background: 'linear-gradient(to bottom, var(--text-tertiary), transparent)',
                position: 'relative',
              }}
            >
              <motion.div
                animate={{ y: [0, 24, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: '50%',
                  background: 'var(--cyan)',
                  position: 'absolute',
                  left: -1.5,
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
