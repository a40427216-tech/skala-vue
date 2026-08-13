<script setup>
import { ref } from 'vue'

// API 연동 전 단계에서 사용할 임시 날씨 데이터
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
])

const searchQuery = ref('')
const selectedCityInfo = ref('카드를 클릭하거나 검색해 보세요.')
const selectedCount = ref(0)

const selectCity = (cityName) => {
  selectedCityInfo.value = `${cityName}이 선택되었습니다.`
  selectedCount.value++
}

const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}
</script>

<template>
  <div class="dashboard-wrapper">
    <section class="search-box">
      <h3>도시 검색</h3>
      <!-- 한글 입력이 조합 중일 때도 바로 반영되도록 input 이벤트를 사용했다. -->
      <input type="text" :value="searchQuery" placeholder="검색할 도시 이름 입력" @input="(e) => (searchQuery = e.target.value)" />
      <p>
        검색 중인 도시: <strong>{{ searchQuery }}</strong>
      </p>
    </section>

    <section class="list-box">
      <h3>지역별 날씨 현황</h3>
      <div v-for="item in weatherList" :key="item.id" class="weather-card" @click="selectCity(item.name)">
        <h4>{{ item.name }} ({{ item.status }})</h4>
        <p>현재 기온: {{ item.temp }}°C</p>

        <span v-if="item.temp >= 25" class="badge hot">더움 (25도 이상)</span>
        <span v-else class="badge cool">선선함 (25도 미만)</span>

        <!-- 상세보기 버튼 클릭이 카드 선택으로 이어지지 않게 한다. -->
        <button class="btn-detail" @click.stop="showDetail(item.name, item.status)">상세보기</button>
      </div>
    </section>

    <div class="status-bar">{{ selectedCityInfo }} · 선택 횟수 {{ selectedCount }}회</div>
  </div>
</template>
