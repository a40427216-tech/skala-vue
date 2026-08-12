<script setup>
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <div class="unit-toggler">
    <span>
      날씨단위:
      <strong>{{ configStore.unit === 'celsius' ? '섭씨(℃)' : '화씨(℉)' }}</strong>
    </span>
    <!-- action 자체를 클릭 핸들러로 넘겨 클릭할 때만 실행되게 한다. -->
    <button class="toggle-btn" type="button" @click="configStore.toggleUnit">단위변경</button>
  </div>
</template>

<style scoped>
.unit-toggler {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.toggle-btn {
  padding: 6px 10px;
  color: #fff;
  background-color: #4b6584;
  border: 0;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

.toggle-btn:hover {
  background-color: #34495e;
}
</style>
