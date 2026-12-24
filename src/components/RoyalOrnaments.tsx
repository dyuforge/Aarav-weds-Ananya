export function RoyalFloralBorder() {
  return (
    <div className="w-full overflow-hidden pointer-events-none select-none">
      <svg viewBox="0 0 1200 72" className="w-full h-10 sm:h-14" preserveAspectRatio="none">
        <path
          d="M0 10 Q150 48 300 10 T600 10 T900 10 T1200 10"
          fill="none"
          stroke="#D4AF62"
          strokeWidth="2.5"
        />
        {[75, 225, 375, 525, 675, 825, 975, 1125].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={28} r={6} fill="#D4AF62" />
            <circle cx={cx} cy={28} r={10} fill="none" stroke="#D4AF62" strokeWidth="1" strokeDasharray="2 3" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function RoyalMandalaDivider({ className = 'w-48 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 40" className={className} fill="none">
      <line x1="0" y1="20" x2="96" y2="20" stroke="#D4AF62" strokeWidth="1.2" opacity="0.8" />
      <line x1="164" y1="20" x2="260" y2="20" stroke="#D4AF62" strokeWidth="1.2" opacity="0.8" />
      <circle cx="130" cy="20" r="14" stroke="#D4AF62" strokeWidth="1.4" />
      <circle cx="130" cy="20" r="7" fill="#D4AF62" fillOpacity="0.25" stroke="#D4AF62" strokeWidth="1" />
      <circle cx="130" cy="20" r="3" fill="#D4AF62" />
      <path d="M104 20 L114 14 L114 26 Z" fill="#D4AF62" opacity="0.7" />
      <path d="M156 20 L146 14 L146 26 Z" fill="#D4AF62" opacity="0.7" />
    </svg>
  );
}

export function GaneshaCrest({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <circle cx="50" cy="50" r="46" stroke="#D4AF62" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="50" cy="50" r="38" stroke="#D4AF62" strokeWidth="1" opacity="0.7" />
      <path
        d="M50 22 C58 22 64 28 64 36 C64 41 61 45 57 47 C62 50 65 56 64 63 C63 70 57 74 50 74 C43 74 37 70 36 63 C35 56 38 50 43 47 C39 45 36 41 36 36 C36 28 42 22 50 22 Z"
        fill="#D4AF62"
        fillOpacity="0.2"
        stroke="#D4AF62"
        strokeWidth="1.6"
      />
      <path d="M50 44 C50 56 58 60 56 68 C55 71 51 71 49 69" stroke="#D4AF62" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="50" cy="34" r="2.2" fill="#D4AF62" />
    </svg>
  );
}
