// SVG illustrations for Chandu's Mart

const MangoSVG = ({ size = 80, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <ellipse cx="40" cy="58" rx="28" ry="30" fill="#FCD34D"/>
    <ellipse cx="38" cy="55" rx="24" ry="27" fill="#F59E0B"/>
    <ellipse cx="30" cy="42" rx="7" ry="10" fill="rgba(255,255,255,0.28)" transform="rotate(-15 30 42)"/>
    <path d="M40 28 Q44 18 50 12" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path d="M44 20 Q56 12 62 20 Q56 27 44 20Z" fill="#059669"/>
    <path d="M44 20 Q50 8 58 10" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
  </svg>
);

const CoconutSVG = ({ size = 80, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 90 95" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="45" cy="60" r="30" fill="#92400E"/>
    <circle cx="45" cy="58" r="28" fill="#A16207"/>
    <path d="M22 53 Q45 66 68 53" stroke="#78350F" strokeWidth="1.5" fill="none"/>
    <path d="M19 64 Q45 77 71 64" stroke="#78350F" strokeWidth="1.5" fill="none"/>
    <ellipse cx="34" cy="47" rx="6" ry="9" fill="rgba(255,255,255,0.14)" transform="rotate(-10 34 47)"/>
    <path d="M45 30 Q30 18 20 10" stroke="#059669" strokeWidth="3" strokeLinecap="round" fill="none"/>
    <path d="M45 30 Q60 18 70 10" stroke="#059669" strokeWidth="3" strokeLinecap="round" fill="none"/>
    <path d="M45 30 Q42 16 42 6" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path d="M45 30 Q34 14 28 7" stroke="#10B981" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M45 30 Q56 14 62 7" stroke="#10B981" strokeWidth="2" strokeLinecap="round" fill="none"/>
  </svg>
);

const DrumstickSVG = ({ size = 80, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 50 110" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="22" y="8" width="6" height="94" rx="3" fill="#4ADE80"/>
    <rect x="23" y="8" width="4" height="94" rx="2" fill="#22C55E"/>
    {[20, 35, 50, 65, 80, 95].map((y, i) => (
      <ellipse key={i} cx="25" cy={y} rx="5" ry="2.5" fill="#16A34A"/>
    ))}
    <path d="M25 8 Q15 3 8 8 Q15 11 25 8Z" fill="#4ADE80"/>
    <path d="M25 8 Q35 3 42 8 Q35 11 25 8Z" fill="#4ADE80"/>
    <path d="M25 8 Q24 0 25 -3" stroke="#065F46" strokeWidth="2" strokeLinecap="round" fill="none"/>
  </svg>
);

const CurryLeafSVG = ({ size = 80, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M40 76 Q40 42 40 8" stroke="#065F46" strokeWidth="2" fill="none"/>
    {[15, 27, 40, 53, 66].map((y, i) => (
      <g key={i}>
        <ellipse cx={27} cy={y - 4} rx="10" ry="5" fill="#10B981" transform={`rotate(-22 27 ${y - 4})`}/>
        <ellipse cx={53} cy={y - 4} rx="10" ry="5" fill="#10B981" transform={`rotate(22 53 ${y - 4})`}/>
      </g>
    ))}
  </svg>
);

const ChiliSVG = ({ size = 80, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 60 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M30 22 C42 22 50 37 48 62 C46 77 38 90 30 92 C22 90 14 77 12 62 C10 37 18 22 30 22Z" fill="#EF4444"/>
    <path d="M30 22 C38 22 44 37 42 62 C40 77 34 90 30 92" fill="#DC2626"/>
    <ellipse cx="23" cy="40" rx="4" ry="9" fill="rgba(255,255,255,0.28)" transform="rotate(-10 23 40)"/>
    <path d="M30 22 Q32 11 30 6" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path d="M30 13 Q21 5 15 9 Q22 16 30 13Z" fill="#059669"/>
  </svg>
);

const TomatoSVG = ({ size = 80, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="40" cy="46" r="30" fill="#F87171"/>
    <circle cx="40" cy="44" r="28" fill="#EF4444"/>
    <ellipse cx="29" cy="34" rx="8" ry="11" fill="rgba(255,255,255,0.24)" transform="rotate(-15 29 34)"/>
    {[-20, 0, 20, -10, 10].map((angle, i) => (
      <path key={i}
        d={`M40 16 Q${40 + Math.sin((angle * Math.PI) / 180) * 14} ${8 - Math.cos((angle * Math.PI) / 180) * 6} ${40 + Math.sin((angle * Math.PI) / 180) * 20} 16`}
        stroke="#065F46" strokeWidth="2" strokeLinecap="round" fill="none"/>
    ))}
    <path d="M40 16 Q42 9 40 5" stroke="#065F46" strokeWidth="2" strokeLinecap="round" fill="none"/>
  </svg>
);

const BananaSVG = ({ size = 80, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 90 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M15 60 Q25 30 55 18 Q75 12 78 22 Q80 30 65 38 Q45 48 30 70Z" fill="#FDE68A"/>
    <path d="M15 60 Q25 30 55 18 Q75 12 78 22" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path d="M20 58 Q30 32 58 20 Q76 14 77 23" stroke="#FCD34D" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M78 22 Q82 16 80 10" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <ellipse cx="45" cy="36" rx="4" ry="12" fill="rgba(255,255,255,0.22)" transform="rotate(25 45 36)"/>
  </svg>
);

const OnionSVG = ({ size = 80, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <ellipse cx="40" cy="57" rx="28" ry="30" fill="#C084FC"/>
    <ellipse cx="40" cy="55" rx="26" ry="28" fill="#A855F7"/>
    <path d="M20 46 Q40 36 60 46" stroke="#7C3AED" strokeWidth="1.5" fill="none"/>
    <path d="M15 60 Q40 50 65 60" stroke="#7C3AED" strokeWidth="1.5" fill="none"/>
    <ellipse cx="29" cy="43" rx="6" ry="9" fill="rgba(255,255,255,0.22)" transform="rotate(-15 29 43)"/>
    <path d="M40 27 Q40 16 40 9" stroke="#065F46" strokeWidth="3" strokeLinecap="round" fill="none"/>
    <path d="M40 27 Q29 18 24 12" stroke="#065F46" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M40 27 Q51 18 56 12" stroke="#059669" strokeWidth="2" strokeLinecap="round" fill="none"/>
  </svg>
);

window.MangoSVG = MangoSVG;
window.CoconutSVG = CoconutSVG;
window.DrumstickSVG = DrumstickSVG;
window.CurryLeafSVG = CurryLeafSVG;
window.ChiliSVG = ChiliSVG;
window.TomatoSVG = TomatoSVG;
window.BananaSVG = BananaSVG;
window.OnionSVG = OnionSVG;
