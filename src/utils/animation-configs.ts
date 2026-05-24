/**
 * Animation configuration constants
 */

export const LOAD_SEQUENCE = {
  /** Name letter stagger delay */
  nameStagger: 60,
  /** Subtitle typewriter start */
  subtitleStart: 600,
  /** Three.js canvas fade-in start */
  canvasStart: 900,
  /** Canvas fade-in duration */
  canvasDuration: 800,
  /** CTA buttons slide-up start */
  ctaStart: 1200,
  /** Stats counter start */
  statsStart: 1500,
} as const;

export const SCROLL_ANIMATIONS = {
  /** Section headline animation */
  headline: {
    translateY: 40,
    duration: 600,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  /** Project card stagger */
  projectCard: {
    staggerMs: 80,
    translateY: 30,
    duration: 500,
  },
  /** Skill pill stagger */
  skillPill: {
    staggerMs: 50,
    translateX: -20,
    duration: 400,
  },
  /** Timeline node */
  timelineNode: {
    duration: 800,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const;

export const TYPEWRITER = {
  roles: [
    'AI/ML Engineer',
    'Multi-Agent Systems',
    'Speech AI Builder',
    'Backend Engineer',
    'Production ML Systems',
  ],
  /** Duration each role is displayed (ms) */
  displayDuration: 2000,
  /** Transition fade duration (ms) */
  fadeDuration: 400,
} as const;

export const CURSOR = {
  /** Inner dot size (px) */
  dotSize: 8,
  /** Outer ring size (px) */
  ringSize: 24,
  /** Expanded ring size on hover (px) */
  ringExpandedSize: 48,
  /** Inner dot lag (ms equivalent in lerp factor) */
  dotLag: 0.2,
  /** Outer ring lag (ms equivalent in lerp factor) */
  ringLag: 0.08,
} as const;

export const TERMINAL_LINES = [
  { text: '> initializing manoj_rs.system...', delay: 0 },
  { text: '> loading: speech_ai_module ✓', delay: 400 },
  { text: '> loading: multi_agent_orchestration ✓', delay: 800 },
  { text: '> loading: rag_pipeline ✓', delay: 1200 },
  { text: '> loading: production_backend ✓', delay: 1600 },
  { text: '> loading: voice_ai_integration ✓', delay: 2000 },
  { text: '> status: all systems operational', delay: 2400 },
  { text: '> location: mysuru → bengaluru', delay: 2800 },
  { text: '> availability: june_2026', delay: 3200 },
] as const;
