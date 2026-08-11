<script setup>
import { ref, watchEffect } from 'vue'

const studentName = ref('김진형')
const studyHour = ref(1)

const monitorMessage = ref('')

// watchEffect는 감시 대상을 따로 적지 않는다.
// 함수 안에서 사용한 반응형 변수를 Vue가 자동으로 찾아서 감시한다.
//
// watch와 다르게 화면이 처음 만들어질 때도 한 번 바로 실행된다.
watchEffect(() => {
  monitorMessage.value = `현재 학생: ${studentName.value} / 공부 시간: ${studyHour.value}시간`

  console.log('watchEffect가 실행되었습니다.')
})
</script>

<template>
  <div class="practice-section">
    <h2>watchEffect() 자동 감시 실습</h2>

    <p>이름: {{ studentName }} / 공부 시간: {{ studyHour }}시간</p>

    <button @click="studentName = '이순신'">이름 변경</button>

    <button @click="studyHour++">공부 시간 1시간 증가</button>

    <div style="margin-top: 15px">
      <strong>자동 감시 결과</strong>
      <p>{{ monitorMessage }}</p>
    </div>
  </div>
</template>
