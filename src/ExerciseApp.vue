<script setup>
// 오늘 작성한 날씨 과제 컴포넌트를 가져온다.
import WeatherMockup from './components/exercise/WeatherMockup.vue'
</script>

<template>
  <div class="app-container">
    <h1>과제 1: 날씨 (Mockup)</h1>
    <hr />
    <WeatherMockup />
  </div>
</template>

<style>
/* 과제 화면에서 공통으로 사용할 디자인을 불러온다. */
@import '@/assets/exercise.css';
</style>
