<script setup>
import { ref, computed } from 'vue'

// 실제 계산에 사용되는 값
const count = ref(0)

// computed와 관계없는 값
// 이 값을 바꿨을 때 computed가 다시 계산되는지 비교하기 위해 만들었다.
const dummy = ref(0)

// 일반 함수는 화면이 다시 렌더링될 때마다 실행된다.
const getDoubleByMethod = () => {
  console.log('일반 함수가 실행되었습니다.')
  return count.value * 2
}

// computed는 자신이 사용하는 count가 바뀔 때만 다시 계산된다.
// 값이 그대로라면 이전 계산 결과를 재사용한다.
const doubleCount = computed(() => {
  console.log('computed가 다시 계산되었습니다.')
  return count.value * 2
})
</script>

<template>
  <div class="practice-section">
    <h2>computed() 캐싱 비교 실습</h2>

    <p>count: {{ count }} / dummy: {{ dummy }}</p>

    <button @click="count++">count 증가</button>

    <button @click="dummy++">dummy 증가</button>

    <p>일반 함수 결과: {{ getDoubleByMethod() }}</p>
    <p>computed 결과: {{ doubleCount }}</p>
  </div>
</template>
