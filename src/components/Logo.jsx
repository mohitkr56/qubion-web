export default function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden="true">
      <path className="logo-cup" d="M7 12h17v11a6 6 0 0 1-6 6h-5a6 6 0 0 1-6-6V12Z" />
      <path className="logo-handle" d="M24 15h2.5a4 4 0 0 1 0 8H24" fill="none" strokeWidth="2.5" strokeLinecap="round" />
      <path className="logo-steam" d="M11 8c0-2 2-2 2-4m5 4c0-2 2-2 2-4" fill="none" strokeWidth="2" strokeLinecap="round" />
      <path className="logo-base" d="M5 30h25" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
