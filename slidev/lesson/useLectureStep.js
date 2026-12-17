import { computed, ref, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

// One source of truth for forward, back, links with ?clicks= and static export.
export function useLectureStep(last) {
  const { $clicks } = useSlideContext()
  const { isPrintMode, isPrintWithClicks } = useNav()
  return computed(() => isPrintMode.value && !isPrintWithClicks.value
    ? last
    : Math.max(0, Math.min(last, Math.trunc($clicks.value) || 0)))
}

// A comparison button can jump directly to the matching beat. A custom value
// (e.g. an intermediate resolution) stays local until the next guided step.
export function useLectureChoice(values, start = 0) {
  const step = useLectureStep(start + values.length - 1)
  const { currentSlideNo, go } = useNav()
  const custom = ref()
  watch(step, () => { custom.value = undefined })
  return computed({
    get: () => custom.value ?? values[Math.max(0, step.value - start)],
    set(value) {
      const index = values.indexOf(value)
      custom.value = index < 0 ? value : undefined
      if (index >= 0 && step.value !== index + start) go(currentSlideNo.value, index + start)
    },
  })
}
