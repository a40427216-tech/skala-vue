<script setup>
import { computed } from 'vue'
import { useConfigStore } from '@/stores/configStore'

const props = defineProps({
  cityItem: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['select-card', 'click-detail'])
const configStore = useConfigStore()

const isFavorite = computed(() => configStore.favoriteCities.some((city) => city.id === props.cityItem.id))

const handleFavorite = () => {
  configStore.toggleFavoriteCity({ id: props.cityItem.id, name: props.cityItem.name })
}

// 화면에 보여줄 온도
const displayTemp = computed(() => {
  const celsius = props.cityItem.temp
  return configStore.unit === 'fahrenheit' ? Math.round((celsius * 9) / 5 + 32) : celsius
})

// 날씨로 러닝 점수 계산
const runningScore = computed(() => {
  let score = 100

  if (props.cityItem.temp < 5) score -= 35
  else if (props.cityItem.temp < 10 || props.cityItem.temp > 25) score -= 15

  if (props.cityItem.humidity >= 80) score -= 20
  else if (props.cityItem.humidity >= 65) score -= 10

  if (props.cityItem.wind >= 10) score -= 25
  else if (props.cityItem.wind >= 6) score -= 10

  if (['Rain', 'Drizzle', 'Snow'].includes(props.cityItem.weatherMain)) score -= 25
  if (props.cityItem.weatherMain === 'Thunderstorm') score -= 50

  // 선택한 러닝 목표도 점수에 반영
  if (configStore.runningGoal === 'record') score -= 10
  if (configStore.runningGoal === 'long' && props.cityItem.humidity >= 65) score -= 5
  if (configStore.runningGoal === 'recovery') score += 5

  // 폭염 점수 제한
  if (props.cityItem.temp >= 35) score = Math.min(score, 25)
  else if (props.cityItem.temp >= 30) score = Math.min(score, 45)

  return Math.min(Math.max(score, 0), 100)
})

const runningCondition = computed(() => {
  if (props.cityItem.temp >= 35) return { label: '야외 러닝 금지', type: 'danger' }
  if (props.cityItem.temp >= 30) return { label: '실내 러닝 추천', type: 'danger' }
  if (runningScore.value >= 80) return { label: '달리기 좋아요', type: 'success' }
  if (runningScore.value >= 55) return { label: '가볍게 달려요', type: 'warning' }
  return { label: '실내 운동 추천', type: 'danger' }
})

const progressStatus = computed(() => {
  if (runningScore.value >= 80) return 'success'
  if (runningScore.value < 55) return 'exception'
  return 'warning'
})

// 평소 페이스 기준으로 안내
const paceGuide = computed(() => {
  if (props.cityItem.temp >= 35) return '야외 대신 실내 러닝'
  if (props.cityItem.temp >= 30) return '짧은 실내 회복 러닝'
  if (configStore.runningGoal === 'recovery') return '편안한 회복 페이스'
  if (configStore.runningGoal === 'record' && runningScore.value >= 80) return '목표 기록 페이스 도전'
  if (configStore.runningGoal === 'long' && runningScore.value >= 80) return 'LSD 페이스 유지'
  if (runningScore.value >= 85) return '평소 페이스 유지'
  if (runningScore.value >= 70) return '평소보다 5~10초/km 천천히'
  if (runningScore.value >= 55) return '평소보다 15~30초/km 천천히'
  return '기록 주행보다 회복 러닝 추천'
})

const hydrationGuide = computed(() => {
  if (props.cityItem.temp >= 25 || props.cityItem.humidity >= 75) return '수분 자주 보충'
  if (props.cityItem.temp <= 5) return '출발 전 미지근한 물'
  return '출발 전 수분 보충'
})
</script>

<template>
  <el-card class="weather-card" shadow="hover" @click="emit('select-card', `${cityItem.name}의 러닝 적합도는 ${runningScore}점입니다.`)">
    <div class="weather-card-header">
      <div>
        <div class="city-title">
          <h4>{{ cityItem.name }}</h4>
          <el-button
            :type="isFavorite ? 'warning' : 'default'"
            :plain="!isFavorite"
            size="small"
            :aria-label="isFavorite ? `${cityItem.name} 즐겨찾기 해제` : `${cityItem.name} 즐겨찾기 추가`"
            @click.stop="handleFavorite"
          >
            {{ isFavorite ? '★ 즐겨찾기' : '☆ 즐겨찾기' }}
          </el-button>
        </div>
        <el-text type="info">{{ cityItem.status }}</el-text>
      </div>
      <div class="temperature-area">
        <strong class="temperature">{{ displayTemp }}{{ configStore.unitSymbol }}</strong>
        <el-tag :type="runningCondition.type" effect="dark">{{ runningCondition.label }}</el-tag>
      </div>
    </div>

    <div v-if="cityItem.humidity !== undefined && cityItem.wind !== undefined" class="weather-details">
      <el-text>습도 {{ cityItem.humidity }}%</el-text>
      <el-text>바람 {{ cityItem.wind }}m/s</el-text>
    </div>

    <div class="score-area">
      <span>러닝 적합도</span>
      <el-progress :percentage="runningScore" :status="progressStatus" />
    </div>

    <div class="running-summary">
      <div>
        <span>추천 페이스</span>
        <strong>{{ paceGuide }}</strong>
      </div>
      <div>
        <span>수분 가이드</span>
        <strong>{{ hydrationGuide }}</strong>
      </div>
    </div>

    <div class="weather-card-footer">
      <el-tag :type="cityItem.temp >= 25 ? 'danger' : 'primary'" effect="plain">
        {{ cityItem.temp >= 25 ? '수분 보충 필수' : '쾌적한 기온' }}
      </el-tag>

      <el-button type="primary" plain @click.stop="emit('click-detail')">상세보기</el-button>
    </div>
  </el-card>
</template>

<style scoped>
.weather-card {
  margin-bottom: 10px;
  cursor: pointer;
}

.weather-card h4 {
  margin: 0 0 4px;
  color: #222;
  font-size: 18px;
}

.city-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.weather-card-header,
.weather-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.weather-card-footer {
  margin-top: 18px;
}

.temperature-area {
  display: flex;
  align-items: flex-end;
  flex-direction: column;
  gap: 6px;
}

.temperature {
  color: var(--el-color-primary);
  font-size: 26px;
}

.weather-details {
  display: flex;
  gap: 16px;
  margin-top: 14px;
}

.score-area {
  margin-top: 18px;
}

.score-area > span {
  display: block;
  margin-bottom: 6px;
  color: #606266;
  font-size: 13px;
  font-weight: 700;
}

.running-summary {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin-top: 16px;
}

.running-summary > div {
  padding: 10px;
  background: #f5f7fa;
  border-radius: 6px;
}

.running-summary span,
.running-summary strong {
  display: block;
}

.running-summary span {
  color: #909399;
  font-size: 12px;
}

.running-summary strong {
  margin-top: 3px;
  color: #303133;
  font-size: 13px;
}

@media (max-width: 480px) {
  .running-summary {
    grid-template-columns: 1fr;
  }
}
</style>
