export const coreCourseUnits = [
  { first: 1, last: 13, minutes: 15, name: '카메라가 기록하는 것' },
  { first: 14, last: 18, minutes: 16, name: '검사 질문과 정답' },
  { first: 19, last: 27, minutes: 16, name: '특징에서 예측으로' },
  { first: 28, last: 36, minutes: 25, name: '합성곱과 특징 맵' },
  { first: 37, last: 47, minutes: 20, name: '데이터 분할과 학습' },
  { first: 48, last: 52, minutes: 19, name: '처음 보는 사진에서의 평가' },
  { first: 53, last: 55, minutes: 9, name: '실패한 검사 다시 설계하기' },
]

export const supplementUnit = { first: 56, last: 59, minutes: 18, name: '보충 · 특징으로 검색하고 학습하기' }
export const coreMinutes = coreCourseUnits.reduce((sum,unit) => sum+unit.minutes,0)
export const supplementMinutes = supplementUnit.minutes
export const totalMinutes = coreMinutes + supplementMinutes
export const courseUnits = [...coreCourseUnits, supplementUnit]
