<script setup>
import { computed } from 'vue'
import { featureExamples, rankNeighbors, shoeExamples } from '../lesson/representation-examples.js'

const props = defineProps({ query: { type: String, required: true }, feature: { type: String, required: true } })
const axes = computed(() => featureExamples[props.feature])
const selected = computed(() => shoeExamples.find(shoe => shoe.id === props.query))
const neighbor = computed(() => rankNeighbors(props.query, props.feature)[0])
const unit = 16.5 // Equal scales make geometric length match Euclidean distance.
const x = value => 55 + value * unit
const y = value => 156 - value * unit
const where = shoe => [x(shoe[props.feature][0]), y(shoe[props.feature][1])]
const name = computed(() =>
  axes.value.name + ' 특징 좌표. 기준 ' + selected.value.id + '에서 ' + neighbor.value.id + '가 가깝습니다. ' +
  shoeExamples.map(shoe => shoe.id + ' (' + shoe[props.feature].join(', ') + ')').join(', '))
</script>

<template>
  <svg viewBox="0 0 244 191" role="img" :aria-label="name" class="shoe-feature-plot" :data-feature-plot="feature" :data-plot-nearest="neighbor.id">
    <rect x="38" y="15" width="181" height="151" rx="6" fill="#f3f7fb"/>
    <path d="M46 156h165M55 164V20" stroke="#688099" stroke-width="1.45" fill="none"/>
    <path v-for="tick in [2,4,6,8]" :key="tick" :d="`M${x(tick)} 20V155M56 ${y(tick)}h155`"
      stroke="#d5e0e9" stroke-width=".9" stroke-dasharray="3 4" fill="none"/>
    <line :x1="where(selected)[0]" :y1="where(selected)[1]" :x2="where(neighbor)[0]" :y2="where(neighbor)[1]"
      stroke="#197a68" stroke-width="2.5" stroke-dasharray="4 3"/>
    <g v-for="shoe in shoeExamples" :key="shoe.id" :transform="`translate(${where(shoe).join(' ')})`" :data-shoe-point="shoe.id">
      <path v-if="shoe.id === query" d="M0-7L7 0 0 7 -7 0Z" fill="#154f88"/>
      <circle v-else r="6.4" :fill="shoe.id === neighbor.id ? '#186d5d' : '#627891'"/>
      <text y="3.1" class="point-id">{{ shoe.id }}</text>
    </g>
    <text x="55" y="13" class="axis-title">{{ axes.vertical }}</text>
    <text x="211" y="185" text-anchor="end" class="axis-title">{{ axes.horizontal }} →</text>
    <text x="42" y="164" class="tick-label">0</text>
    <text :x="x(8)" y="168" text-anchor="middle" class="tick-label">8</text>
    <text x="44" :y="y(8)+4" text-anchor="end" class="tick-label">8</text>
  </svg>
</template>

<style scoped>
.shoe-feature-plot { display:block; width:100%; height:173px; }
.shoe-feature-plot .axis-title { font-size:13px; font-weight:660; letter-spacing:0; fill:#3c5870; }
.shoe-feature-plot .point-id { font-size:9.1px; font-weight:770; letter-spacing:0; fill:white; text-anchor:middle; }
.tick-label { fill:#537088; font-size:11px; }
</style>
