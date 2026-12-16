import { training, regression, nextWeight, splitAppleFrames } from './calculations.js'

const rounded = number => Number(number.toFixed(3))
export const lossSnapshots = [training.initialWeight, nextWeight(training.initialWeight)].map(raw => {
  const { predicted, loss } = regression(raw)
  return {
    weight: rounded(raw), prediction: rounded(predicted),
    gap: rounded(Math.abs(training.target - predicted)), loss: rounded(loss),
  }
})

export const studySplit = [
  { name: '학습', role: '가중치 갱신', tiles: 70, columns: 14, tone: 'train' },
  { name: '검증', role: '모델·기준 선택', tiles: 15, columns: 3, tone: 'validation' },
  { name: '테스트', role: '기준을 고정하고 평가', tiles: 15, columns: 3, tone: 'test' },
].map(split => ({ ...split, samples: split.tiles * 10 }))

const { train, validation, test } = splitAppleFrames('apple')
export const heldOutGroups = { train, validation, test }

// A one-dimensional illustration, not scores from the apple model.
export const supervisedBoundary = 8.5
export const featureSamples = [1, 2, 8, 9].map(value => ({
  value, defective: value === 9,
  cluster: Math.abs(value - 1.5) < Math.abs(value - 8.5) ? 'A' : 'B',
}))
