<script setup>
import { computed } from 'vue'

const props = defineProps({
  checkedItems: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['update:checkedItems'])

const checklistItems = ['준비운동', '물 또는 스포츠음료', '러닝화', '날씨에 맞는 복장', '휴대폰·야간 조명']

const progress = computed(() => Math.round((props.checkedItems.length / checklistItems.length) * 100))
</script>

<template>
  <div class="checklist">
    <div class="checklist-header">
      <div>
        <h3>출발 전 준비 체크</h3>
        <el-text type="info">안전한 러닝을 위해 준비물을 확인하세요.</el-text>
      </div>
      <el-tag :type="progress === 100 ? 'success' : 'warning'"> {{ checkedItems.length }}/{{ checklistItems.length }} 완료 </el-tag>
    </div>

    <el-checkbox-group :model-value="checkedItems" class="checklist-items" @update:model-value="emit('update:checkedItems', $event)">
      <el-checkbox v-for="item in checklistItems" :key="item" :value="item">
        {{ item }}
      </el-checkbox>
    </el-checkbox-group>

    <el-progress :percentage="progress" :status="progress === 100 ? 'success' : undefined" />
  </div>
</template>

<style scoped>
.checklist-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

h3 {
  margin: 0 0 4px;
}

.checklist-items {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin: 18px 0;
}

@media (max-width: 520px) {
  .checklist-items {
    grid-template-columns: 1fr;
  }
}
</style>
