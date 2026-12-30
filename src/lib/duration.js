export function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return ''

  const totalSeconds = Math.floor(seconds)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const remainingSeconds = totalSeconds % 60
  const minuteLabel = remainingSeconds
    ? `${minutes}:${String(remainingSeconds).padStart(2, '0')} min`
    : minutes
      ? `${minutes} min`
      : ''

  return [hours ? `${hours} h` : '', minuteLabel].filter(Boolean).join(' ')
}