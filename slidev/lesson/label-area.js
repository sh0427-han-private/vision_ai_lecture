// Teaching grid only, not a rasterisation of the source photo annotation.
const mask = ['.......','...#...','..###..','.#####.','..###..','...#...','.......']
export const areaPatch = Array.from({length:49}, (_, i) => {
  const x = i % 7, y = Math.floor(i/7)
  return {x, y, box:x>=1 && x<=5 && y>=1 && y<=5, defect:mask[y][x]==='#'}
})
