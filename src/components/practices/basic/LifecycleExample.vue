<script setup>
import { ref, onMounted, onUpdated, onUnmounted } from 'vue'

// 화면에 표시할 카운트
const count = ref(0)

// setInterval의 번호를 저장해두었다가
// 컴포넌트가 사라질 때 타이머를 종료하기 위해 사용한다.
let timerId = null

// <script setup> 자체가 컴포넌트 생성 단계에서 실행된다.
console.log('1. [setup] 컴포넌트가 생성되었습니다.')

// 컴포넌트가 실제 브라우저 화면(DOM)에 붙은 뒤 실행된다.
onMounted(() => {
  console.log('2. [onMounted] 화면에 컴포넌트가 표시되었습니다.')

  // PDF 예제처럼 자동 타이머를 실행한다.
  // 실습 확인이 너무 오래 걸리지 않도록 2초마다 증가하도록 조금 수정했다.
  timerId = setInterval(() => {
    count.value++
  }, 2000)
})

// count가 바뀌어 화면이 다시 그려진 후 실행된다.
onUpdated(() => {
  console.log(`3. [onUpdated] 화면이 갱신되었습니다. 현재 count: ${count.value}`)
})

// 컴포넌트가 화면에서 완전히 사라질 때 실행된다.
onUnmounted(() => {
  // 실행 중인 타이머를 종료하지 않으면
  // 화면에서 사라진 뒤에도 계속 동작해서 메모리 낭비가 생길 수 있다.
  clearInterval(timerId)

  console.log('4. [onUnmounted] 컴포넌트가 사라져서 타이머를 종료했습니다.')
})
</script>

<template>
  <div class="practice-section">
    <h2>Lifecycle Hook 실습</h2>

    <p>
      자동 카운트:
      <strong>{{ count }}</strong>
    </p>

    <!-- 자동 증가 외에도 직접 값을 바꿔서 onUpdated 동작을 확인한다. -->
    <button @click="count++">수동으로 1 증가</button>

    <p style="color: gray">2초마다 자동으로 숫자가 증가합니다.</p>
  </div>
</template>
