// Nearest Indonesian colour name, so colour changes are never communicated by colour alone (WCAG 1.4.1).
const NAMES: [string, string, string][] = [
  ['bening/biru sangat muda', 'clear/very pale blue', '#d6ecff'], ['putih', 'white', '#f4f4f4'], ['hitam', 'black', '#1b1b1b'], ['abu-abu', 'grey', '#868e96'],
  ['merah', 'red', '#e03131'], ['merah tua', 'dark red', '#8b0a1a'], ['merah muda', 'pink', '#ff4fa3'], ['jingga', 'orange', '#ff6b00'],
  ['kuning', 'yellow', '#fcc419'], ['kuning keemasan', 'golden yellow', '#f5c518'], ['hijau', 'green', '#2f9e44'], ['hijau muda', 'light green', '#94d82d'],
  ['hijau pucat', 'pale green', '#c5e8b7'], ['biru', 'blue', '#1c7ed6'], ['biru muda', 'light blue', '#4aa8e8'], ['biru tua', 'dark blue', '#1b1464'],
  ['ungu', 'purple', '#7048e8'], ['ungu kemerahan', 'magenta', '#ae3ec9'], ['cokelat', 'brown', '#a0522d'], ['cokelat kekuningan', 'tan', '#e8a838'],
]

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

export function colorName(hex: string, lang: 'id' | 'en' = 'id'): string {
  const [r, g, b] = rgb(hex)
  let best = NAMES[0]
  let bestD = Infinity
  for (const entry of NAMES) {
    const [r2, g2, b2] = rgb(entry[2])
    // "redmean" weighting: cheap and close enough to perceived difference
    const rm = (r + r2) / 2
    const d = (2 + rm / 256) * (r - r2) ** 2 + 4 * (g - g2) ** 2 + (2 + (255 - rm) / 256) * (b - b2) ** 2
    if (d < bestD) [best, bestD] = [entry, d]
  }
  return lang === 'en' ? best[1] : best[0]
}
