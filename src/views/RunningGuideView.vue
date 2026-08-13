<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const guideList = [
  { title: '더운 날', detail: '30℃ 이상이면 야외 러닝을 피하고 수분을 자주 보충합니다.', type: 'danger' },
  { title: '추운 날', detail: '기온에 맞춰 옷을 겹쳐 입고 준비운동 시간을 늘립니다.', type: 'primary' },
  { title: '비 오는 날', detail: '노면이 미끄러우므로 보폭과 속도를 줄입니다.', type: 'warning' },
  { title: '바람 부는 날', detail: '페이스보다 체감 강도를 기준으로 무리하지 않습니다.', type: 'success' },
]
</script>

<template>
  <el-card class="guide-page" shadow="hover">
    <template #header><strong>러닝 안전 가이드</strong></template>

    <el-alert title="날씨 정보와 함께 몸 상태를 확인하고 안전하게 달리세요." type="info" show-icon :closable="false" />

    <div class="guide-list">
      <el-card v-for="guide in guideList" :key="guide.title" shadow="never">
        <el-tag :type="guide.type">{{ guide.title }}</el-tag>
        <p>{{ guide.detail }}</p>
      </el-card>
    </div>

    <el-button type="primary" @click="router.push({ name: 'WeatherHome' })">러닝 날씨로 돌아가기</el-button>
  </el-card>
</template>

<style scoped>
.guide-page {
  margin-top: 20px;
}

.guide-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin: 18px 0;
}

.guide-list p {
  margin: 10px 0 0;
}

@media (max-width: 520px) {
  .guide-list {
    grid-template-columns: 1fr;
  }
}
</style>
