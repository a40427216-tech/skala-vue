<script setup>
// 수업 시간에 작성한 예제 컴포넌트는 이 화면에서 확인한다.
import StyleExample from './components/practices/basic/StyleExample.vue'
</script>

<template>
  <div class="practice-container">
    <h1>Vue.js 수업 실습</h1>
    <hr />
    <StyleExample />
  </div>
</template>

<style>
/* 수업 예제용 공통 스타일을 별도 파일에서 불러온다. */
@import '@/assets/practice.css';
</style>
