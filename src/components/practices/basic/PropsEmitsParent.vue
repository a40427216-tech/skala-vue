<script setup>
import { ref } from 'vue'
import PropsEmitsChild from './PropsEmitsChild.vue'

// 부모가 가지고 있는 실제 데이터
const message = ref('부모 컴포넌트의 초기 메시지')

// 자식이 emit으로 이벤트를 보내면 실행되는 함수
const handleUpdateRequest = (newValue) => {
  // 자식이 보내준 payload가 newValue로 들어온다.
  message.value = newValue
}
</script>

<template>
  <div class="practice-section">
    <h2>Props & Emits 실습</h2>

    <div class="parent-box">
      <h3>부모 컴포넌트</h3>

      <p>
        현재 부모 데이터:
        <strong>{{ message }}</strong>
      </p>

      <!--
        :parent-data → 부모 데이터를 자식에게 Props로 전달
        @update-request → 자식이 발생시킨 이벤트를 부모가 받음
      -->
      <PropsEmitsChild
        :parent-data="message"
        student-name="김진형"
        @update-request="handleUpdateRequest"
      />
    </div>
  </div>
</template>

<style scoped>
.parent-box {
  padding: 20px;
  border: 2px solid #42b883;
  border-radius: 8px;
}
</style>
