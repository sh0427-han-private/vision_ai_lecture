// An illustrative crossed design: dark examples are display transforms of the same source.
export const captureExamples = [['normal', '정상'], ['defective', '불량']].map(([apple, label]) => ({
  apple, label,
  samples: [
    { label, condition: '기준 밝기', effect: null },
    { label, condition: '어두운 예', effect: 'brightness(.48)' },
  ],
}))
