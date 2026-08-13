<script setup>
import PracticeApp from './PracticeApp.vue'
import ExerciseApp from './ExerciseApp.vue'

// practice와 exercise 화면 전환
const MODE = 'exercise'
</script>

<template>
  <PracticeApp v-if="MODE === 'practice'" />
  <ExerciseApp v-else />
</template>
