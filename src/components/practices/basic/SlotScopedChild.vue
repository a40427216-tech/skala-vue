<script setup>
import { ref } from 'vue'

// 이 값들은 자식 컴포넌트가 직접 관리하는 데이터이다.
const statusMessage = ref('Vue 서버 정상 동작 중')
const studentCount = ref(30)
</script>

<template>
  <div class="slot-card">
    <h3>자식 컴포넌트</h3>

    <!--
      자식이 가지고 있는 데이터를 slot의 속성으로 부모에게 전달한다.
      text와 count라는 이름으로 부모가 받을 수 있다.
    -->
    <slot :text="statusMessage" :count="studentCount">
      <p>부모에서 별도의 화면을 만들지 않았을 때 나타나는 기본 화면입니다.</p>
    </slot>
  </div>
</template>

<style scoped>
.slot-card {
  margin: 10px 0;
  padding: 15px;
  border: 1px solid #aaa;
  border-radius: 6px;
}
</style>
