<script setup>
// 오늘 작성한 날씨 과제 컴포넌트를 가져온다.
import WeatherMockup from './components/exercise/WeatherMockup.vue'
// 과제 1에 computed와 watch를 추가한 두 번째 과제 컴포넌트이다.
import WeatherComposition from './components/exercise/WeatherComposition.vue'
</script>

<template>
  <!-- 과제 1은 수정하지 않고 독립된 블록으로 남겨 둔다. -->
  <div class="app-container">
    <h1>과제 1: 날씨 (Mockup)</h1>
    <hr />
    <WeatherMockup />
  </div>

  <!-- 과제 2는 검색 기능을 추가한 별도의 컴포넌트로 확인한다. -->
  <div class="app-container composition-container">
    <h1>과제 2: 날씨 (컴포지션)</h1>
    <hr />
    <WeatherComposition />
  </div>
</template>

<style>
/* 과제 화면에서 공통으로 사용할 디자인을 불러온다. */
@import '@/assets/exercise.css';
</style>
