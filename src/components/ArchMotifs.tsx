import { motion } from 'motion/react';

export function BrandArchMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Outer Architectural Pointed Arch Frame */}
      <path
        d="M6 35V19C6 11.2 12.2 5.8 20 4C27.8 5.8 34 11.2 34 19V35"
        stroke="var(--gold-bright)"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      {/* Inner Precision Diamond Core */}
      <path
        d="M20 11L27 20L20 29L13 20L20 11Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Keystone Axis Dot */}
      <circle cx="20" cy="20" r="2" fill="var(--gold-bright)" />
    </svg>
  );
}

export function HeroArchBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1200 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-40 dark:opacity-30"
      >
        {/* Architectural Concentric Arches */}
        <motion.path
          d="M180 720 V330 C180 155 360 65 600 32 C840 65 1020 155 1020 330 V720"
          stroke="var(--gold-bright)"
          strokeOpacity="0.35"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M260 720 V350 C260 205 410 125 600 96 C790 125 940 205 940 350 V720"
          stroke="var(--gold-bright)"
          strokeOpacity="0.24"
          strokeWidth="1"
          strokeDasharray="4 6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Compass Geometric Axes */}
        <motion.line
          x1="600"
          y1="0"
          x2="600"
          y2="720"
          stroke="var(--gold-bright)"
          strokeOpacity="0.16"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.1 }}
        />
        <motion.line
          x1="120"
          y1="340"
          x2="1080"
          y2="340"
          stroke="var(--gold-bright)"
          strokeOpacity="0.12"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.15 }}
        />
        {/* Slowly Rotating Outer Engineering Orbit */}
        <motion.circle
          cx="600"
          cy="340"
          r="250"
          stroke="var(--gold-bright)"
          strokeOpacity="0.14"
          strokeWidth="1"
          strokeDasharray="3 10"
          style={{ originX: '600px', originY: '340px' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        />
        <motion.circle
          cx="600"
          cy="340"
          r="210"
          stroke="var(--gold-bright)"
          strokeOpacity="0.16"
          strokeWidth="1"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.25 }}
        />
        <motion.path
          d="M600 130 L810 340 L600 550 L390 340 Z"
          stroke="var(--gold-bright)"
          strokeOpacity="0.16"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
        />
        {/* Pulsing Keystone Signal Node */}
        <motion.circle
          cx="600"
          cy="340"
          r="5"
          fill="var(--gold-bright)"
          fillOpacity="0.35"
          animate={{ r: [4, 12, 4], fillOpacity: [0.45, 0.08, 0.45] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}

export function ArchFrameCorners({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className="absolute top-0 start-0 w-3 h-3 border-t border-s border-[var(--gold-bright)]" />
      <span className="absolute top-0 end-0 w-3 h-3 border-t border-e border-[var(--gold-bright)]" />
      <span className="absolute bottom-0 start-0 w-3 h-3 border-b border-s border-[var(--gold-bright)]" />
      <span className="absolute bottom-0 end-0 w-3 h-3 border-b border-e border-[var(--gold-bright)]" />
    </div>
  );
}
