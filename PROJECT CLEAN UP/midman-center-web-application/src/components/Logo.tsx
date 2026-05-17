import { motion } from 'framer-motion';

export default function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: { icon: 24, text: 'text-sm' },
    md: { icon: 32, text: 'text-lg' },
    lg: { icon: 48, text: 'text-2xl' },
  };
  const s = sizes[size];

  return (
    <div className="flex items-center gap-2">
      <motion.div
        className="relative"
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <svg width={s.icon} height={s.icon} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Shield outer */}
          <path
            d="M24 4L6 12V22C6 33.1 13.7 43.3 24 46C34.3 43.3 42 33.1 42 22V12L24 4Z"
            fill="url(#shieldGrad)"
            stroke="url(#strokeGrad)"
            strokeWidth="1.5"
          />
          {/* Inner hexagon network */}
          <path
            d="M24 14L32 18.5V27.5L24 32L16 27.5V18.5L24 14Z"
            fill="none"
            stroke="#00e5ff"
            strokeWidth="1"
            opacity="0.6"
          />
          {/* Center node */}
          <circle cx="24" cy="23" r="3" fill="#00e5ff" opacity="0.9" />
          {/* Connection lines */}
          <line x1="24" y1="20" x2="24" y2="14" stroke="#00e5ff" strokeWidth="0.8" opacity="0.4" />
          <line x1="21.4" y1="24.5" x2="16" y2="27.5" stroke="#00e5ff" strokeWidth="0.8" opacity="0.4" />
          <line x1="26.6" y1="24.5" x2="32" y2="27.5" stroke="#00e5ff" strokeWidth="0.8" opacity="0.4" />
          {/* Orbiting dots */}
          <circle cx="24" cy="14" r="1.5" fill="#4fc3f7" />
          <circle cx="16" cy="27.5" r="1.5" fill="#4fc3f7" />
          <circle cx="32" cy="27.5" r="1.5" fill="#4fc3f7" />
          {/* Glow filter */}
          <defs>
            <linearGradient id="shieldGrad" x1="6" y1="4" x2="42" y2="46" gradientUnits="userSpaceOnUse">
              <stop stopColor="rgba(0,229,255,0.08)" />
              <stop offset="1" stopColor="rgba(33,150,243,0.04)" />
            </linearGradient>
            <linearGradient id="strokeGrad" x1="6" y1="4" x2="42" y2="46" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00e5ff" stopOpacity="0.6" />
              <stop offset="1" stopColor="#2196f3" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 rounded-full bg-cyan-glow/10 blur-lg" />
      </motion.div>
      <div className="flex flex-col">
        <span className={`${s.text} font-bold tracking-wider text-white font-poppins`}>
          MIDMAN<span className="text-cyan-glow"> CENTER</span>
        </span>
      </div>
    </div>
  );
}
