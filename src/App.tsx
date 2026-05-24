import { Suspense, lazy } from 'react';
import Navigation from './components/shared/Navigation';
import CustomCursor from './components/shared/CustomCursor';
import ScrollProgress from './components/shared/ScrollProgress';
import NeuralNetwork from './components/Hero/NeuralNetwork';
import HeroContent from './components/Hero/HeroContent';
import StatsBar from './components/Hero/StatsBar';

// Lazy load below-fold sections for performance
const About = lazy(() => import('./components/About/About'));
const ProjectGrid = lazy(() => import('./components/Projects/ProjectGrid'));
const Skills = lazy(() => import('./components/Skills/Skills'));
const Experience = lazy(() => import('./components/Experience/Experience'));
const Certifications = lazy(() => import('./components/Certifications/Certifications'));
const Contact = lazy(() => import('./components/Contact/Contact'));

function LoadingFallback() {
  return (
    <div
      style={{
        minHeight: '40vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 24,
          height: 24,
          border: '2px solid var(--cyan-dim)',
          borderTop: '2px solid var(--cyan)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default function App() {
  return (
    <>
      {/* Custom cursor */}
      <CustomCursor />

      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Fixed navigation */}
      <Navigation />

      {/* Hero Section */}
      <section
        id="hero"
        style={{
          position: 'relative',
          minHeight: '100vh',
          overflow: 'hidden',
          background: 'var(--bg-deep)',
        }}
      >
        <NeuralNetwork />
        <HeroContent />
        <StatsBar />
      </section>

      {/* Below-fold sections */}
      <Suspense fallback={<LoadingFallback />}>
        <About />
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        <ProjectGrid />
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        <Skills />
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        <Experience />
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        <Certifications />
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        <Contact />
      </Suspense>

      {/* Footer */}
      <footer
        style={{
          padding: 'var(--space-2xl) 0',
          borderTop: '1px solid rgba(248, 250, 252, 0.04)',
          textAlign: 'center',
          background: '#0A0F1A',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 'var(--space-lg)',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '-0.02em',
            }}
            className="gradient-text"
          >
            MANOJ RS
          </span>
          <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>·</span>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              color: 'var(--text-tertiary)',
              letterSpacing: '0.03em',
            }}
          >
            Built with precision
          </span>
          <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>·</span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--text-tertiary)',
            }}
          >
            2026
          </span>
        </div>
      </footer>
    </>
  );
}
