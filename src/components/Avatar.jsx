import { Check } from 'lucide-react'
import { avatars } from '../lib/avatars.js'

function Shape({ shape, color }) {
  if (shape === 'cube') {
    return <path d="M32 13 48 22v20L32 51 16 42V22L32 13Zm0 0v19m16-10L32 32 16 22m16 10v19" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
  }

  if (shape === 'braces') {
    return <path d="M28 15c-6 0-6 6-6 12 0 4-2 5-6 5 4 0 6 1 6 5 0 6 0 12 6 12m8-34c6 0 6 6 6 12 0 4 2 5 6 5-4 0-6 1-6 5 0 6 0 12-6 12" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
  }

  if (shape === 'angles') {
    return <path d="m25 18-14 14 14 14m14-28 14 14-14 14" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
  }

  if (shape === 'dots') {
    return <g fill={color}>{[0, 1, 2].flatMap((row) => [0, 1, 2].map((column) => <circle key={`${row}-${column}`} cx={20 + column * 12} cy={20 + row * 12} r="3" />))}</g>
  }

  if (shape === 'diamond') {
    return <path d="M32 12 51 32 32 52 13 32 32 12Zm0 0v40m19-20H13" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
  }

  return <path d="M24 13 20 51m17-38-4 38M13 25h38M11 39h38" fill="none" stroke={color} strokeLinecap="round" strokeWidth="4" />
}

export default function Avatar({ id, name = 'User', size = 40 }) {
  const preset = avatars.find((item) => item.id === id)
  const displayName = String(name || 'User')
  const initials = displayName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || '?'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={`Avatar of ${displayName}`}
      className="profile-avatar"
      style={{ flex: '0 0 auto' }}
    >
      {preset ? (
        <>
          <rect x="1" y="1" width="62" height="62" rx="20" fill={preset.colors[0]} />
          <Shape shape={preset.shape} color={preset.colors[1]} />
        </>
      ) : (
        <>
          <circle cx="32" cy="32" r="31" fill="var(--ink)" />
          <text x="32" y="38" fill="var(--surface)" fontFamily="system-ui, sans-serif" fontSize="18" fontWeight="700" textAnchor="middle">{initials}</text>
        </>
      )}
    </svg>
  )
}

export function AvatarPicker({ value, onChange, error }) {
  const buttonRefs = []

  const choose = (index) => {
    const next = (index + avatars.length) % avatars.length
    onChange(avatars[next].id)
    buttonRefs[next]?.focus()
  }

  const handleKeyDown = (event, index) => {
    const directions = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    if (directions[event.key] === undefined) return
    event.preventDefault()
    choose(index + directions[event.key])
  }

  return (
    <div className="avatar-picker-field">
      <div className="avatar-picker" role="radiogroup" aria-label="Choose an avatar" aria-required="true" aria-describedby={error ? 'profile-avatar-error' : undefined}>
        {avatars.map((avatar, index) => {
          const selected = avatar.id === value
          return (
            <button
              ref={(element) => { buttonRefs[index] = element }}
              key={avatar.id}
              className={`avatar-option${selected ? ' is-selected' : ''}`}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`Avatar ${index + 1}`}
              tabIndex={selected || (!value && index === 0) ? 0 : -1}
              onClick={() => onChange(avatar.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <Avatar id={avatar.id} name={`preset ${index + 1}`} size={48} />
              {selected && <span className="avatar-option-check"><Check aria-hidden="true" /></span>}
            </button>
          )
        })}
      </div>
      {error && <p id="profile-avatar-error" className="profile-field-error" aria-live="polite">{error}</p>}
    </div>
  )
}