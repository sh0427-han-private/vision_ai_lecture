// Synthetic 8-bit gray measurements of a fixed location. No trained model is run.
export const normalReference = 120
export const defaultAnomalyCutoff = 30
export const anomalyCutoffs = [defaultAnomalyCutoff, 53, 55]

const examples = [
  { id: 'normal', name: '정상 부품', gray: 124, defective: false },
  { id: 'dent', name: '찍힌 부품', gray: 68, defective: true },
  { id: 'reflection', name: '빛이 반사된 부품', gray: 174, defective: false },
]

export const pixelGray = value => `rgb(${value}, ${value}, ${value})`

export function anomalyResults(cutoff) {
  return examples.map(sample => {
    const difference = Math.abs(sample.gray - normalReference)
    return { ...sample, difference, candidate: difference >= cutoff }
  })
}
