<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseDashboardCard from '@/components/exercise/BaseDashboardCard.vue'
import SearchBar from '@/components/exercise/SearchBar.vue'
import WeatherCard from '@/components/exercise/WeatherCard.vue'

const route = useRoute()
const router = useRouter()

// 상세 화면의 cityId와 동일한 ID를 사용해 목록과 URL의 연결 관계를 분명히 한다.
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
])

const searchQuery = ref('')
const selectedCityInfo = ref('카드를 클릭하거나 검색해 보세요.')

// 화면이 마운트될 때 query를 읽어 새로고침 후에도 이전 검색 결과를 복원한다.
onMounted(() => {
  if (typeof route.query.search === 'string') {
    searchQuery.value = route.query.search
  }
})

const filteredWeatherList = computed(() => {
  const query = searchQuery.value.trim()
  return query ? weatherList.value.filter((item) => item.name.includes(query)) : weatherList.value
})

// 검색 상태를 URL에 남겨 현재 결과를 새로고침하거나 공유해도 복원할 수 있게 한다.
watch(searchQuery, (newQuery) => {
  router.push({
    path: route.path,
    query: { search: newQuery || undefined },
  })
})

// 상세보기 이벤트가 가진 문구 대신 카드 ID를 사용해 동적 상세 주소로 이동한다.
const handleDetailJump = (cityId) => {
  router.push({ name: 'WeatherDetail', params: { cityId } })
}
</script>

<template>
  <div class="weather-home">
    <BaseDashboardCard>
      <SearchBar :current-query="searchQuery" @update-query="(value) => (searchQuery = value)" />
    </BaseDashboardCard>

    <BaseDashboardCard>
      <h3>지역별 날씨 현황</h3>
      <WeatherCard
        v-for="item in filteredWeatherList"
        :key="item.id"
        :city-item="item"
        @select-card="(message) => (selectedCityInfo = message)"
        @click-detail="handleDetailJump(item.id)"
      />
      <p v-if="filteredWeatherList.length === 0" class="empty-message">
        검색 결과와 일치하는 도시가 없습니다.
      </p>
    </BaseDashboardCard>

    <div class="view-status-bar">{{ selectedCityInfo }}</div>
  </div>
</template>

<style scoped>
.weather-home {
  margin-top: 20px;
}

h3 {
  margin-top: 0;
  color: #333;
}

.empty-message {
  padding: 10px 0;
  color: #e74c3c;
  text-align: center;
}

.view-status-bar {
  padding: 10px;
  color: #2e7d32;
  background: #e8f5e9;
  border-radius: 6px;
  text-align: center;
  font-weight: bold;
}
</style>
