import assert from 'node:assert/strict'
import test from 'node:test'
import * as lesson from '../lesson/calculations.js'

test('AND explores separate input weights: w₁ rotates the line, b moves both intercepts', () => {
  const initial = lesson.gateExercise('and')
  assert.deepEqual(initial.rows.map(row => [row.x, row.y, row.target, row.prediction]), [
    [0, 0, 0, 0], [0, 1, 0, 0], [1, 0, 0, 0], [1, 1, 1, 1],
  ])
  const rotated = lesson.gateExercise('and', { weight: 1.2 })
  assert.deepEqual(rotated.rows.map(row => row.prediction), [0, 0, 1, 1])
  const moved = lesson.gateExercise('and', { bias: -1 })
  assert.deepEqual(moved.rows.map(row => row.prediction), [0, 1, 1, 1])
})

test('XOR keeps four apples and the zero cutoff fixed; the bend corrects only the red-red box', () => {
  for (const nonlinear of [false, true]) {
    const { rows } = lesson.gateExercise('xor', { nonlinear })
    assert.deepEqual(rows.map(row => [row.x, row.y, row.target]), [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]])
    assert.deepEqual(rows.map(row => Number(row.score.toFixed(1))), nonlinear ? [-0.5, 0.5, 2.5, -0.5] : [3.5, 0.5, 2.5, -0.5])
    assert.deepEqual(rows.map(row => row.prediction), nonlinear ? [0, 1, 1, 0] : [1, 1, 1, 0])
    assert.equal(rows.filter(row => row.prediction === row.target).length, nonlinear ? 4 : 3)
  }
})

test('XOR draws one continuous boundary with a single bend on the zero contour', () => {
  const linear = lesson.xorPlot(false, -0.42, 1.42)
  const bent = lesson.xorPlot(true, -0.42, 1.42)
  assert.equal(linear.boundary.length, 2)
  assert.equal(bent.boundary.length, 3)
  const snap = point => point.map(v => Number(v.toFixed(6)))
  assert.deepEqual(snap(bent.boundary[1]), [-0.25, 1.25])
  assert.deepEqual(bent.boundary.map(snap), [[0.306667, -0.42], [-0.25, 1.25], [1.42, 0.693333]])
  assert.deepEqual(snap(bent.boundary.at(-1)), snap(linear.boundary.at(-1)))
  for (const [nonlinear, plot] of [[false, linear], [true, bent]]) {
    for (const [i, endpoint] of plot.boundary.entries()) {
      assert.ok(Math.abs(lesson.xorScore(...endpoint, nonlinear)) < 1e-9)
      if (i === 0) continue
      const midpoint = endpoint.map((v, j) => (v + plot.boundary[i - 1][j]) / 2)
      assert.ok(Math.abs(lesson.xorScore(...midpoint, nonlinear)) < 1e-9)
    }
  }
})
