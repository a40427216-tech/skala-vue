<script setup>
import { ref } from 'vue'

// 버튼을 누른 횟수를 화면에 바로 보여주기 위해 ref로 선언했다.
const clickCount = ref(0)

// 단순 증가보다 동작이 조금 길어지면 함수로 따로 빼는 것이 보기 편하다.
const showCount = () => {
  alert(`현재 버튼을 ${clickCount.value}번 눌렀습니다!`)
}

// PDF 기본 예제에서 조금 응용해서 초기화 기능을 추가했다.
const resetCount = () => {
  clickCount.value = 0
}
</script>

<template>
  <div class="practice-section">
    <h2>v-on 이벤트 핸들링 실습</h2>

    <h3>1) 인라인 이벤트 처리</h3>

    <!-- 간단한 증가 연산은 @click 안에서 바로 처리해 보았다. -->
    <p>현재 클릭 횟수: {{ clickCount }}</p>

    <button @click="clickCount++">1씩 증가</button>

    <!-- 초기화는 함수로 만들어 연결했다. -->
    <button @click="resetCount">초기화</button>

    <br />

    <h3>2) 함수를 이용한 이벤트 처리</h3>

    <!-- @click에 함수 이름을 적으면 버튼 클릭 시 해당 함수가 실행된다. -->
    <button @click="showCount">현재 클릭 횟수 확인</button>
  </div>
</template>
