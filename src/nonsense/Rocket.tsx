// 연두부 1호. 몸통은 두부, 코는 분홍, 창문 안에는 구구 대표.
export default function Rocket() {
  return (
    <svg viewBox="0 0 120 240" width="100%" height="100%">
      <g className="ml-rocket__flame">
        <path d="M38 176 Q60 250 82 176 Z" fill="#ff3d7f" />
        <path d="M46 176 Q60 228 74 176 Z" fill="#ffe14d" />
        <path d="M53 176 Q60 205 67 176 Z" fill="#fff8e7" />
      </g>
      <path d="M22 150 L6 182 L30 172 Z" fill="#2e5bff" stroke="#0b0820" strokeWidth="3" strokeLinejoin="round" />
      <path d="M98 150 L114 182 L90 172 Z" fill="#2e5bff" stroke="#0b0820" strokeWidth="3" strokeLinejoin="round" />
      <path d="M26 58 Q60 -6 94 58 Z" fill="#ff3d7f" stroke="#0b0820" strokeWidth="3" strokeLinejoin="round" />
      <rect x="24" y="56" width="72" height="122" rx="10" fill="#fff8e7" stroke="#0b0820" strokeWidth="3" />
      <g fill="#e9dcb8">
        <circle cx="36" cy="132" r="2.6" />
        <circle cx="80" cy="150" r="3.2" />
        <circle cx="44" cy="160" r="2" />
        <circle cx="84" cy="122" r="2.2" />
        <circle cx="62" cy="142" r="1.8" />
      </g>
      <circle cx="60" cy="96" r="19" fill="#2e5bff" stroke="#0b0820" strokeWidth="3" />
      <circle cx="60" cy="100" r="10" fill="#8d93a6" />
      <circle cx="56" cy="97" r="2" fill="#0b0820" />
      <path d="M66 99 L72 101 L66 103 Z" fill="#ffe14d" />
      <circle cx="52" cy="88" r="4" fill="#fff8e7" opacity="0.7" />
    </svg>
  );
}
