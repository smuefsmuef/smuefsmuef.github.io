/** "2024-10" → "Oct 2024" */
export function formatMonth(value: string) {
  const [year, month] = value.split('-').map(Number)
  return new Date(year, (month || 1) - 1).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
}

/** Rounded length of a role: "6 mos", "1 yr", "10 yrs". `end` missing = until now. */
export function formatDuration(start: string, end?: string) {
  const [y1, m1] = start.split('-').map(Number)
  const now = new Date()
  const [y2, m2] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]
  const months = Math.max(1, (y2 - y1) * 12 + (m2 - m1))
  if (months < 12) return `${months} mo${months === 1 ? '' : 's'}`
  const years = Math.round(months / 12)
  return `${years} yr${years === 1 ? '' : 's'}`
}
