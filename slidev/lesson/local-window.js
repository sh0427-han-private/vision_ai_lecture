// The same fixed-size crop around the marked surface defect in the source photo.
export const localPhotoWindows = [-100, 100].map(shift => ({ shift, x: 533 + shift, y: 168, size: 112 }))

export function pixelInfluence(kernel, [top, left], [row, col], change) {
  const weight = kernel[row - top]?.[col - left] ?? null
  return { weight, delta: weight === null ? 0 : weight * change }
}
