<script setup>
import { computed } from 'vue'
import { useConfigStore } from '@/stores/configStore'

// 부모가 내려준 도시 한 개의 정보를 props로 받는다. 자식에서는 이 객체를 수정하지 않는다.
const props = defineProps({
  cityItem: {
    type: Object,
    required: true,
  },
})

// 자식은 상태를 직접 바꾸지 않고 카드 선택과 상세보기 동작을 이벤트로 부모에게 알린다.
const emit = defineEmits(['select-card', 'click-detail'])
const configStore = useConfigStore()

// 원본 데이터는 섭씨로 보존하고, 화면에 표시할 때만 현재 전역 설정에 맞춰 변환한다.
const displayTemp = computed(() => {
  const celsius = props.cityItem.temp
  return configStore.unit === 'fahrenheit' ? Math.round((celsius * 9) / 5 + 32) : celsius
})
</script>

<template>
  <!-- 카드의 빈 곳을 클릭하면 선택 문구를 부모의 상태바로 올려보낸다. -->
  <div class="weather-card" @click="emit('select-card', `${cityItem.name}이 선택되었습니다.`)">
    <h4>{{ cityItem.name }} ({{ cityItem.status }})</h4>
    <p>현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}</p>

    <!-- 단위를 바꾸어도 의미가 달라지지 않도록 배지는 원본 섭씨 값으로 판정한다. -->
    <span v-if="cityItem.temp >= 25" class="badge hot">더움</span>
    <span v-else class="badge cool">선선함</span>

    <!-- stop은 상세보기 클릭이 카드의 select-card 이벤트까지 번지는 것을 막는다. -->
    <button class="btn-detail" @click.stop="emit('click-detail', cityItem.name, cityItem.status)">
      상세보기
    </button>
  </div>
</template>

<style scoped>
/* 카드 디자인을 이 파일에 분리하고 scoped로 다른 과제의 같은 클래스와 격리한다. */
.weather-card {
  position: relative;
  margin-bottom: 10px;
  padding: 12px;
  background: #fff;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  cursor: pointer;
}

.weather-card h4 {
  margin: 0 0 8px;
  color: #222;
}

.weather-card p {
  margin: 0 0 12px;
}

.badge {
  display: inline-block;
  padding: 4px 8px;
  color: #fff;
  border-radius: 4px;
  font-size: 12px;
}

.hot {
  background-color: #ff7675;
}

.cool {
  background-color: #74b9ff;
}

.btn-detail {
  position: absolute;
  top: 15px;
  right: 12px;
  padding: 6px 10px;
  cursor: pointer;
}
</style>
