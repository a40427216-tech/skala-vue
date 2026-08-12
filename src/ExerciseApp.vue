<script setup>
// 오늘 작성한 날씨 과제 컴포넌트를 가져온다.
import WeatherMockup from './components/exercise/WeatherMockup.vue'
// 과제 1에 computed와 watch를 추가한 두 번째 과제 컴포넌트이다.
import WeatherComposition from './components/exercise/WeatherComposition.vue'
// 과제 2의 기능을 네 개의 컴포넌트로 분리한 세 번째 과제이다.
import WeatherParent from './components/exercise/WeatherParent.vue'
// 라우터 화면과 관계없이 항상 보이는 내비게이션에서 전역 온도 단위를 바꾼다.
import UnitToggler from './components/exercise/UnitToggler.vue'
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

  <!-- 부모가 상태를 관리하고 세 종류의 자식 컴포넌트를 조립한다. -->
  <div class="app-container">
    <h1>과제 3: 날씨 (컴포넌트)</h1>
    <hr />
    <WeatherParent />
  </div>

  <!-- 과제 4의 라우터 화면에 과제 5의 Pinia 단위 설정을 이어서 적용한다. -->
  <div class="app-container">
    <h1>과제 4: 라우터 적용 + 과제 5: 스토어 적용</h1>
    <hr />
    <div class="dashboard-wrapper">
      <!-- 내비게이션은 화면이 바뀌어도 유지되고 RouterView 안의 뷰만 교체된다. -->
      <nav class="navigation-bar">
        <RouterLink to="/" class="nav-item">날씨 대시보드</RouterLink>
        <span class="divider">|</span>
        <RouterLink to="/about" class="nav-item">서비스 소개</RouterLink>
        <UnitToggler />
      </nav>
      <main>
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style>
/* 과제 화면에서 공통으로 사용할 디자인을 불러온다. */
@import '@/assets/exercise.css';
</style>
