<template>
  <div class="base-dashboard-card">
    <!--
      부모가 태그 사이에 넣은 내용을 이 자리에 표시한다.
      slot의 내용은 부모 스코프에서 평가되므로 이 컴포넌트가 검색 상태를 알 필요가 없다.
    -->
    <slot></slot>
  </div>
</template>

<style scoped>
/* 검색 영역과 목록 영역이 함께 사용하는 회색 박스 디자인이다. */
.base-dashboard-card {
  margin-bottom: 15px;
  padding: 15px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
}
</style>
