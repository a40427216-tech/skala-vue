<script setup>
import SlotDefaultChild from './SlotDefaultChild.vue'
</script>

<template>
  <div class="practice-section">
    <h2>Default Slot 실습</h2>

    <!-- 단순한 텍스트를 자식의 slot 위치에 전달 -->
    <SlotDefaultChild>
      <p>부모에서 전달한 기본 문장입니다.</p>
    </SlotDefaultChild>

    <!-- HTML 태그 여러 개도 한 번에 전달할 수 있다. -->
    <SlotDefaultChild>
      <h3 style="color: orange">주의 사항</h3>
      <button>확인</button>
    </SlotDefaultChild>

    <!-- 아무것도 전달하지 않으면 자식에 작성한 기본 내용이 나온다. -->
    <SlotDefaultChild />
  </div>
</template>
