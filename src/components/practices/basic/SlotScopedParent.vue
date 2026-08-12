<script setup>
import SlotScopedChild from './SlotScopedChild.vue'
</script>

<template>
  <div class="practice-section">
    <h2>Scoped Slot 실습</h2>

    <h3>부모 컴포넌트</h3>

    <!--
      slotProps 안에는 자식이 <slot>에 전달한
      text와 count 값이 들어 있다.
    -->
    <SlotScopedChild v-slot="slotProps">
      <div class="display-panel">
        <p>
          서버 상태:
          <strong>{{ slotProps.text }}</strong>
        </p>

        <p>
          현재 수강 인원:
          <strong>{{ slotProps.count }}명</strong>
        </p>
      </div>
    </SlotScopedChild>

    <!-- slot 내용을 따로 지정하지 않아서 자식 기본 화면을 확인 -->
    <SlotScopedChild />
  </div>
</template>

<style scoped>
.display-panel {
  padding: 10px;
  background-color: #f3f3f3;
}
</style>
