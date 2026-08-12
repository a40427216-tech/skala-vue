<template>
  <div class="slot-card">
    <header>
      <!-- header라는 이름을 가진 slot -->
      <slot name="header">
        <h3>기본 제목</h3>
      </slot>
    </header>

    <main>
      <!-- 이름이 없는 기본 slot -->
      <slot>
        <p>기본 본문 내용입니다.</p>
      </slot>
    </main>
  </div>
</template>

<style scoped>
.slot-card {
  margin: 10px 0;
  padding: 15px;
  border: 1px solid #aaa;
  border-radius: 6px;
}
</style>
