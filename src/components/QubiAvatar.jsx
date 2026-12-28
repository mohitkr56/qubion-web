export default function QubiAvatar({ mouthLevel = 0, speaking = false }) {
  const level = Math.min(1, Math.max(0, mouthLevel))

  return (
    <svg
      className={`qubi-avatar${speaking ? ' is-speaking' : ''}`}
      viewBox="0 0 160 160"
      role="img"
      aria-label="Qubi, a friendly robot guide"
      data-speaking={speaking}
      style={{
        '--mouth-scale': 1 + level * 3.2,
        '--led-scale': 1 + level * 0.22,
      }}
    >
      <circle cx="80" cy="80" r="78" fill="var(--bg-neutral)" />
      <rect className="qubi-body" x="49" y="108" width="62" height="43" rx="21" fill="#0C447C" />
      <polygon points="80,121 88,126 88,135 80,140 72,135 72,126" fill="none" stroke="#85B7EB" strokeWidth="2.5" />
      <line x1="80" y1="20" x2="80" y2="39" stroke="#85B7EB" strokeWidth="3" strokeLinecap="round" />
      <circle className="qubi-led" cx="80" cy="17" r="5" fill="#E40404" />
      <rect x="23" y="61" width="15" height="30" rx="6" fill="#E40404" />
      <rect x="122" y="61" width="15" height="30" rx="6" fill="#E40404" />
      <rect x="34" y="37" width="92" height="79" rx="20" fill="#01172D" stroke="#85B7EB" strokeWidth="3" />
      <rect x="47" y="53" width="66" height="47" rx="12" fill="#E6F1FB" />
      <ellipse className="qubi-avatar-eye" cx="64" cy="72" rx="4.5" ry="7" fill="#01172D" />
      <ellipse className="qubi-avatar-eye" cx="96" cy="72" rx="4.5" ry="7" fill="#01172D" />
      <rect
        className="qubi-avatar-mouth"
        x="72"
        y="87"
        width="16"
        height="4"
        rx="2"
        fill="#E40404"
      />
    </svg>
  )
}