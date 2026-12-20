import { correlate } from './calculations.js'

// Tiny synthetic RGB image, with one intensity change along each axis.
export const inputs = [0, 1, 2].map(c =>
  Array.from({length:5}, (_,y) => Array.from({length:5}, (_,x) => {
    const level = 16 + (x >= 2 ? 65 : 0) + (y >= 3 ? 51 : 0)
    return [level + 36, Math.round(level * .84) + 20, Math.round(level * .62) + 4][c]
  })))
const vertical = [[-1,0,1],[-1,0,1],[-1,0,1]]
const horizontal = [[-1,-1,-1],[0,0,0],[1,1,1]]
export const kernels = [vertical, horizontal]
const byChannel = kernels.map(kernel => inputs.map(image => correlate(image, kernel)))
export const centerResponses = byChannel.map(maps => maps.map(map => map[1][1]))
export const outputs = byChannel.map(single => {
  return single[0].map((row,y) => row.map((_,x) => single.reduce((sum,map) => sum + map[y][x], 0)))
})
