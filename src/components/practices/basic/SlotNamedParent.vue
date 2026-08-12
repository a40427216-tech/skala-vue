<script setup>
import SlotNamedChild from './SlotNamedChild.vue'
</script>

<template>
  <div class="practice-section">
    <h2>Named Slot 실습</h2>

    <SlotNamedChild>
      <!--
        자식의 <slot name="header"> 위치에 넣을 내용
        v-slot:header의 축약형으로 #header도 사용할 수 있다.
      -->
      <template #header>
        <h3 style="color: #42b883">Vue 실습 알림</h3>
      </template>

      <!-- 이름을 지정하지 않은 내용은 기본 slot으로 들어간다. -->
      <p>Named Slot을 사용하면 제목과 본문처럼 원하는 위치를 나눠서 내용을 전달할 수 있다.</p>
    </SlotNamedChild>
  </div>
</template>
