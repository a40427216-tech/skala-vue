<script setup>
import { ref, watch } from 'vue'

// 사용자가 선택하는 도시
const currentCity = ref('서울')

// watch가 동작했는지 화면에서 확인하기 위한 메시지
const changeMessage = ref('아직 도시가 변경되지 않았습니다.')

// currentCity가 바뀌는 순간 watch 함수가 실행된다.
// newValue에는 새 값, oldValue에는 이전 값이 들어온다.
watch(currentCity, (newValue, oldValue) => {
  changeMessage.value = `${oldValue}에서 ${newValue}(으)로 변경되었습니다.`

  // 실제 서비스라면 여기에서 API를 다시 요청할 수도 있다.
  console.log(`${newValue}의 날씨 정보를 다시 조회한다고 가정`)
})
</script>

<template>
  <div class="practice-section">
    <h2>watch() 기본 실습</h2>

    <p>현재 선택 도시: {{ currentCity }}</p>

    <button @click="currentCity = '서울'">서울</button>
    <button @click="currentCity = '울산'">울산</button>
    <button @click="currentCity = '부산'">부산</button>

    <div style="margin-top: 15px">
      <strong>변경 기록:</strong>
      <p>{{ changeMessage }}</p>
    </div>
  </div>
</template>
