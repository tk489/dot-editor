export function floodFill(
  pixels: string[],
  cols: number,
  rows: number,
  startIdx: number,
  fillColor: string,
): string[] {
  const targetColor = pixels[startIdx]
  if (targetColor === fillColor) return pixels

  const next = [...pixels]
  const queue: number[] = [startIdx]
  const visited = new Set<number>()
  visited.add(startIdx)

  while (queue.length > 0) {
    const idx = queue.shift()!
    next[idx] = fillColor

    const col = idx % cols
    const row = Math.floor(idx / cols)

    const neighbors = [
      row > 0 ? idx - cols : -1,
      row < rows - 1 ? idx + cols : -1,
      col > 0 ? idx - 1 : -1,
      col < cols - 1 ? idx + 1 : -1,
    ]

    for (const n of neighbors) {
      if (n >= 0 && !visited.has(n) && next[n] === targetColor) {
        visited.add(n)
        queue.push(n)
      }
    }
  }

  return next
}
