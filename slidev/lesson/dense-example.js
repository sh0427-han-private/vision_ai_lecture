// Classroom arithmetic only: not a measured activation, learned parameter or prediction.
export const features = [2, 1, ...Array(14).fill(0)]
export const rows = [
  { label: '정상', weights: [1, 1, ...Array(14).fill(0)], bias: 0 },
  { label: '불량', weights: [-1, 2, ...Array(14).fill(0)], bias: 1 },
].map(row => ({ ...row, score: features.reduce((sum, x, i) => sum + x * row.weights[i], row.bias) }))
