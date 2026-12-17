// Synthetic teaching clip, not recordings from an actual line. Sample a
// common 60 FPS source at exact integer ticks to avoid rounded-time drift.
export const sourceFps = 60
export const eventWindow = { start: 85, end: 115 }
function frameAt(tick) {
  const ms = tick * 1000 / sourceFps
  const drop = ms >= eventWindow.start && ms < eventWindow.end
  return {
    tick,
    ms,
    waferX: 49 + ms * 0.083,
    drop: drop ? { y: 39 + 19 * (ms - eventWindow.start) / (eventWindow.end - eventWindow.start) } : null,
  }
}

const source = Array.from({ length: sourceFps }, (_, tick) => frameAt(tick))
export const oneSecond = source.filter(frame => frame.tick % 15 === 0)
export const comparisonTicks = source.filter(frame => frame.ms < 200 && frame.tick % 2 === 0)
export const layers = [15, 30].map(fps => ({
  fps, samples: comparisonTicks.map(frame => frame.tick % (sourceFps / fps) === 0 ? frame : null),
}))

// The same drawn crop enters both spatial pipelines. A coarse pixel is the
// average of its 4×4 neighborhood, not a separately drawn or blurred crack.
export const fineCrop = Array.from({ length: 24 }, (_, y) => Array.from({ length: 24 }, (_, x) => {
  const cracked = x >= 3 && x <= 21 && y === 17 - Math.floor(x / 2) + (x > 14 ? 1 : 0)
  return cracked ? 53 : Math.round(163 + x * 1.4 + y * 1.2)
}))
export const coarseCrop = Array.from({ length: 6 }, (_, y) => Array.from({ length: 6 }, (_, x) => {
  const pixels = fineCrop.slice(y * 4, y * 4 + 4).flatMap(row => row.slice(x * 4, x * 4 + 4))
  return pixels.reduce((sum, pixel) => sum + pixel, 0) / pixels.length
}))

// Hold the most recently captured image until the next capture. Presentation
// speed does not change these source timestamps or invent in-between frames.
export const clipDuration = 200
export function heldFrameAt(row, elapsedMs) {
  return row.samples.findLast(frame => frame && frame.ms <= elapsedMs) ?? row.samples[0]
}
