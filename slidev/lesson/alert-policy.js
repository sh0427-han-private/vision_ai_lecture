import { evaluate } from './calculations.js'

// One simulated day in the validation set; each positive prediction needs review.
export const dailyCapacity = 25
export const operatingPoints = [0.3, 0.5, 0.7].map(value => {
  const result = evaluate(value)
  return { value, ...result, alerts: result.tp + result.fp }
})

export function selectPoint(capacity = dailyCapacity) {
  return operatingPoints.filter(point => point.alerts <= capacity)
    .sort((a, b) => a.fn - b.fn)[0]
}
