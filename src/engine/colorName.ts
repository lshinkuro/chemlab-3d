// Nearest Indonesian colour name, so colour changes are never communicated by colour alone (WCAG 1.4.1).
const NAMES: [string, string][] = [
  ['bening/biru sangat muda', '#d6ecff'], ['putih', '#f4f4f4'], ['hitam', '#1b1b1b'], ['abu-abu', '#868e96'],
  ['merah', '#e03131'], ['merah tua', '#8b0a1a'], ['merah muda', '#ff4fa3'], ['jingga', '#ff6b00'],
  ['kuning', '#fcc419'], ['kuning keemasan', '#f5c518'], ['hijau', '#2f9e44'], ['hijau muda', '#94d82d'],
  ['hijau pucat', '#c5e8b7'], ['biru', '#1c7ed6'], ['biru muda', '#4aa8e8'], ['biru tua', '#1b1464'],
  ['ungu', '#7048e8'], ['ungu kemerahan', '#ae3ec9'], ['cokelat', '#a0522d'], ['cokelat kekuningan', '#e8a838'],
]

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

export function colorName(hex: string): string {
  const [r, g, b] = rgb(hex)
  let best = NAMES[0]
  let bestD = Infinity
  for (const entry of NAMES) {
    const [r2, g2, b2] = rgb(entry[1])
    // "redmean" weighting: cheap and close enough to perceived difference
    const rm = (r + r2) / 2
    const d = (2 + rm / 256) * (r - r2) ** 2 + 4 * (g - g2) ** 2 + (2 + (255 - rm) / 256) * (b - b2) ** 2
    if (d < bestD) [best, bestD] = [entry, d]
  }
  return best[0]
}
