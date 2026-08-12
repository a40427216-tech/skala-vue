<script setup>
import { useRoute, useRouter } from 'vue-router'

// 현재 활성화된 URL의 정보를 가져온다.
const route = useRoute()

// JavaScript 코드에서 페이지를 이동하기 위해 사용한다.
const router = useRouter()

// /weather/:cityId 부분의 값을 가져온다.
const cityId = route.params.cityId

const goHome = () => {
  router.push('/')
}

const goBack = () => {
  router.go(-1)
}
</script>

<template>
  <div>
    <h2>도시 상세 페이지</h2>

    <p>
      전달받은 도시 ID:
      <strong>{{ cityId }}</strong>
    </p>

    <!-- router.push를 이용한 프로그래밍 방식 이동 -->
    <button @click="goHome">홈으로 이동</button>

    <button @click="goBack">이전 페이지</button>
  </div>
</template>
