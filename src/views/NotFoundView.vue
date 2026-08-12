<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="not-found-container">
    <div class="not-found-content">
      <div class="error-code">404</div>
      <h2>페이지를 찾을 수 없습니다.</h2>
      <p>요청하신 주소가 존재하지 않거나 아직 개발되지 않았습니다.</p>
      <!-- 경로 문자열 대신 route 이름을 써서 URL 구조가 바뀌어도 호출부를 보호한다. -->
      <button type="button" @click="router.push({ name: 'WeatherHome' })">
        날씨 메인으로 이동
      </button>
    </div>
  </div>
</template>

<style scoped>
.not-found-container {
  display: grid;
  min-height: 320px;
  place-items: center;
  text-align: center;
}

.error-code {
  color: #42b883;
  font-size: 64px;
  font-weight: 800;
}

.not-found-content p {
  color: #666;
}

button {
  padding: 9px 14px;
  color: #fff;
  background: #4b6584;
  border: 0;
  border-radius: 5px;
  cursor: pointer;
}
</style>
