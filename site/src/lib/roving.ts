// Arrow, Home and End keys for a roving-tabindex group (tabs, radios).
// Returns the next index, or null when the key is not a navigation key.
export function rovingIndex(key: string, i: number, n: number): number | null {
  if (key === 'ArrowRight' || key === 'ArrowDown') return (i + 1) % n
  if (key === 'ArrowLeft' || key === 'ArrowUp') return (i - 1 + n) % n
  if (key === 'Home') return 0
  if (key === 'End') return n - 1
  return null
}
