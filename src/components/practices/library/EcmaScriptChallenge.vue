<script setup>
import { ref } from 'vue'

const result1 = ref('')
const result2 = ref('')
const result3 = ref('')

// Code Challenge 1: includes, 구조 분해 할당, 템플릿 리터럴
const runTask1 = () => {
  const members = ['김수원', '이서울', '박부산', '최대전']
  const rawData = { id: 101, grade: 'VIP', details: { score: 95 } }

  const memberContainsPark = members.includes('박부산')
  const {
    grade,
    details: { score },
  } = rawData

  result1.value = `부산 포함 여부: ${memberContainsPark} / 등급: ${grade} / 점수: ${score}점`
}

// Code Challenge 2: Spread, Optional Chaining, Nullish Coalescing
const runTask2 = () => {
  const currentCart = ['Apple', 'Banana']
  const newProduct = { name: 'Orange', stock: 0, preview: null }

  const updatedCart = [...currentCart, newProduct.name]
  const imgStatus = newProduct?.preview ?? '이미지 준비중'
  const finalStock = newProduct.stock ?? 10

  result2.value = `카트: ${updatedCart.join(', ')} / 이미지: ${imgStatus} / 수량: ${finalStock}개`
}

// Code Challenge 3: Promise를 반환하는 가상의 백엔드 API
const fetchUserId = () => new Promise((resolve) => setTimeout(() => resolve({ uid: 777 }), 400))
const fetchUserProfile = (uid) => new Promise((resolve) => setTimeout(() => resolve({ uid, nick: 'Graves' }), 400))

const runTask3 = async () => {
  result3.value = '⏳ 데이터 동기화 중...'

  try {
    const { uid } = await fetchUserId()
    const { nick } = await fetchUserProfile(uid)
    result3.value = `동기화 성공: ${nick}님 환영합니다.`
  } catch (error) {
    console.error('비동기 연쇄 통신 실패:', error)
    result3.value = '통신 실패'
  }
}
</script>

<template>
  <div class="quiz-container">
    <el-card class="quiz-card" shadow="hover">
      <template #header><strong>실습 1. 데이터 추출 및 포맷팅</strong></template>
      <el-button type="primary" @click="runTask1">실습 1 가동</el-button>
      <div class="console">결과창 1: {{ result1 }}</div>
    </el-card>

    <el-card class="quiz-card" shadow="hover">
      <template #header><strong>실습 2. 불변성 복사 및 데이터 방어</strong></template>
      <el-button type="success" @click="runTask2">실습 2 가동</el-button>
      <div class="console">결과창 2: {{ result2 }}</div>
    </el-card>

    <el-card class="quiz-card" shadow="hover">
      <template #header><strong>실습 3. 비동기 연쇄 파이프라인 (Async/Await)</strong></template>
      <el-button type="warning" @click="runTask3">실습 3 가동</el-button>
      <div class="console">결과창 3: {{ result3 }}</div>
    </el-card>
  </div>
</template>

<style scoped>
.quiz-container {
  display: grid;
  gap: 16px;
}

.console {
  min-height: 48px;
  margin-top: 14px;
  padding: 12px;
  color: #d1fae5;
  background: #1f2937;
  border-radius: 6px;
  font-family: monospace;
}
</style>
