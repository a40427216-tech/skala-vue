<script setup>
import { ref, computed, watch, watchEffect } from 'vue'

const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
])

const searchQuery = ref('')
const selectedCityInfo = ref('궁금한 도시를 검색하거나 카드를 선택해 보세요.')
const searchChangeCount = ref(0)

const filteredWeatherList = computed(() => {
  const query = searchQuery.value.trim()

  if (!query) {
    return weatherList.value
  }

  return weatherList.value.filter((item) => item.name.includes(query))
})

const hasHotCity = computed(() => filteredWeatherList.value.some((item) => item.temp >= 25))

watch(selectedCityInfo, (newInfo, oldInfo) => {
  console.log(`[watch] 상태바 변경: "${oldInfo}" → "${newInfo}"`)
})

watchEffect(() => {
  console.log(`[watchEffect] 현재 검색어: "${searchQuery.value}"`)
})

watch(searchQuery, () => {
  searchChangeCount.value++
})

const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}

const clearSearch = () => {
  searchQuery.value = ''
}
</script>

<template>
  <div class="dashboard-wrapper composition-dashboard">
    <section class="search-box">
      <h3>도시 실시간 검색</h3>
      <div class="search-input-row">
        <!-- 한글 조합 중에도 검색 결과가 바로 바뀌도록 input 이벤트를 사용했다. -->
        <input type="text" :value="searchQuery" placeholder="서울, 수원, 부산 중 검색" @input="(e) => (searchQuery = e.target.value)" />
        <button v-if="searchQuery" class="btn-clear" @click="clearSearch">초기화</button>
      </div>

      <p>
        검색어: <strong>{{ searchQuery || '전체 도시' }}</strong>
      </p>
      <p class="result-count">현재 {{ filteredWeatherList.length }}개 도시가 검색되었습니다.</p>
      <p class="result-count">검색 변경 {{ searchChangeCount }}회 · 더운 도시 {{ hasHotCity ? '있음' : '없음' }}</p>
    </section>

    <section class="list-box">
      <h3>검색된 날씨 현황</h3>

      <div v-for="item in filteredWeatherList" :key="item.id" class="weather-card" @click="selectedCityInfo = `${item.name}이 선택되었습니다.`">
        <h4>{{ item.name }} ({{ item.status }})</h4>
        <p>현재 기온: {{ item.temp }}°C</p>

        <span v-if="item.temp >= 25" class="badge hot">더움 (25도 이상)</span>
        <span v-else class="badge cool">선선함 (25도 미만)</span>

        <button class="btn-detail" @click.stop="showDetail(item.name, item.status)">상세보기</button>
      </div>

      <div v-if="filteredWeatherList.length === 0" class="empty-result">
        <strong>검색 결과와 일치하는 도시가 없습니다.</strong>
        <p>서울, 수원, 부산 중에서 다시 검색해 주세요.</p>
      </div>
    </section>

    <div class="status-bar">
      {{ selectedCityInfo }}
    </div>
  </div>
</template>
