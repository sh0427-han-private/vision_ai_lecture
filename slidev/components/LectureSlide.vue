<script setup>
import { computed } from 'vue'
import { courseUnits } from '../lesson/course.js'

const props = defineProps({ number: String, concept: String, title: String, lead: String, foot: String })
const unit = computed(() => courseUnits.find(({ last }) => Number(props.number.slice(1)) <= last))
</script>

<template>
  <article class="lecture-slide" :data-concept="concept" :data-lecture-number="number">
    <header class="lecture-header">
      <p class="lecture-topic">{{ unit?.name }}</p>
      <h1>{{ title }}</h1>
      <p v-if="lead" class="lecture-lead">{{ lead }}</p>
    </header>
    <div class="lecture-body"><slot /></div>
    <footer class="lecture-footer">
      <span class="lecture-takeaway">{{ foot }}</span>
      <LectureFolio :number="number" />
    </footer>
  </article>
</template>
