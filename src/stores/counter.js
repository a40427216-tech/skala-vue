import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// 여러 컴포넌트에서 함께 사용할 수 있는 Counter Store
export const useCounterStore = defineStore('counter', () => {
  // state
  // Store가 관리하는 원본 반응형 데이터이다.
  const count = ref(0)

  // getter
  // count가 변경되면 자동으로 다시 계산되는 값이다.
  const doubleCount = computed(() => count.value * 2)

  // action
  // 상태를 변경하는 동작은 함수로 만들어 관리한다.
  const increment = () => {
    count.value++
  }

  // PDF 기본 예제에서 조금 응용하여
  // 초기 상태로 되돌리는 기능을 추가했다.
  const reset = () => {
    count.value = 0
  }

  // 외부 컴포넌트에서 사용할 데이터와 함수를 공개한다.
  return {
    count,
    doubleCount,
    increment,
    reset,
  }
})
