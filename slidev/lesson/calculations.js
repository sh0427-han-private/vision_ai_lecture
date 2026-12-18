// Teaching fixtures from the approved HTML deck at 77d04e1074f1d7c1b20e7f458a137456f1fba02b.
export const convolutionInput = [[1, 2, 3, 0, 1], [4, 5, 6, 1, 0], [7, 8, 9, 2, 1], [0, 1, 2, 3, 1], [1, 0, 1, 2, 3]]
export const edgeKernel = [[1, 0, -1], [1, 0, -1], [1, 0, -1]]
export const paddingInput = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
export const sumKernel = [[1, 1, 1], [1, 1, 1], [1, 1, 1]]
export const poolInput = [[1, 3, 2, 4], [5, 6, 1, 2], [4, 2, 9, 3], [0, 7, 8, 1]]

export function crop(input, row, col, height, width = height) {
  return input.slice(row, row + height).map(line => line.slice(col, col + width))
}

export function addPadding(input, pad) {
  return Array.from({ length: input.length + pad * 2 }, (_, row) =>
    Array.from({ length: input[0].length + pad * 2 }, (_, col) => input[row - pad]?.[col - pad] ?? 0))
}

function scanWindows(input, height, width, stride, reduce) {
  const rows = Math.floor((input.length - height) / stride) + 1
  const columns = Math.floor((input[0].length - width) / stride) + 1
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: columns }, (_, col) => reduce(crop(input, row * stride, col * stride, height, width))))
}

export function correlate(input, weights, stride = 1) {
  return scanWindows(input, weights.length, weights[0].length, stride, window =>
    window.reduce((sum, line, row) => sum + line.reduce((total, value, col) => total + value * weights[row][col], 0), 0))
}

export function correlationBreakdown(window, weights) {
  const products = window.map((line, row) => line.map((value, col) => value * weights[row][col]))
  const rowSums = products.map(line => line.reduce((sum, value) => sum + value, 0))
  return { products, rowSums, value: rowSums.reduce((sum, value) => sum + value, 0) }
}

export function maxPool(input) {
  return scanWindows(input, 2, 2, 2, window => Math.max(...window.flat()))
}

export function splitAppleFrames(mode) {
  const [train, validation, test] = mode === 'apple'
    ? [['A1', 'A2', 'B1', 'B2'], ['C1', 'C2'], ['D1', 'D2']]
    : [['A1', 'B1', 'C1', 'D1'], ['A2', 'B2'], ['C2', 'D2']]
  const groupsBySplit = [train, validation, test].map(frames => new Set(frames.map(frame => frame[0])))
  const shared = ['A', 'B', 'C', 'D'].filter(group => groupsBySplit.filter(groups => groups.has(group)).length > 1)
  return { train, validation, test, shared }
}

export const training = { input: 2, target: 4, initialWeight: 0.5, rate: 0.1 }

export function regression(weight) {
  const predicted = weight * training.input
  const error = predicted - training.target
  return { predicted, loss: error ** 2, gradient: 2 * error * training.input }
}

export function nextWeight(weight) {
  return weight - training.rate * regression(weight).gradient
}

const scoreHistogram = [[0.2, 0, 50], [0.4, 2, 26], [0.6, 7, 2], [0.8, 11, 2]]
export const scoreBins = scoreHistogram.map(([score, defective, normal]) => ({ score, defective, normal }))

export function evaluate(threshold) {
  const counts = { tp: 0, fn: 0, fp: 0, tn: 0 }
  for (const { score, defective, normal } of scoreBins) {
    const positive = score >= threshold
    counts[positive ? 'tp' : 'fn'] += defective
    counts[positive ? 'fp' : 'tn'] += normal
  }
  const { tp, fn, fp, tn } = counts
  return {
    ...counts,
    precision: tp + fp ? tp / (tp + fp) : null,
    recall: tp / (tp + fn),
    accuracy: (tp + tn) / (tp + fn + fp + tn),
  }
}

export const appleBoxes = {
  target: { x: 565, y: 197, width: 60, height: 60 },
  prediction: { x: 580, y: 205, width: 62, height: 65 },
}

export function overlap(first, second) {
  const x = Math.max(first.x, second.x)
  const y = Math.max(first.y, second.y)
  const width = Math.max(0, Math.min(first.x + first.width, second.x + second.width) - x)
  const height = Math.max(0, Math.min(first.y + first.height, second.y + second.height) - y)
  const intersection = width * height
  const union = first.width * first.height + second.width * second.height - intersection
  return { x, y, width, height, intersection, union, iou: union ? intersection / union : 0 }
}

export function luma(red, green, blue) {
  return Math.round(0.299 * red + 0.587 * green + 0.114 * blue)
}

// Choose the higher contrast on an unchanged neutral sRGB cell.
export function grayCellInk(gray) {
  const channel = gray / 255
  const luminance = channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4
  return (luminance + .05) / .05 >= 1.05 / (luminance + .05) ? '#000' : '#fff'
}

export function adjustBrightness(value, multiplier) {
  return Math.min(255, Math.round(value * multiplier))
}

const gateScore = (x, y, weight, bias) => weight * x + y + bias // w₂ = 1
const relu = t => Math.max(0, t)
const xorOffset = 1.5
const xorGain = 2

// P26 exposes only the same-colour cue in P27, not its final packing score.
export function sameColorCue(left, right) {
  const hidden = [[1, 1, -1], [-1, -1, 1]].map(([w1, w2, bias]) => {
    const weighted = 0 + left * w1 + right * w2 // Keep both zero-valued contributions as +0.
    const pre = weighted + bias
    return { weights: [w1, w2], weighted, bias, pre, value: relu(pre) }
  })
  return { hidden, cue: hidden[0].value + hidden[1].value }
}

export function xorScore(x, y, nonlinear) {
  const s = x + y - 1
  const d = x - y
  return d + xorOffset - xorGain * (nonlinear ? sameColorCue(x, y).cue : s)
}

function clipToPositive(polygon, score) {
  return polygon.flatMap((point, i) => {
    const next = polygon[(i+1) % polygon.length]
    const now = score(...point)
    const then = score(...next)
    const output = now >= 0 ? [point] : []
    if (now * then < 0) {
      const t = now / (now - then)
      output.push(point.map((v, j) => v + t * (next[j] - v)))
    }
    return output
  })
}

export function xorPlot(nonlinear, min, max) {
  // Both conditions g ≥ 0 and h ≥ 0 imply min(g, h) ≥ 0, the folded score.
  const visible = [[min, min], [max, min], [max, max], [min, max]]
  const straight = clipToPositive(visible, (x, y) => xorScore(x, y, false))
  const region = nonlinear
    ? clipToPositive(straight, (x, y) => x - y + xorOffset + xorGain * (x + y - 1))
    : straight
  // The actual decision boundary is the contiguous score-zero part of the polygon,
  // excluding segments that only belong to the chart frame.
  const onBoundary = region.map(point => Math.abs(xorScore(...point, nonlinear)) < 1e-9)
  const start = onBoundary.findIndex((on, i) => on && !onBoundary[(i + region.length - 1) % region.length])
  const boundary = []
  for (let i = start; i >= 0 && onBoundary[i] && boundary.length < region.length; i = (i + 1) % region.length) boundary.unshift(region[i])
  return { boundary, region }
}

export function logic(kind, x, y, weight, bias, nonlinear) {
  return Number((kind === 'xor' ? xorScore(x, y, nonlinear) : gateScore(x, y, weight, bias)) >= 0)
}

export function gateExercise(kind, options = {}) {
  const xor = kind === 'xor'
  // Only AND explores the parameters. XOR clamps its coefficients and changes only the fold.
  const weight = options.weight ?? 1
  const bias = options.bias ?? -1.2
  const nonlinear = xor && options.nonlinear
  const rows = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([x, y]) => {
    const score = xor ? xorScore(x, y, nonlinear) : gateScore(x, y, weight, bias)
    return { x, y, target: Number(xor ? x !== y : x === 1 && y === 1), score, prediction: Number(score >= 0) }
  })
  return { weight, bias, rows }
}
