<script setup>
import PracticeApp from './PracticeApp.vue'
import ExerciseApp from './ExerciseApp.vue'

// 이 값만 바꾸면 수업 예제 화면과 과제 화면을 전환할 수 있다.
// 제출할 때는 과제 화면이 바로 보이도록 exercise로 설정한다.
const MODE = 'exercise'
</script>

<template>
  <!-- practice일 때만 수업 예제 컴포넌트를 화면에 만든다. -->
  <PracticeApp v-if="MODE === 'practice'" />
  <!-- practice가 아니면 과제 화면을 보여준다. -->
  <ExerciseApp v-else />
</template>
