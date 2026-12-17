// Synthetic 8-bit grayscale images. The arrays drive both the drawings and the distances.
export const size = 16
const background = 36
const metal = 156
const edge = y => Math.max(1, 5 - Math.min(y, size - 1 - y))

function ring(x, y) {
  if (x < edge(y) || x >= size - edge(y) || y === 0 || y === size - 1) return background
  if (x >= 6 && x <= 9 && y >= 6 && y <= 9) return background
  return metal
}

function image(at) {
  return Array.from({ length: size * size }, (_, i) => at(i % size, Math.floor(i / size)))
}

const original = image(ring)
// Width of the material removed from the left edge, row by row.
const chipped = [0, 0, 0, 1, 2, 4, 5, 5, 5, 5, 4, 3, 2, 0, 0, 0]

function variation(name, pixels, status) {
  const delta = pixels.map((p, i) => p - original[i])
  const count = delta.filter(Boolean).length
  return {
    name, pixels, status, count,
    changed: delta.map(Boolean),
    magnitude: Math.max(...delta.map(Math.abs)),
    l2: Math.sqrt(delta.reduce((sum, value) => sum + value ** 2, 0)),
  }
}

export const ringExamples = [
  { name: '기준 고리', pixels: original, status: '원본' },
  variation('조명 변화', original.map(p => p + 45), '정상'),
  variation('오른쪽 한 칸 이동', image((x, y) => ring(x - 1, y)), '정상'),
  variation('왼쪽 테두리 파손', image((x, y) => x < edge(y) + chipped[y] ? background : ring(x, y)), '불량'),
]
