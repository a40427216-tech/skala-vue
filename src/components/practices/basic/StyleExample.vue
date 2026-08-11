<script setup>
// 이번 실습은 CSS 적용 방식 확인이 목적이라
// 자바스크립트 로직은 따로 사용하지 않았다.
</script>

<template>
  <div class="practice-section">
    <h2>Scoped 스타일과 외부 CSS 실습</h2>

    <!-- scoped 스타일이 현재 컴포넌트에만 적용되는지 확인 -->
    <p class="title">이 문장은 StyleExample.vue 안에서만 스타일이 적용된다.</p>

    <!-- 외부 CSS 파일에 작성한 스타일을 적용 -->
    <button class="btn-external">외부 CSS 적용 버튼</button>
  </div>
</template>

<style scoped>
/*
  scoped가 붙으면 이 스타일은 현재 컴포넌트 안에서만 적용된다.
  다른 컴포넌트에서 같은 class 이름을 사용해도 영향을 덜 받는다.
*/
.title {
  color: #ff7675;
  font-weight: bold;
  font-size: 18px;
}
</style>

<style>
/*
  버튼 스타일은 별도의 CSS 파일로 분리해서 불러왔다.
  공통 스타일을 파일로 관리하면 여러 곳에서 재사용하기 편하다.
*/
@import '@/assets/challenge.css';
</style>
