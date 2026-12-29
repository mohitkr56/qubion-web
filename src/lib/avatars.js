export const avatarColorPairs = [
  ['var(--brand)', 'var(--color-on-accent)'],
  ['var(--brand-strong)', 'var(--color-on-accent)'],
  ['var(--brand-soft)', 'var(--brand-strong)'],
  ['var(--ink)', 'var(--surface)'],
  ['var(--bg)', 'var(--color-link)'],
  ['var(--brand-soft)', 'var(--color-link)'],
  ['var(--surface)', 'var(--color-primary)'],
  ['var(--brand)', 'var(--color-on-accent)'],
]

export const avatarShapes = ['cube', 'braces', 'angles', 'dots', 'diamond', 'hash']

export const avatars = Array.from({ length: 24 }, (_, index) => ({
  id: `cube-${String(index + 1).padStart(2, '0')}`,
  colors: avatarColorPairs[index % avatarColorPairs.length],
  shape: avatarShapes[Math.floor(index / 4) % avatarShapes.length],
}))