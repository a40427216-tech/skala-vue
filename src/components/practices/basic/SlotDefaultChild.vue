<template>
  <div class="slot-card">
    <!--
      부모가 이 컴포넌트 태그 사이에 넣은 HTML이
      이 <slot> 위치에 들어오게 된다.
    -->
    <slot>
      <!-- 부모가 아무 내용도 주지 않았을 때 보여줄 기본 내용 -->
      <p>전달된 내용이 없어서 기본 화면을 보여줍니다.</p>
    </slot>
  </div>
</template>

<style scoped>
.slot-card {
  margin: 10px 0;
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
</style>
