<script setup>
const currentApiUrl = import.meta.env.VITE_API_URL ?? '기본 개발 환경'
const currentMode = import.meta.env.VITE_APP_MODE ?? import.meta.env.MODE

console.log('현재 주입된 API 서버 주소:', currentApiUrl)
</script>

<template>
  <el-card shadow="hover">
    <template #header><strong>Vite 환경 변수 확인</strong></template>
    <el-descriptions :column="1" border>
      <el-descriptions-item label="현재 빌드 모드">{{ currentMode }}</el-descriptions-item>
      <el-descriptions-item label="API 엔드포인트">{{ currentApiUrl }}</el-descriptions-item>
    </el-descriptions>
  </el-card>
</template>
