<script setup>
import { useCounterStore } from '@/stores/counter.js'

// Store 함수를 실행해서 전역 상태에 접근한다.
const counterStore = useCounterStore()
</script>

<template>
  <div class="store-box">
    <h3>Counter Store 활용 실습</h3>

    <p>
      원본 카운트 데이터(state):
      <strong>{{ counterStore.count }}</strong>
    </p>

    <p>
      2배 연산 데이터(getter):
      <strong>{{ counterStore.doubleCount }}</strong>
    </p>

    <!-- Store 내부 action 실행 -->
    <button @click="counterStore.increment">숫자 1 증가</button>

    <!-- 기본 예제를 조금 응용하여 초기화 기능 추가 -->
    <button @click="counterStore.reset">초기화</button>
  </div>
</template>

<style scoped>
.store-box {
  padding: 20px;
  border: 1px solid #cccccc;
  border-radius: 8px;
}

button {
  margin-right: 8px;
}
</style>
