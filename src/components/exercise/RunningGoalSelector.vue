<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
})

defineEmits(['update:modelValue'])

const goalOptions = [
  { value: 'jogging', label: '가벼운 조깅', description: '편안하게 대화할 수 있는 강도' },
  { value: 'long', label: '장거리 러닝', description: '체력 안배와 수분 보충이 중요한 러닝' },
  { value: 'record', label: '기록 훈련', description: '날씨 영향을 크게 받는 고강도 러닝' },
  { value: 'recovery', label: '회복 러닝', description: '몸의 회복을 위한 낮은 강도의 러닝' },
]
</script>

<template>
  <div class="goal-selector">
    <div>
      <h3>오늘의 러닝 목표</h3>
      <el-text type="info">목표에 따라 적합도와 페이스 안내가 달라집니다.</el-text>
    </div>
    <el-select :model-value="modelValue" placeholder="러닝 목표 선택" size="large" @update:model-value="$emit('update:modelValue', $event)">
      <el-option v-for="goal in goalOptions" :key="goal.value" :label="goal.label" :value="goal.value">
        <div class="goal-option">
          <strong>{{ goal.label }}</strong>
          <span>{{ goal.description }}</span>
        </div>
      </el-option>
    </el-select>
  </div>
</template>

<style scoped>
.goal-selector {
  display: grid;
  grid-template-columns: 1fr 220px;
  align-items: center;
  gap: 20px;
}

h3 {
  margin: 0 0 4px;
}

.goal-option {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

.goal-option span {
  color: #909399;
  font-size: 12px;
}

@media (max-width: 520px) {
  .goal-selector {
    grid-template-columns: 1fr;
  }
}
</style>
