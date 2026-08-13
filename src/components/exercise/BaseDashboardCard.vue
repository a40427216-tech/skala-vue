<template>
  <el-card class="base-dashboard-card" shadow="hover">
    <!-- 검색 영역과 목록 영역에서 공통으로 쓰는 내용 자리 -->
    <slot></slot>
  </el-card>
</template>

<style scoped>
.base-dashboard-card {
  margin-bottom: 15px;
}
</style>
