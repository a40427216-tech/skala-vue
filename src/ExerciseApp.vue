<script setup>
import WeatherMockup from './components/exercise/WeatherMockup.vue'
import WeatherComposition from './components/exercise/WeatherComposition.vue'
import WeatherParent from './components/exercise/WeatherParent.vue'
import UnitToggler from './components/exercise/UnitToggler.vue'

const currentApiUrl = import.meta.env.VITE_API_URL ?? 'OpenWeatherMap API'
const currentMode = import.meta.env.VITE_APP_MODE ?? import.meta.env.MODE

console.log('현재 주입된 API 서버 주소:', currentApiUrl)
</script>

<template>
  <div class="app-container">
    <h1>과제 1: 날씨 (Mockup)</h1>
    <hr />
    <WeatherMockup />
  </div>

  <div class="app-container composition-container">
    <h1>과제 2: 날씨 (컴포지션)</h1>
    <hr />
    <WeatherComposition />
  </div>

  <div class="app-container">
    <h1>과제 3: 날씨 (컴포넌트)</h1>
    <hr />
    <WeatherParent />
  </div>

  <div class="app-container">
    <h1>RUNNING WEATHER</h1>
    <p class="running-subtitle">오늘, 어디에서 달릴까요?</p>
    <hr />
    <div class="dashboard-wrapper">
      <nav class="navigation-bar" aria-label="날씨 서비스 메뉴">
        <RouterLink to="/" class="nav-item">러닝 날씨</RouterLink>
        <RouterLink to="/about" class="nav-item">사이트 소개</RouterLink>
        <RouterLink to="/running-guide" class="nav-item">안전 가이드</RouterLink>
        <UnitToggler />
      </nav>
      <main>
        <RouterView />
      </main>
      <footer class="build-info">
        <el-text type="info" size="small">빌드 모드: {{ currentMode }} · API 환경: {{ currentApiUrl }}</el-text>
      </footer>
    </div>
  </div>
</template>

<style>
@import '@/assets/exercise.css';

.running-subtitle {
  margin: -10px 0 20px;
  color: #6b7280;
  text-align: center;
}

.build-info {
  margin-top: 16px;
  text-align: center;
}
</style>
