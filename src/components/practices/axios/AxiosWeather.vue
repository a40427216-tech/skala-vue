<script setup>
import { ref } from 'vue'
import axios from 'axios'

const cityInput = ref('Ulsan')
const weatherData = ref(null)
const isLoading = ref(false)
const errorMessage = ref('')
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

const handleFetchWeather = async () => {
  const city = cityInput.value.trim()

  if (!city) {
    errorMessage.value = '도시 이름을 입력해주세요.'
    return
  }

  if (!API_KEY) {
    errorMessage.value = '.env 파일에 OpenWeather API 키를 등록해주세요.'
    return
  }

  isLoading.value = true
  errorMessage.value = ''
  weatherData.value = null

  try {
    const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
        lang: 'kr',
      },
    })

    weatherData.value = response.data

    console.log('Axios 응답 전체:', response)
    console.log('실제 날씨 데이터:', response.data)
  } catch (error) {
    console.error('날씨 조회 실패:', error)

    if (error.response?.status === 401) {
      errorMessage.value = 'API 키가 올바르지 않거나 아직 활성화되지 않았습니다.'
    } else if (error.response?.status === 404) {
      errorMessage.value = '해당 도시를 찾을 수 없습니다.'
    } else {
      errorMessage.value = '날씨 데이터를 가져오는 중 오류가 발생했습니다.'
    }
  } finally {
    isLoading.value = false
  }
}

const handleKeydown = (event) => {
  if (event.key === 'Enter') {
    handleFetchWeather()
  }
}
</script>

<template>
  <section class="weather-section">
    <h2>Axios 실시간 날씨 조회</h2>

    <p class="description">도시 이름을 입력하면 OpenWeather API에서 현재 날씨를 가져옵니다.</p>

    <div class="search-box">
      <input v-model="cityInput" type="text" placeholder="예: Ulsan, Seoul, Busan" @keydown="handleKeydown" />

      <button type="button" :disabled="isLoading" @click="handleFetchWeather">
        {{ isLoading ? '데이터 로딩 중...' : '날씨 조회' }}
      </button>
    </div>

    <p v-if="errorMessage" class="error-message">
      {{ errorMessage }}
    </p>

    <div v-if="weatherData" class="weather-card">
      <div class="weather-title">
        <img :src="`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`" :alt="weatherData.weather[0].description" />

        <div>
          <h3>{{ weatherData.name }}</h3>
          <p>{{ weatherData.weather[0].description }}</p>
        </div>
      </div>

      <div class="weather-grid">
        <div class="weather-item">
          <span>현재 기온</span>
          <strong>{{ weatherData.main.temp }}℃</strong>
        </div>

        <div class="weather-item">
          <span>체감 온도</span>
          <strong>{{ weatherData.main.feels_like }}℃</strong>
        </div>

        <div class="weather-item">
          <span>습도</span>
          <strong>{{ weatherData.main.humidity }}%</strong>
        </div>

        <div class="weather-item">
          <span>풍속</span>
          <strong>{{ weatherData.wind.speed }}m/s</strong>
        </div>

        <div class="weather-item">
          <span>최저 기온</span>
          <strong>{{ weatherData.main.temp_min }}℃</strong>
        </div>

        <div class="weather-item">
          <span>최고 기온</span>
          <strong>{{ weatherData.main.temp_max }}℃</strong>
        </div>
      </div>
    </div>

    <p v-else-if="!isLoading && !errorMessage" class="empty-message">아직 가져온 날씨 데이터가 없습니다.</p>
  </section>
</template>

<style scoped>
.weather-section {
  max-width: 700px;
  margin: 30px auto;
  padding: 30px;
  border-radius: 18px;
  background: #f4f8ff;
  box-shadow: 0 8px 24px rgb(0 0 0 / 8%);
}

.weather-section h2 {
  margin-top: 0;
  color: #1d3557;
}

.description {
  color: #64748b;
}

.search-box {
  display: flex;
  gap: 10px;
  margin: 24px 0;
}

.search-box input {
  flex: 1;
  padding: 12px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font-size: 16px;
}

.search-box button {
  padding: 12px 18px;
  border: none;
  border-radius: 10px;
  background: #2563eb;
  color: white;
  font-weight: 700;
  cursor: pointer;
}

.search-box button:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}

.weather-card {
  padding: 24px;
  border-radius: 16px;
  background: white;
}

.weather-title {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.weather-title img {
  width: 90px;
  height: 90px;
}

.weather-title h3 {
  margin: 0 0 5px;
  font-size: 26px;
}

.weather-title p {
  margin: 0;
  color: #64748b;
}

.weather-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.weather-item {
  display: flex;
  justify-content: space-between;
  padding: 14px;
  border-radius: 10px;
  background: #eff6ff;
}

.error-message {
  padding: 12px;
  border-radius: 8px;
  background: #fee2e2;
  color: #b91c1c;
}

.empty-message {
  color: #64748b;
  text-align: center;
}

@media (max-width: 600px) {
  .search-box {
    flex-direction: column;
  }

  .weather-grid {
    grid-template-columns: 1fr;
  }
}
</style>
