// Only an example RGB range, not a general definition of brown.
export const range = [[60, 120], [35, 90], [10, 55]]
export const inRange = (value, i) => value >= range[i][0] && value <= range[i][1]
export const countChecks = rgb => rgb.filter(inRange).length
export const isBrown = rgb => rgb.every(inRange)
export const dimPixel = rgb => rgb.map(value => Math.round(value * 0.48))
