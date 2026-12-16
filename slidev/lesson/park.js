// Return a contiguous patch of native RGBA pixels. At the frame edge shift
// the patch into the image rather than padding it or moving the selected pixel.
export function patchAt(rgba, width, height, x, y, columns, rows) {
  const left = Math.max(0, Math.min(x - Math.floor(columns / 2), width - columns))
  const top = Math.max(0, Math.min(y - Math.floor(rows / 2), height - rows))
  return Array.from({ length: columns * rows }, (_, i) => {
    const column = left + i % columns
    const row = top + Math.floor(i / columns)
    const offset = (row * width + column) * 4
    return { x: column, y: row, rgb: [rgba[offset], rgba[offset + 1], rgba[offset + 2]] }
  })
}
