import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

// 서로 부모·자식이 아닌 토글러, 카드, 상세 화면이 같은 단위 설정을 공유한다.
export const useConfigStore = defineStore('config', () => {
  // state: 계산하기 쉬운 영문 식별자를 저장하고 화면용 문구는 getter에서 만든다.
  const unit = ref('celsius')

  // getter: 단위가 바뀔 때 모든 화면의 기호도 함께 반응한다.
  const unitSymbol = computed(() => (unit.value === 'celsius' ? '℃' : '℉'))

  // action: 허용된 두 값 사이에서만 상태가 바뀌도록 변경 로직을 한곳에 둔다.
  function toggleUnit() {
    unit.value = unit.value === 'celsius' ? 'fahrenheit' : 'celsius'
  }

  return { unit, unitSymbol, toggleUnit }
})
