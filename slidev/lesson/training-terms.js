import { regression, training } from './calculations.js'

// P38's illustrative split. One batch -> one plain optimizer update here,
// with no repeated sampling within an epoch, accumulation, or dropped batch.
const train = 700, validation = 150, test = 150, batchSize = 100, epochs = 3
const batches = train / batchSize
export const trainingCounts = { train, validation, test, batchSize, batches, epochs, updates: batches * epochs }

const weight = training.initialWeight
const gradient = regression(weight).gradient
export const sgdExample = { weight, gradient, choices: [0.05, training.rate].map(rate => ({ rate, end: Number((weight - rate * gradient).toFixed(2)) })) }

// Teaching sketches, not fitted models, measured data, or loss thresholds.
export const epochAxis = [1, 8]
export const lossAxis = [0, 1]
export const lossExamples = [
  { id: 'underfit', title: '과소적합', sub: 'Underfitting', train: [.88,.78,.73,.70,.69,.68,.68,.67], validation: [.92,.83,.79,.77,.76,.75,.75,.74], takeaway: '학습 사진에서도 규칙을 충분히 못 배웠어요.' },
  { id: 'learning', title: '두 손실이 함께 감소', sub: '학습이 진행되는 예', train: [.88,.65,.49,.38,.29,.22,.18,.16], validation: [.92,.72,.57,.46,.38,.31,.27,.25], takeaway: '배운 규칙이 검증 사진에도 도움이 돼요.' },
  { id: 'overfit', title: '과적합', sub: 'Overfitting', train: [.88,.63,.46,.32,.24,.17,.12,.08], validation: [.92,.73,.55,.42,.45,.53,.62,.72], takeaway: '학습 손실은 계속 줄지만 검증 손실은 다시 커져요.' },
]
