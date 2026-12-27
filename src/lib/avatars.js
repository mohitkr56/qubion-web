export const avatarColorPairs = [
  ['#01172D', '#FFFFFF'],
  ['#E40404', '#FFFFFF'],
  ['#E8F0FF', '#123B67'],
  ['#FCE8E6', '#7B1F25'],
  ['#E3F7F1', '#145D4A'],
  ['#FFF3D6', '#704C00'],
  ['#F1E8FF', '#4B2D7A'],
  ['#E5F4FA', '#13546B'],
]

export const avatarShapes = ['cube', 'braces', 'angles', 'dots', 'diamond', 'hash']

export const avatars = Array.from({ length: 24 }, (_, index) => ({
  id: `cube-${String(index + 1).padStart(2, '0')}`,
  colors: avatarColorPairs[index % avatarColorPairs.length],
  shape: avatarShapes[Math.floor(index / 4) % avatarShapes.length],
}))