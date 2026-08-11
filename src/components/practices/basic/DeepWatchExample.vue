<script setup>
import { ref, reactive, watch } from 'vue'

// ref 안에 객체를 저장한 경우
const student = ref({
  name: '김진형',
  age: 24,
})

const deepLog = ref('아직 변경 없음')
const ageLog = ref('아직 변경 없음')

// 객체 내부 전체 변경을 감시하려면 deep: true를 사용한다.
watch(
  student,
  (newValue) => {
    deepLog.value = `객체 변경 감지 → ${newValue.name}, ${newValue.age}세`
  },
  { deep: true },
)

// 특정 속성만 감시하면 이전 값과 새 값을 정확히 비교할 수 있다.
watch(
  () => student.value.age,
  (newAge, oldAge) => {
    ageLog.value = `나이 변경: ${oldAge}세 → ${newAge}세`
  },
)

// reactive 객체도 실습해 본다.
const product = reactive({
  productName: '노트북',
  price: 1000,
})

const priceLog = ref('가격 변경 없음')

// reactive 객체의 특정 속성만 감시
watch(
  () => product.price,
  (newPrice, oldPrice) => {
    priceLog.value = `가격 변경: ${oldPrice}원 → ${newPrice}원`
  },
)
</script>

<template>
  <div class="practice-section">
    <h2>객체 데이터 watch 실습</h2>

    <h3>1) ref 객체 감시</h3>

    <p>이름: {{ student.name }} / 나이: {{ student.age }}세</p>

    <button @click="student.name = '이순신'">이름 변경</button>

    <button @click="student.age++">나이 증가</button>

    <p>전체 객체 감시: {{ deepLog }}</p>
    <p>나이만 감시: {{ ageLog }}</p>

    <hr />

    <h3>2) reactive 객체 특정 속성 감시</h3>

    <p>상품: {{ product.productName }} / 가격: {{ product.price }}원</p>

    <button @click="product.price += 500">가격 500원 증가</button>

    <p>{{ priceLog }}</p>
  </div>
</template>
