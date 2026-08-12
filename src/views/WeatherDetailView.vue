<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()

// 백엔드 연동 전 단계이므로 URL의 도시 코드로 조회할 상세 데이터를 임시로 관리한다.
const mockDetails = {
  city_01: {
    name: '대한민국 서울특별시',
    temp: 28,
    status: '맑음',
    humidity: '55%',
    wind: '2.5m/s',
  },
  city_02: {
    name: '경기도 수원시 영통구',
    temp: 24,
    status: '비',
    humidity: '85%',
    wind: '4.1m/s',
  },
  city_03: {
    name: '부산광역시 해운대구',
    temp: 26,
    status: '구름',
    humidity: '65%',
    wind: '5.0m/s',
  },
}

const cityData = ref(null)

// 상세 화면이 마운트되는 시점에 URL의 cityId로 표시할 도시 객체를 선택한다.
onMounted(() => {
  cityData.value = mockDetails[route.params.cityId] ?? null
})

const displayTemp = computed(() => {
  if (!cityData.value) return 0

  const celsius = cityData.value.temp
  return configStore.unit === 'fahrenheit' ? Math.round((celsius * 9) / 5 + 32) : celsius
})
</script>

<template>
  <div class="detail-container">
    <h3>지역별 상세 기상 관측 정보</h3>
    <hr />

    <div v-if="cityData" class="info-card">
      <h4>지정 지역: {{ cityData.name }}</h4>
      <p>
        실시간 기온: <strong>{{ displayTemp }}{{ configStore.unitSymbol }}</strong>
      </p>
      <p>기상 현황: {{ cityData.status }}</p>
      <p>대기 습도: {{ cityData.humidity }}</p>
      <p>현재 풍속: {{ cityData.wind }}</p>
    </div>
    <p v-else class="missing-data">해당 지역의 상세 데이터 장부가 존재하지 않습니다.</p>

    <button class="back-btn" type="button" @click="router.push({ name: 'WeatherHome' })">
      ← 메인 대시보드로 돌아가기
    </button>
  </div>
</template>

<style scoped>
.detail-container {
  margin-top: 20px;
  padding: 20px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
}

.info-card {
  margin: 20px 0;
  padding: 20px;
  background: #fff;
  border-left: 5px solid #42b883;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 8%);
}

.missing-data {
  margin: 20px 0;
  color: #c0392b;
}

.back-btn {
  padding: 9px 14px;
  color: #fff;
  background: #42b883;
  border: 0;
  border-radius: 5px;
  cursor: pointer;
}
</style>
