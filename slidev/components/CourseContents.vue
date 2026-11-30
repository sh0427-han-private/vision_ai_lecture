<script setup>
import { courseUnits } from '../lesson/course.js'
</script>

<template>
  <main class="lecture-cover" data-lecture-number="cover">
    <div>
      <h1>Vision AI 기초</h1>
      <p>카메라에 찍힌 사과를 AI는 어떻게 검사할까요?</p>
      <a class="course-start" href="#/2">첫 슬라이드 열기 <span aria-hidden="true">→</span></a>
    </div>
    <nav aria-label="강의 목차">
      <ol>
        <li v-for="unit in courseUnits" :key="unit.first">
          <a :href="`#/${unit.first + 1}`"><span>{{ unit.name }}</span><span>{{ unit.minutes }}분</span></a>
        </li>
      </ol>
    </nav>
  </main>
</template>
