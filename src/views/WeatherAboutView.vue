<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="about-container">
    <h3>서비스 소개</h3>
    <hr />
    <div class="description-box">
      <p>지역별 날씨를 빠르게 검색하고 상세 관측 정보를 확인하는 대시보드입니다.</p>
      <ul>
        <li>도시 이름 실시간 검색</li>
        <li>URL을 이용한 검색 결과 공유</li>
        <li>섭씨·화씨 단위 전환</li>
      </ul>
    </div>
    <button class="home-btn" type="button" @click="router.push({ name: 'WeatherHome' })">
      대시보드 홈으로 이동
    </button>
  </div>
</template>

<style scoped>
.about-container {
  margin-top: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.description-box {
  margin: 18px 0;
  padding: 18px;
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 6px;
  line-height: 1.7;
}

.home-btn {
  padding: 9px 14px;
  color: #fff;
  background: #42b883;
  border: 0;
  border-radius: 5px;
  cursor: pointer;
}
</style>
