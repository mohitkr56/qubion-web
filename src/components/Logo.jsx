export default function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden="true">
      <path d="M7 12h17v11a6 6 0 0 1-6 6h-5a6 6 0 0 1-6-6V12Z" fill="#ffae57" />
      <path d="M24 15h2.5a4 4 0 0 1 0 8H24" fill="none" stroke="#7fbdff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M11 8c0-2 2-2 2-4m5 4c0-2 2-2 2-4" fill="none" stroke="#c4a0ff" strokeWidth="2" strokeLinecap="round" />
      <path d="M5 30h25" stroke="#e6edf7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
