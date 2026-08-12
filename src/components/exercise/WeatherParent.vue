<script setup>
import { ref, computed, watch, watchEffect } from 'vue'
import BaseDashboardCard from './BaseDashboardCard.vue'
import SearchBar from './SearchBar.vue'
import WeatherCard from './WeatherCard.vue'

// 과제 2와 같은 원본 데이터이다. 여러 자식이 함께 쓰는 상태는 공통 부모가 관리한다.
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
])

const searchQuery = ref('')
const selectedCityInfo = ref('궁금한 도시를 검색하거나 카드를 선택해 보세요.')

// 검색 결과만 새로 계산하고 weatherList 원본 배열은 수정하지 않는다.
const filteredWeatherList = computed(() => {
  // 공백만 입력한 경우는 검색하지 않은 것으로 보고 전체 목록을 반환한다.
  const query = searchQuery.value.trim()

  if (!query) {
    return weatherList.value
  }

  // includes를 사용하므로 도시 이름의 일부만 입력해도 검색할 수 있다.
  return weatherList.value.filter((item) => item.name.includes(query))
})

// 카드 선택으로 상태바가 바뀔 때 이전 값과 새로운 값을 함께 확인한다.
watch(selectedCityInfo, (newInfo, oldInfo) => {
  console.log(`[watch] 상태바 변경: "${oldInfo}" → "${newInfo}"`)
})

// 함수 안에서 사용한 searchQuery를 자동으로 감시하며 화면 생성 시에도 한 번 실행된다.
watchEffect(() => {
  console.log(`[watchEffect] 현재 검색어: "${searchQuery.value}"`)
})

// WeatherCard가 올려보낸 도시 이름과 날씨 상태를 받아 알림창을 표시한다.
const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}
</script>

<template>
  <div class="dashboard-wrapper">
    <!-- 같은 박스 컴포넌트를 검색 영역과 목록 영역에 재사용한다. -->
    <BaseDashboardCard>
      <!-- 검색어는 props로 내리고, 자식이 emit한 새 값은 다시 부모 상태에 저장한다. -->
      <SearchBar :current-query="searchQuery" @update-query="(value) => (searchQuery = value)" />
    </BaseDashboardCard>

    <BaseDashboardCard>
      <h3>지역별 날씨 현황</h3>
      <!-- 필터링된 도시마다 카드 하나를 만들고 자식 이벤트는 부모가 처리한다. -->
      <WeatherCard
        v-for="item in filteredWeatherList"
        :key="item.id"
        :city-item="item"
        @select-card="(message) => (selectedCityInfo = message)"
        @click-detail="showDetail"
      />
      <!-- computed 결과가 빈 배열일 때만 검색 결과 안내 문구를 표시한다. -->
      <p v-if="filteredWeatherList.length === 0" class="empty-message">
        검색 결과와 일치하는 도시가 없습니다.
      </p>
    </BaseDashboardCard>

    <!-- 자식이 직접 수정하지 않고 select-card 이벤트로 전달한 결과이다. -->
    <div class="status-bar">{{ selectedCityInfo }}</div>
  </div>
</template>

<style scoped>
/* 부모가 직접 그리는 제목, 빈 결과, 상태바 디자인만 이곳에서 관리한다. */
.dashboard-wrapper {
  width: 600px;
  max-width: 100%;
  margin: 30px auto 0;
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

.status-bar {
  padding: 14px;
  color: white;
  background-color: #42b883;
  border-radius: 6px;
  text-align: center;
  font-weight: bold;
}
</style>
