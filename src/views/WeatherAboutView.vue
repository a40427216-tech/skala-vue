<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <el-card class="about-container" shadow="hover">
    <template #header><strong>서비스 소개</strong></template>
    <el-alert title="Vue 3와 Element Plus로 만든 러닝 날씨 안내 사이트입니다." type="success" show-icon :closable="false" />
    <div class="description-box">
      <p>기온, 습도, 풍속과 날씨 상태를 이용해 지역별 러닝 적합도를 안내합니다.</p>
      <ul>
        <li>국내 주요 지역과 롱이어비엔·두바이 러닝 날씨 검색</li>
        <li>날씨 조건을 반영한 러닝 적합도 계산</li>
        <li>평소 페이스 대비 속도 조절과 수분·복장·안전 가이드</li>
        <li>러닝 목표별 맞춤 안내와 최근 확인 지역</li>
        <li>자주 확인하는 러닝 지역 즐겨찾기</li>
        <li>출발 전 러닝 준비 체크리스트</li>
        <li>URL을 이용한 검색 결과 공유</li>
        <li>섭씨·화씨 단위 전환</li>
        <li>OpenWeatherMap API 실시간 데이터 연동</li>
      </ul>
    </div>
    <el-button type="primary" @click="router.push({ name: 'WeatherHome' })"> 러닝 날씨 홈으로 이동 </el-button>
  </el-card>
</template>

<style scoped>
.about-container {
  margin-top: 20px;
}

.description-box {
  margin: 18px 0;
  padding: 18px;
  line-height: 1.7;
}
</style>
