<script setup>
// 링크 클릭 시 실제 이동은 막고,
// alert만 뜨는지 확인하기 위한 함수이다.
const showLinkMessage = () => {
  alert('링크 이동은 막고 클릭 이벤트만 실행되었습니다!')
}

// 부모 영역을 클릭했을 때 실행되는 함수
const showParentMessage = () => {
  alert('부모 영역이 클릭되었습니다!')
}

// 일반 자식 버튼은 부모까지 이벤트가 전달되는지 확인
const showChildMessage = () => {
  alert('일반 자식 버튼 클릭!')
}

// .stop을 사용한 버튼은 부모 이벤트까지 전달되지 않는지 확인
const showStopMessage = () => {
  alert('이 버튼의 이벤트만 실행되었습니다!')
}
</script>

<template>
  <div class="practice-section">
    <h2>이벤트 수식어 실습</h2>

    <h3>1) .prevent 사용</h3>

    <!-- 원래 a 태그는 클릭하면 링크로 이동하지만,
         .prevent를 사용하면 기본 이동 동작을 막을 수 있다. -->
    <a href="https://www.naver.com" @click.prevent="showLinkMessage"> 네이버 이동 테스트 </a>

    <br /><br />

    <h3>2) .stop 사용</h3>

    <!-- 부모 div에도 클릭 이벤트를 연결했다. -->
    <div
      @click="showParentMessage"
      style="padding: 20px; background-color: #eeeeee; border: 1px solid #cccccc"
    >
      <p>회색 부모 영역</p>

      <!-- 이 버튼은 클릭 이벤트가 부모까지 전달된다. -->
      <button @click="showChildMessage">일반 버튼</button>

      <!-- .stop을 붙이면 이벤트가 부모까지 전달되지 않는다. -->
      <button @click.stop="showStopMessage">버블링 차단 버튼</button>
    </div>
  </div>
</template>
