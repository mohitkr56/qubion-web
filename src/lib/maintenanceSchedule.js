const IST_OFFSET_MS = 330 * 60 * 1000
const MAINTENANCE_START_MINUTE = 22 * 60 + 10

export function getMaintenanceSchedule(now = Date.now()) {
  const istNow = new Date(now + IST_OFFSET_MS)
  const minutesSinceMidnight = istNow.getUTCHours() * 60 + istNow.getUTCMinutes()
  const isActive = minutesSinceMidnight >= MAINTENANCE_START_MINUTE
  const istBoundary = isActive
    ? Date.UTC(istNow.getUTCFullYear(), istNow.getUTCMonth(), istNow.getUTCDate() + 1)
    : Date.UTC(istNow.getUTCFullYear(), istNow.getUTCMonth(), istNow.getUTCDate(), 22, 10)

  return {
    isActive,
    windowKey: istNow.toISOString().slice(0, 10),
    msUntilNextBoundary: Math.max(1, istBoundary - IST_OFFSET_MS - now),
  }
}