import assert from 'node:assert/strict'
import test from 'node:test'
import { grayCellInk } from '../lesson/calculations.js'

test('every 8-bit gray can show a small readable digit without changing the shade', () => {
  for (let gray = 0; gray <= 255; gray++) {
    const channel = gray / 255
    const y = channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4
    const ink = grayCellInk(gray)
    const contrast = ink === '#000' ? (y + .05) / .05 : 1.05 / (y + .05)
    assert.ok(contrast >= 4.5, `Gray ${gray}, digit ${ink}, contrast ${contrast}`)
    assert.equal(ink, (y + .05) / .05 >= 1.05 / (y + .05) ? '#000' : '#fff')
  }
})
