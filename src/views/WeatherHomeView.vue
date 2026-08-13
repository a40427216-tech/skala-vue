<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useConfigStore } from '@/stores/configStore'
import BaseDashboardCard from '@/components/exercise/BaseDashboardCard.vue'
import RunningChecklist from '@/components/exercise/RunningChecklist.vue'
import RunningGoalSelector from '@/components/exercise/RunningGoalSelector.vue'
import SearchBar from '@/components/exercise/SearchBar.vue'
import WeatherCard from '@/components/exercise/WeatherCard.vue'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()

const weatherList = ref([])
const forecastList = ref([])
const airQuality = ref(null)
const searchQuery = ref('')
const selectedCityInfo = ref('지역 카드를 선택해 오늘의 러닝 컨디션을 확인해 보세요.')
const isLoading = ref(false)
const errorMessage = ref('')
const checkedItems = ref([])

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast'
const AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality'

// 날씨를 보여줄 도시
const cities = [
  { id: 'city_01', name: '서울', query: 'Seoul' },
  { id: 'city_02', name: '수원', query: 'Suwon' },
  { id: 'city_03', name: '부산', query: 'Busan' },
  { id: 'city_04', name: '울산', query: 'Ulsan,KR' },
  { id: 'city_07', name: '롱이어비엔', query: 'Longyearbyen,SJ' },
  { id: 'city_08', name: '두바이', query: 'Dubai,AE' },
]

const fetchRealTimeWeather = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    if (!API_KEY) {
      throw new Error('OpenWeatherMap API 키가 설정되지 않았습니다.')
    }

    const [responses, forecastResponse, airQualityResponse] = await Promise.all([
      Promise.all(
        cities.map((city) =>
          axios.get(BASE_URL, {
            params: {
              q: city.query,
              appid: API_KEY,
              units: 'metric',
              lang: 'kr',
            },
          }),
        ),
      ),
      axios.get(FORECAST_URL, {
        params: {
          q: 'Seoul',
          appid: API_KEY,
          units: 'metric',
          lang: 'kr',
        },
      }),
      axios.get(AIR_QUALITY_URL, {
        params: {
          latitude: 37.5665,
          longitude: 126.978,
          current: 'pm10,pm2_5',
        },
      }),
    ])

    weatherList.value = responses.map((response, index) => ({
      id: cities[index].id,
      name: cities[index].name,
      temp: response.data.main.temp,
      status: response.data.weather[0].description,
      weatherMain: response.data.weather[0].main,
      humidity: response.data.main.humidity,
      wind: response.data.wind.speed,
    }))

    forecastList.value = forecastResponse.data.list.slice(0, 4).map((item) => ({
      time: new Date(item.dt * 1000).toLocaleTimeString('ko-KR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      temp: Math.round(item.main.temp),
      status: item.weather[0].description,
    }))

    airQuality.value = airQualityResponse.data.current

    console.log('[API 통신 완료] 실시간 날씨 데이터:', weatherList.value)
  } catch (error) {
    weatherList.value = []
    forecastList.value = []
    airQuality.value = null
    errorMessage.value = '날씨 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'
    ElMessage.error(errorMessage.value)
    console.error('날씨 API 연동 실패:', error)
  } finally {
    isLoading.value = false
  }
}

// URL에 저장된 검색어 복원
onMounted(() => {
  if (typeof route.query.search === 'string') {
    searchQuery.value = route.query.search
  }

  fetchRealTimeWeather()
})

const filteredWeatherList = computed(() => {
  const query = searchQuery.value.trim()
  const filteredList = query ? weatherList.value.filter((item) => item.name.includes(query)) : weatherList.value

  // 즐겨찾기는 위로 정렬
  return [...filteredList].sort((first, second) => {
    const firstFavorite = configStore.favoriteCities.some((city) => city.id === first.id)
    const secondFavorite = configStore.favoriteCities.some((city) => city.id === second.id)
    return Number(secondFavorite) - Number(firstFavorite)
  })
})

const airQualityType = computed(() => {
  if (!airQuality.value) return 'info'
  if (airQuality.value.pm2_5 > 35) return 'danger'
  if (airQuality.value.pm2_5 > 15) return 'warning'
  return 'success'
})

watch(searchQuery, (newQuery) => {
  router.push({
    path: route.path,
    query: { search: newQuery || undefined },
  })
})

watch(
  () => checkedItems.value.length,
  (checkedCount) => {
    if (checkedCount === 5) ElMessage.success('러닝 준비가 모두 끝났습니다! 안전하게 다녀오세요.')
  },
)

const handleDetailJump = (city) => {
  configStore.addRecentCity({ id: city.id, name: city.name })
  router.push({ name: 'WeatherDetail', params: { cityId: city.id } })
}
</script>

<template>
  <div class="weather-home">
    <el-alert title="현재 날씨를 바탕으로 러닝 적합도를 안내합니다. 비나 강풍이 있을 때는 안전을 먼저 확인하세요." type="info" :closable="false" show-icon class="running-guide" />

    <BaseDashboardCard>
      <RunningGoalSelector :model-value="configStore.runningGoal" @update:model-value="(goal) => (configStore.runningGoal = goal)" />
    </BaseDashboardCard>

    <BaseDashboardCard>
      <div class="section-title">
        <div>
          <h3>서울 시간대별 러닝 예보</h3>
          <el-text type="info">OpenWeatherMap 5일 예보 API 활용</el-text>
        </div>
      </div>
      <div v-if="forecastList.length" class="forecast-list">
        <el-card v-for="forecast in forecastList" :key="forecast.time" shadow="never">
          <strong>{{ forecast.time }}</strong>
          <span>{{ forecast.temp }}℃</span>
          <el-text type="info">{{ forecast.status }}</el-text>
        </el-card>
      </div>
      <el-empty v-else-if="!isLoading" description="예보 데이터가 없습니다." :image-size="60" />
    </BaseDashboardCard>

    <BaseDashboardCard>
      <div class="air-quality">
        <div>
          <h3>서울 러닝 대기질</h3>
          <el-text type="info">Open-Meteo Air Quality API 활용</el-text>
        </div>
        <template v-if="airQuality">
          <el-tag :type="airQualityType" size="large">PM10 {{ airQuality.pm10 }}㎍/㎥</el-tag>
          <el-tag :type="airQualityType" size="large">PM2.5 {{ airQuality.pm2_5 }}㎍/㎥</el-tag>
        </template>
      </div>
    </BaseDashboardCard>

    <BaseDashboardCard v-if="configStore.recentCities.length">
      <div class="recent-cities">
        <strong>최근 확인한 지역</strong>
        <el-tag v-for="city in configStore.recentCities" :key="city.id" type="success" effect="plain" class="recent-city-tag" @click="handleDetailJump(city)">
          {{ city.name }}
        </el-tag>
      </div>
    </BaseDashboardCard>

    <BaseDashboardCard>
      <div class="favorite-cities">
        <strong>즐겨찾는 러닝 지역</strong>
        <el-text v-if="configStore.favoriteCities.length === 0" type="info"> 날씨 카드의 ☆ 버튼을 눌러 자주 보는 지역을 추가하세요. </el-text>
        <template v-else>
          <el-tag
            v-for="city in configStore.favoriteCities"
            :key="city.id"
            type="warning"
            effect="dark"
            closable
            class="favorite-city-tag"
            @click="handleDetailJump(city)"
            @close.stop="configStore.toggleFavoriteCity(city)"
          >
            ★ {{ city.name }}
          </el-tag>
        </template>
      </div>
    </BaseDashboardCard>

    <BaseDashboardCard>
      <SearchBar :current-query="searchQuery" @update-query="(value) => (searchQuery = value)" />
    </BaseDashboardCard>

    <BaseDashboardCard>
      <div class="section-title">
        <div>
          <h3>지역별 러닝 컨디션</h3>
          <el-text type="info">OpenWeatherMap 실시간 관측 데이터</el-text>
        </div>
        <el-button type="primary" plain :loading="isLoading" @click="fetchRealTimeWeather"> 날씨 새로고침 </el-button>
      </div>
      <div v-loading="isLoading" element-loading-text="실시간 날씨 데이터를 불러오는 중입니다..." class="weather-list-area">
        <el-alert v-if="errorMessage" :title="errorMessage" type="error" show-icon :closable="false">
          <el-button type="danger" size="small" @click="fetchRealTimeWeather"> 다시 불러오기 </el-button>
        </el-alert>
        <template v-else-if="!isLoading">
          <WeatherCard v-for="item in filteredWeatherList" :key="item.id" :city-item="item" @select-card="(message) => (selectedCityInfo = message)" @click-detail="handleDetailJump(item)" />
          <el-empty v-if="filteredWeatherList.length === 0" description="검색 결과와 일치하는 도시가 없습니다." />
        </template>
      </div>
    </BaseDashboardCard>

    <el-alert :title="selectedCityInfo" type="success" :closable="false" show-icon />

    <BaseDashboardCard class="checklist-card">
      <RunningChecklist :checked-items="checkedItems" @update:checked-items="(items) => (checkedItems = items)" />
    </BaseDashboardCard>
  </div>
</template>

<style scoped>
.weather-home {
  margin-top: 20px;
}

.running-guide {
  margin-bottom: 15px;
}

.recent-cities {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.favorite-cities {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.air-quality {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.air-quality > div {
  margin-right: auto;
}

.favorite-city-tag {
  cursor: pointer;
}

.recent-city-tag {
  cursor: pointer;
}

.checklist-card {
  margin-top: 15px;
}

h3 {
  margin-top: 0;
  color: #333;
}

.weather-list-area {
  min-height: 180px;
}

.section-title {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.forecast-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.forecast-list strong,
.forecast-list span,
.forecast-list .el-text {
  display: block;
  text-align: center;
}

.forecast-list span {
  margin: 8px 0;
  color: var(--el-color-primary);
  font-size: 20px;
  font-weight: 700;
}

@media (max-width: 520px) {
  .section-title {
    flex-direction: column;
  }

  .forecast-list {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
