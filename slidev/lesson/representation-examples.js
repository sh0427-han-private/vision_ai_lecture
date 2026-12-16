// Hand-authored two-dimensional feature examples; no network or training produced these values.
export const shoeExamples = [
  { id: 'A', name: '파란 운동화', category: '운동화', silhouette: 'sneaker', fill: '#4276b3', trim: '#bdd9ed', shape: [2, 2], color: [1, 7] },
  { id: 'B', name: '빨간 운동화', category: '운동화', silhouette: 'sneaker', fill: '#bd594d', trim: '#ecc1a8', shape: [3, 2], color: [8, 8] },
  { id: 'C', name: '파란 부츠', category: '부츠', silhouette: 'boot', fill: '#315e91', trim: '#95b9d8', shape: [8, 7], color: [2, 7] },
  { id: 'D', name: '갈색 로퍼', category: '로퍼', silhouette: 'loafer', fill: '#9e7449', trim: '#dcc097', shape: [1, 0], color: [8, 2] },
]

export const featureExamples = {
  shape: { name: '모양', horizontal: '발목 높이', vertical: '밑창 두께' },
  color: { name: '색', horizontal: '따뜻한 색 성분', vertical: '채도' },
}

export function rankNeighbors(queryId, feature) {
  const query = shoeExamples.find(shoe => shoe.id === queryId)[feature]
  return shoeExamples.filter(shoe => shoe.id !== queryId).map(shoe => {
    const [dx, dy] = shoe[feature].map((value, axis) => value - query[axis])
    return { ...shoe, dx, dy, distance: Math.sqrt(dx ** 2 + dy ** 2) }
  }).sort((a, b) => a.distance - b.distance || a.id.localeCompare(b.id))
}

export const maskedShoe = 'A'
export const shoePatch = { x: 66, y: 48, width: 34, height: 28 }

// Same region in both pictures. The proposal uses deliberately different shoelaces.
export const shoePatchLaces = {
  original: 'M64 51l15 6m-21-1 14 6m2-15 13 5',
  proposal: 'M66 51l20 2m-22 6 18 2',
}
