// Original educational dashcam raster. No images, coordinates or confidence
// scores from any manufacturer's vehicle. Coordinates below only draw the input.
export const width = 320
export const height = 180
export const frameSpecs = [
  { ms: 0, cx: 170, bottom: 96, scale: 18 },
  { ms: 250, cx: 178, bottom: 109, scale: 23 },
  { ms: 500, cx: 190, bottom: 126, scale: 32 },
]

const clamp = value => Math.max(0, Math.min(1, value))
const mix = (from, to, t) => from.map((value, i) => Math.round(value + (to[i] - value) * t))
const grain = (x, y) => ((x * 23 ^ y * 57 ^ x * y * 19) & 7) - 3

export function renderFrame({ cx, bottom, scale }, glare = false) {
  const pixels = new Uint8ClampedArray(width * height * 4)
  const horizon = 72
  const top = bottom - scale * 0.74
  const left = y => 145 - (y - horizon) * 1.4
  const right = y => 165 + (y - horizon) * 1.33
  const roadCenter = y => 156 + (y - horizon) * 0.16
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4
      const f = (y - horizon) / (height - horizon)
      const n = grain(x, y)
      const skyline = horizon - 10 - Math.sin(x * 0.030) * 10 - Math.sin(x * 0.079) * 3
      const trees = horizon - 3 - Math.abs(Math.sin(x * 0.062 + 0.4) * 17) - (x % 9 === 3 ? 3 : 0)
      const daylight = Math.max(0, 1 - Math.hypot((x - 139) / 111, (y - 22) / 58))
      let color = mix([118, 169, 196], [231, 217, 185], clamp(y / horizon))
      if (y < horizon && daylight > 0) color = mix(color, [247, 237, 211], daylight * 0.39)
      if (y >= skyline) color = [100, 125, 119]
      if (y >= trees) color = [61 + n, 90 + n, 75 + n]
      if (y >= horizon) {
        if (x >= left(y) && x <= right(y)) {
          color = mix([109, 111, 110], [56, 62, 65], clamp(f)).map(value => value + n)
          const line = 0.7 + 2.0 * f
          if (Math.abs(x - left(y) - 1) < line || Math.abs(x - right(y) + 1) < line) color = [232, 233, 224]
          const dash = (y - horizon) - Math.floor((y - horizon) * 0.071) / 0.071
          if (dash < 5 && Math.abs(x - roadCenter(y)) < line * 0.83) color = [227, 228, 218]
        } else {
          const edge = Math.min(Math.abs(x - left(y)), Math.abs(x - right(y)))
          color = edge < 4 + 5 * f ? [123 + n, 121 + n, 105 + n] : [83 + n, 111 + n, 76 + n]
          if (edge > 11 && y < 116 && y % 8 === 0) color = [104 + n, 126 + n, 88 + n]
        }
      }
      // Original hatchback, drawn into the same RGB input as the lane.
      const u = (x - cx) / (scale / 2)
      const v = (y - top) / (bottom - top)
      const a = Math.abs(u)
      if (v >= 0 && v <= 1.08 && a <= 1.18) {
        if (v >= 0.95) color = mix(color, [34, 38, 40], 0.55)
        if (v >= 0.68 && v <= 1 && a >= 0.66 && a <= 0.97) color = [24, 29, 35]
        const body = a < Math.min(1 - 0.07 * v, 0.56 + v * 1.13)
        if (body && v < 0.93) color = mix([193, 211, 217], [102, 126, 142], clamp(v))
        if (a < 0.53 + 0.28 * v && v > 0.12 && v < 0.49) color = mix([65, 89, 105], [42, 58, 70], clamp(v))
        if (v >= 0.59 && v < 0.74 && a >= 0.54 && a <= 0.92) color = [233, 51, 54]
        if (v >= 0.64 && v < 0.72 && a < 0.32) color = [178, 186, 183]
        if (v > 0.83 && v < 0.93 && a < 0.90) color = [69, 82, 91]
      }
      if (y > height - 9 + (x - 160) ** 2 / 2600) color = [25 + n, 40 + n, 51 + n]
      if (glare) {
        // Broad washout from a light near the horizon, with uneven edges.
        const glintX = cx + (y - horizon) * 0.09
        const radius = Math.hypot((x - glintX) / 93, (y - horizon - 14) / 114)
        const streak = 0.10 * Math.max(0, Math.cos((y - 92) * 0.17)) * Math.max(0, 1 - Math.abs(glintX - x) / 130)
        const t = clamp(1.13 - radius + streak + n / 100)
        color = mix(color, [255, 247, 226], t * 0.985)
      }
      pixels.set([...color, 255], i)
    }
  }
  return pixels
}

// Tiny, intentionally brittle image processing exercise. Only RGB input is
// inspected here. It does not use the scene generator's vehicle coordinates.
export function analyzeFrame(pixels) {
  const lane = new Uint8Array(width * height)
  let laneCount = 0
  let left = width, right = -1, top = height, bottom = -1
  let red = 0
  for (let y = 79; y < height - 10; y++) {
    for (let x = 4; x < width - 4; x++) {
      const pixel = y * width + x
      const i = pixel * 4
      const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2]
      if (Math.min(r, g, b) >= 210 && Math.max(r, g, b) - Math.min(r, g, b) <= 35) {
        lane[pixel] = 1
        laneCount++
      }
      if (r >= 170 && r - g >= 75 && r - b >= 75) {
        left = Math.min(left, x)
        right = Math.max(right, x)
        top = Math.min(top, y)
        bottom = Math.max(bottom, y)
        red++
      }
    }
  }
  return {
    lane, laneCount,
    lamps: red < 4 ? null : { x: left, y: top, width: right - left + 1, height: bottom - top + 1 },
  }
}
