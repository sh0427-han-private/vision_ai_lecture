// Synthetic teaching data, not output from a running tracker or OCR model.
const frames = [
  { note: '두 카트가 양쪽에서 들어옵니다.', carts: [{ letter: 'A', x: 36, y: 63 }, { letter: 'B', x: 167, y: 82 }] },
  { note: '앞쪽 카트 B가 뒤쪽 A를 가립니다.', carts: [{ letter: 'B', x: 102, y: 76 }] },
  { note: '카트 A가 다시 보입니다.', carts: [{ letter: 'B', x: 34, y: 82 }, { letter: 'A', x: 166, y: 63 }] },
]

export function trackingSample(mode) {
  const observed = frames.map((frame, i) => ({
    ...frame,
    carts: frame.carts.map(cart => ({
      ...cart,
      trackId: mode === 'frames' ? null : cart.letter === 'B' ? 2 : i === 2 && mode === 'switch' ? 3 : 1,
    })),
  }))
  const uniqueIds = [...new Set(observed.flatMap(frame => frame.carts.map(cart => cart.trackId)).filter(id => id !== null))]
  return { frames: observed, uniqueIds }
}

export const parcelText = 'A0-17'
const textBox = { x: 96, y: 81, width: 138, height: 50 }

export function parcelOutput(mode) {
  return mode === 'box' ? { box: textBox } : { text: parcelText }
}
