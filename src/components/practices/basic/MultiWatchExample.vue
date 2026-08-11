<script setup>
import { ref, watch } from 'vue'

const city = ref('서울')
const forecastType = ref('오늘')

const statusMessage = ref('조건 변경을 기다리는 중입니다.')

// 여러 변수를 한 번에 감시할 때는 배열로 묶어서 넣는다.
// city나 forecastType 둘 중 하나만 바뀌어도 watch가 실행된다.
watch([city, forecastType], ([newCity, newType], [oldCity, oldType]) => {
  statusMessage.value = `${oldCity}(${oldType}) → ${newCity}(${newType}) 로 변경`

  console.log(`${newCity}의 ${newType} 날씨를 다시 조회한다고 가정`)
})
</script>

<template>
  <div class="practice-section">
    <h2>여러 변수 동시에 감시하기</h2>

    <label>도시: </label>
    <select v-model="city">
      <option value="서울">서울</option>
      <option value="울산">울산</option>
      <option value="부산">부산</option>
    </select>

    <br /><br />

    <label>
      <input type="radio" value="오늘" v-model="forecastType" />
      오늘
    </label>

    <label>
      <input type="radio" value="내일" v-model="forecastType" />
      내일
    </label>

    <label>
      <input type="radio" value="주간예보" v-model="forecastType" />
      주간예보
    </label>

    <p>현재 설정: {{ city }} / {{ forecastType }}</p>
    <p>변경 로그: {{ statusMessage }}</p>
  </div>
</template>
