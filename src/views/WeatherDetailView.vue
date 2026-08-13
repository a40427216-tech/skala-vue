<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'
import axios from 'axios'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()

const cityMapping = {
  city_01: { query: 'Seoul', displayName: '대한민국 서울특별시' },
  city_02: { query: 'Suwon', displayName: '경기도 수원시' },
  city_03: { query: 'Busan', displayName: '부산광역시' },
  city_04: { query: 'Ulsan,KR', displayName: '울산광역시' },
  city_07: { query: 'Longyearbyen,SJ', displayName: '노르웨이 스발바르 롱이어비엔' },
  city_08: { query: 'Dubai,AE', displayName: '아랍에미리트 두바이' },
}

const cityData = ref(null)
const isLoading = ref(false)
const errorMessage = ref('')

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

onMounted(async () => {
  const targetCity = cityMapping[route.params.cityId]

  if (!targetCity) {
    errorMessage.value = '해당 도시의 정보를 찾을 수 없습니다.'
    return
  }

  configStore.addRecentCity({ id: route.params.cityId, name: targetCity.displayName })
  isLoading.value = true

  try {
    if (!API_KEY) {
      throw new Error('OpenWeatherMap API 키가 설정되지 않았습니다.')
    }

    const response = await axios.get(BASE_URL, {
      params: {
        q: targetCity.query,
        appid: API_KEY,
        units: 'metric',
        lang: 'kr',
      },
    })
    const raw = response.data

    cityData.value = {
      name: targetCity.displayName,
      temp: raw.main.temp,
      status: raw.weather[0].description,
      weatherMain: raw.weather[0].main,
      humidity: raw.main.humidity,
      wind: raw.wind.speed,
    }
  } catch (error) {
    errorMessage.value = '상세 날씨 정보를 불러오지 못했습니다.'
    console.error('상세 날씨 API 연동 실패:', error)
  } finally {
    isLoading.value = false
  }
})

const displayTemp = computed(() => {
  if (!cityData.value) return 0

  const celsius = cityData.value.temp
  return configStore.unit === 'fahrenheit' ? Math.round((celsius * 9) / 5 + 32) : celsius
})

const runningScore = computed(() => {
  if (!cityData.value) return 0

  let score = 100
  const { temp, humidity, wind, weatherMain } = cityData.value

  if (temp < 5) score -= 35
  else if (temp < 10 || temp > 25) score -= 15
  if (humidity >= 80) score -= 20
  else if (humidity >= 65) score -= 10
  if (wind >= 10) score -= 25
  else if (wind >= 6) score -= 10
  if (['Rain', 'Drizzle', 'Snow'].includes(weatherMain)) score -= 25
  if (weatherMain === 'Thunderstorm') score -= 50

  if (configStore.runningGoal === 'record') score -= 10
  if (configStore.runningGoal === 'long' && humidity >= 65) score -= 5
  if (configStore.runningGoal === 'recovery') score += 5

  if (temp >= 35) score = Math.min(score, 25)
  else if (temp >= 30) score = Math.min(score, 45)

  return Math.min(Math.max(score, 0), 100)
})

const runningAdvice = computed(() => {
  if (cityData.value?.temp >= 35) return '폭염 위험이 매우 큽니다. 야외 러닝을 피하고 냉방되는 실내에서 운동하세요.'
  if (cityData.value?.temp >= 30) return '온열질환 위험이 있습니다. 야외 기록 주행 대신 짧은 실내 러닝을 추천합니다.'
  if (runningScore.value >= 80) return '야외 러닝하기 좋은 날씨입니다. 가볍게 몸을 풀고 출발하세요!'
  if (runningScore.value >= 55) return '무리하지 말고 짧은 코스로 가볍게 달려보세요.'
  return '오늘은 안전을 위해 실내 러닝이나 스트레칭을 추천합니다.'
})

const adviceType = computed(() => {
  if (runningScore.value >= 80) return 'success'
  if (runningScore.value >= 55) return 'warning'
  return 'error'
})

const paceGuide = computed(() => {
  if (cityData.value?.temp >= 35) return '야외 주행 금지: 냉방되는 실내에서 낮은 강도로 운동하세요.'
  if (cityData.value?.temp >= 30) return '야외 주행 대신 짧은 실내 회복 페이스를 권장합니다.'
  if (configStore.runningGoal === 'recovery') return '대화가 가능한 편안한 회복 페이스로 달리세요.'
  if (configStore.runningGoal === 'record' && runningScore.value >= 80) {
    return '워밍업 후 목표 기록 페이스에 도전해도 좋아요.'
  }
  if (configStore.runningGoal === 'long' && runningScore.value >= 80) {
    return '호흡이 편안한 LSD 페이스를 일정하게 유지하세요.'
  }
  if (runningScore.value >= 85) return '평소 훈련 페이스를 유지해도 좋아요.'
  if (runningScore.value >= 70) return '평소보다 5~10초/km 천천히 시작하세요.'
  if (runningScore.value >= 55) return '평소보다 15~30초/km 낮추고 짧게 달리세요.'
  return '기록 주행은 피하고 실내 회복 러닝을 추천합니다.'
})

const hydrationGuide = computed(() => {
  if (!cityData.value) return ''
  if (cityData.value.temp >= 25 || cityData.value.humidity >= 75) {
    return '출발 전 물을 마시고 장거리 러닝 시 물을 휴대하세요.'
  }
  if (cityData.value.temp <= 5) return '추운 날에도 수분은 필요합니다. 출발 전 물을 조금 마시세요.'
  return '출발 전에 가볍게 수분을 보충하세요.'
})

const outfitGuide = computed(() => {
  if (!cityData.value) return ''
  if (cityData.value.temp >= 25) return '통풍이 잘되는 반팔과 반바지'
  if (cityData.value.temp >= 15) return '얇은 기능성 상의와 반바지'
  if (cityData.value.temp >= 5) return '긴팔 기능성 상의와 얇은 러닝 재킷'
  return '보온 레이어, 장갑과 귀마개'
})

const safetyGuide = computed(() => {
  if (!cityData.value) return ''
  if (cityData.value.temp >= 35) return '폭염으로 인한 열탈진·열사병 위험이 있어 야외 러닝을 금지합니다.'
  if (cityData.value.temp >= 30) return '온열질환 위험이 있으므로 야외 러닝을 피하고 실내 운동을 선택하세요.'
  if (cityData.value.weatherMain === 'Thunderstorm') return '낙뢰 위험이 있으므로 야외 러닝을 피하세요.'
  if (['Rain', 'Drizzle', 'Snow'].includes(cityData.value.weatherMain)) {
    return '노면이 미끄러울 수 있으니 보폭을 줄이고 속도를 낮추세요.'
  }
  if (cityData.value.wind >= 8) return '강한 맞바람 구간에서는 페이스보다 체감 강도를 기준으로 달리세요.'
  if (cityData.value.humidity >= 75) return '습도가 높아 체감 강도가 커질 수 있으니 휴식을 자주 가지세요.'
  return '준비운동 후 몸 상태에 맞춰 편안하게 달리세요.'
})
</script>

<template>
  <el-card v-loading="isLoading" element-loading-text="상세 날씨 정보를 불러오는 중입니다..." class="detail-container" shadow="hover">
    <template #header>
      <strong>러닝 컨디션 상세 정보</strong>
    </template>

    <el-descriptions v-if="cityData" :title="cityData.name" :column="1" border>
      <el-descriptions-item label="실시간 기온">
        <el-tag type="primary" size="large">{{ displayTemp }}{{ configStore.unitSymbol }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="기상 현황">{{ cityData.status }}</el-descriptions-item>
      <el-descriptions-item label="대기 습도">{{ cityData.humidity }}%</el-descriptions-item>
      <el-descriptions-item label="현재 풍속">{{ cityData.wind }}m/s</el-descriptions-item>
      <el-descriptions-item label="러닝 적합도">
        <el-progress :percentage="runningScore" :status="runningScore >= 80 ? 'success' : runningScore < 55 ? 'exception' : 'warning'" />
      </el-descriptions-item>
      <el-descriptions-item label="추천 페이스">{{ paceGuide }}</el-descriptions-item>
      <el-descriptions-item label="수분 보충">{{ hydrationGuide }}</el-descriptions-item>
      <el-descriptions-item label="추천 복장">{{ outfitGuide }}</el-descriptions-item>
      <el-descriptions-item label="안전 주의">{{ safetyGuide }}</el-descriptions-item>
    </el-descriptions>
    <el-alert v-if="cityData" :title="runningAdvice" :type="adviceType" show-icon :closable="false" class="running-advice" />
    <el-text v-if="cityData" class="guide-note" type="info" size="small"> 추천 내용은 일반적인 날씨 기준이며, 실제 러닝 시에는 개인의 체력과 컨디션을 우선하세요. </el-text>
    <el-alert v-else-if="!isLoading" :title="errorMessage || '해당 지역의 상세 데이터가 없습니다.'" type="error" show-icon :closable="false" />

    <el-button class="back-btn" type="primary" @click="router.push({ name: 'WeatherHome' })"> ← 메인 대시보드로 돌아가기 </el-button>
  </el-card>
</template>

<style scoped>
.detail-container {
  margin-top: 20px;
}

.back-btn {
  margin-top: 20px;
}

.running-advice {
  margin-top: 18px;
}

.guide-note {
  display: block;
  margin-top: 10px;
}
</style>
