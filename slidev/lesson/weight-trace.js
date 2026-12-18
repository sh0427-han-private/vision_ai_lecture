import { training, regression, nextWeight } from './calculations.js'

// P41–42 use one scalar connection, zero bias, no activation. Do not
// silently turn the regression output into a class score or a deep layer.
export function oneWeightTrace() {
  const { input, target, initialWeight: weight, rate } = training
  const before = { weight, ...regression(weight) }
  const updated = nextWeight(weight)
  const error = before.predicted - target
  return { input, target, before, error, outputGradient: 2*error, weightGradient: before.gradient, rate,
    after: { weight: updated, ...regression(updated) } }
}
