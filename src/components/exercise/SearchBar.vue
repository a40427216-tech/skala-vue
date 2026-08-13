<script setup>
defineEmits(['update-query'])

defineProps({
  currentQuery: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="search-inner">
    <h3>러닝 지역 찾기</h3>
    <!-- props를 직접 바꾸지 않고 입력값을 부모로 전달한다. -->
    <el-input :model-value="currentQuery" placeholder="서울, 수원, 부산, 울산, 롱이어비엔, 두바이 중 검색" size="large" clearable @update:model-value="$emit('update-query', $event)">
      <template #prepend>🏃 지역</template>
    </el-input>
    <p>
      선택한 러닝 지역:
      <el-tag v-if="currentQuery" type="primary" effect="light">{{ currentQuery }}</el-tag>
      <el-text v-else type="info">전체 도시</el-text>
    </p>
  </div>
</template>

<style scoped>
.search-inner h3 {
  margin-top: 0;
  color: #333;
}

.search-inner p {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 0;
}
</style>
