// Only an example RGB range, not a general definition of brown.
export const range = [[60, 120], [35, 90], [10, 55]]
export const inRange = (value, i) => value >= range[i][0] && value <= range[i][1]
export const countChecks = rgb => rgb.filter(inRange).length
export const isBrown = rgb => rgb.every(inRange)
export const dimPixel = rgb => rgb.map(value => Math.round(value * 0.48))

// Synthetic brightness jitter. Use the pixel index so each replay shows the same example.
export function noisyPixel(rgb, index) {
  const wave = Math.sin((index + 1) * 12.9898) * 43758.5453
  const delta = Math.floor((wave - Math.floor(wave)) * 97) - 48
  return rgb.map(v => Math.min(255, Math.max(0, v + delta)))
}
