// One fixed camera, sampled every 250 ms. These are illustration coordinates, not measurements.
const positions = ['왼쪽', '왼쪽 가운데', '오른쪽 가운데', '오른쪽']
export const ballFrames = positions.map((position, index) => ({
  number: index + 1,
  ms: index * 250,
  x: 33 + index * 42,
  rotation: index * 52,
  position,
}))

export const frameTime = frame => (frame.ms / 1000).toFixed(2) + '초'
