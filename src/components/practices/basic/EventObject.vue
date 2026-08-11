<script setup>
import { ref } from 'vue'

// 클릭한 위치와 태그 정보를 화면에 보여주기 위해 반응형 변수로 만들었다.
const clickPosition = ref('아직 버튼을 클릭하지 않았습니다.')
const clickedInfo = ref('아직 확인된 태그가 없습니다.')

// 함수 이름만 @click에 연결하면
// Vue가 클릭 이벤트 객체를 첫 번째 인자로 자동 전달한다.
const checkPosition = (e) => {
  clickPosition.value = `클릭 위치 → X: ${e.clientX}, Y: ${e.clientY}`
}

// 이름 같은 별도의 값과 이벤트 객체를 같이 넘기고 싶을 때는
// template에서 $event를 직접 전달해야 한다.
const checkMember = (name, e) => {
  clickedInfo.value = `${name} / 클릭한 태그: ${e.target.tagName}`
}
</script>

<template>
  <div class="practice-section">
    <h2>이벤트 객체 활용 실습</h2>

    <h3>1) 클릭 위치 확인</h3>
    <p>{{ clickPosition }}</p>

    <!-- 함수명만 작성하면 클릭 이벤트 객체가 자동으로 전달된다. -->
    <button @click="checkPosition">클릭한 위치 확인</button>

    <br />

    <h3>2) 데이터와 이벤트 객체 같이 전달</h3>
    <p>{{ clickedInfo }}</p>

    <!-- 다른 데이터와 이벤트 객체를 같이 보낼 때 $event를 사용한다. -->
    <button @click="checkMember('김진형', $event)">사용자와 태그 정보 확인</button>
  </div>
</template>
