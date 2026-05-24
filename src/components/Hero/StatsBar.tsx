import { motion } from 'framer-motion';
import { useCounterAnimation } from '../../hooks/useCounterAnimation';
import { STATS } from '../../constants/projects';

function StatItem({
  value,
  label,
  suffix,
  decimals,
  index,
}: {
  value: number;
  label: string;
  suffix?: string;
  decimals?: number;
  index: number;
}) {
  const { ref, displayValue } = useCounterAnimation({
    end: value,
    duration: 2000,
    decimals: decimals || 0,
    suffix: suffix || '',
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 1.5 + index * 0.15,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 'var(--space-sm)',
        padding: '0 var(--space-lg)',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(1.5rem, 3vw, 2rem)',
          fontWeight: 700,
          color: 'var(--cyan)',
          letterSpacing: '-0.02em',
        }}
      >
        {displayValue}
      </span>
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(0.7rem, 1vw, 0.8rem)',
          color: 'var(--text-tertiary)',
          letterSpacing: '0.02em',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </motion.div>
  );
}

export default function StatsBar() {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 'var(--z-content)' as unknown as number,
        borderTop: '1px solid rgba(248, 250, 252, 0.04)',
        background: 'rgba(2, 4, 8, 0.6)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 'var(--space-xl)',
          padding: 'var(--space-lg) 0',
        }}
      >
        {STATS.map((stat, i) => (
          <StatItem
            key={stat.label}
            value={stat.value}
            label={stat.label}
            suffix={stat.suffix}
            decimals={stat.decimals}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
