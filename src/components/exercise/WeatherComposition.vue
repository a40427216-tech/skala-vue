<script setup>
import { ref, computed, watch, watchEffect } from 'vue'

// 과제 1의 원본 데이터는 그대로 두고, computed가 만든 결과만 화면에 사용한다.
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
])

const searchQuery = ref('')
const selectedCityInfo = ref('궁금한 도시를 검색하거나 카드를 선택해 보세요.')

// 검색어가 바뀔 때만 다시 계산되고 weatherList 원본은 수정하지 않는다.
const filteredWeatherList = computed(() => {
  // 앞뒤 공백만 입력한 경우에는 검색하지 않은 것으로 처리한다.
  const query = searchQuery.value.trim()

  if (!query) {
    return weatherList.value
  }

  // includes를 사용해서 도시 이름의 일부만 입력해도 찾을 수 있게 했다.
  return weatherList.value.filter((item) => item.name.includes(query))
})

// 감시 대상을 직접 지정하므로 선택 전후의 값을 함께 확인할 수 있다.
watch(selectedCityInfo, (newInfo, oldInfo) => {
  console.log(`[watch] 상태바 변경: "${oldInfo}" → "${newInfo}"`)
})

// 함수 안에서 사용한 searchQuery를 Vue가 자동으로 찾아서 감시한다.
// watch와 달리 화면이 처음 만들어질 때도 한 번 실행된다.
watchEffect(() => {
  console.log(`[watchEffect] 현재 검색어: "${searchQuery.value}"`)
})

const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}

// 검색어를 한 번에 지울 수 있도록 직접 추가한 기능이다.
const clearSearch = () => {
  searchQuery.value = ''
}
</script>

<template>
  <div class="dashboard-wrapper composition-dashboard">
    <section class="search-box">
      <h3>도시 실시간 검색</h3>
      <div class="search-input-row">
        <!-- 한글 조합 중에도 검색 결과가 바로 바뀌도록 input 이벤트를 직접 받는다. -->
        <input
          type="text"
          :value="searchQuery"
          placeholder="서울, 수원, 부산 중 검색"
          @input="(e) => (searchQuery = e.target.value)"
        />
        <button v-if="searchQuery" class="btn-clear" @click="clearSearch">초기화</button>
      </div>

      <p>
        검색어: <strong>{{ searchQuery || '전체 도시' }}</strong>
      </p>
      <!-- 검색 결과 개수를 바로 알 수 있도록 직접 추가한 표시이다. -->
      <p class="result-count">현재 {{ filteredWeatherList.length }}개 도시가 검색되었습니다.</p>
    </section>

    <section class="list-box">
      <h3>검색된 날씨 현황</h3>

      <!-- computed가 계산한 배열만 반복하므로 검색할 때 원본 배열은 그대로 유지된다. -->
      <div
        v-for="item in filteredWeatherList"
        :key="item.id"
        class="weather-card"
        @click="selectedCityInfo = `${item.name}이 선택되었습니다.`"
      >
        <h4>{{ item.name }} ({{ item.status }})</h4>
        <p>현재 기온: {{ item.temp }}°C</p>

        <span v-if="item.temp >= 25" class="badge hot">더움 (25도 이상)</span>
        <span v-else class="badge cool">선선함 (25도 미만)</span>

        <!-- 상세보기 클릭이 카드 선택으로 이어지지 않도록 이벤트 전파를 막는다. -->
        <button class="btn-detail" @click.stop="showDetail(item.name, item.status)">
          상세보기
        </button>
      </div>

      <!-- computed 결과가 빈 배열일 때만 이 안내를 보여 준다. -->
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
