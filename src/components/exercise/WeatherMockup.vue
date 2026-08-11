<script setup>
import { ref } from 'vue'

// ref로 감싼 데이터가 바뀌면 Vue가 변경된 내용을 화면에 다시 그려 준다.
// 실제 API를 연결하기 전이므로 오늘은 가상의 날씨 데이터 3개를 사용한다.
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
])

// 검색창에 입력한 글자와 화면 아래 상태바 문구를 각각 저장한다.
const searchQuery = ref('')
const selectedCityInfo = ref('카드를 클릭하거나 검색해 보세요.')

// 템플릿에서 window.alert를 직접 부르지 않고 함수로 만들어 사용한다.
const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}
</script>

<template>
  <div class="dashboard-wrapper">
    <section class="search-box">
      <h3>도시 검색</h3>
      <!--
        v-model 대신 value와 input 이벤트를 나눠 사용한다.
        input 이벤트가 발생할 때마다 값을 저장하므로 한글 조합 중에도 바로 반영된다.
      -->
      <input
        type="text"
        :value="searchQuery"
        placeholder="검색할 도시 이름 입력"
        @input="(e) => (searchQuery = e.target.value)"
      />
      <p>
        검색 중인 도시: <strong>{{ searchQuery }}</strong>
      </p>
    </section>

    <section class="list-box">
      <h3>지역별 날씨 현황</h3>
      <!--
        weatherList의 데이터 개수만큼 카드를 반복해서 만든다.
        key에는 각 도시를 구별할 수 있는 고유한 id를 사용한다.
      -->
      <div
        v-for="item in weatherList"
        :key="item.id"
        class="weather-card"
        @click="selectedCityInfo = `${item.name}이 선택되었습니다.`"
      >
        <h4>{{ item.name }} ({{ item.status }})</h4>
        <p>현재 기온: {{ item.temp }}°C</p>

        <!-- 기온이 25도 이상인지에 따라 둘 중 하나의 배지만 표시한다. -->
        <span v-if="item.temp >= 25" class="badge hot">더움 (25도 이상)</span>
        <span v-else class="badge cool">선선함 (25도 미만)</span>

        <!-- stop은 버튼 클릭이 부모 카드의 클릭 이벤트까지 전달되는 것을 막는다. -->
        <button class="btn-detail" @click.stop="showDetail(item.name, item.status)">
          상세보기
        </button>
      </div>
    </section>

    <!-- 카드를 클릭하면 선택한 도시 안내 문구가 이곳에 표시된다. -->
    <div class="status-bar">
      {{ selectedCityInfo }}
    </div>
  </div>
</template>
