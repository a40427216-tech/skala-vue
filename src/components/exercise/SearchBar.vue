<script setup>
// 자식에서 검색어가 바뀌었다는 사실을 부모에게 전달할 커스텀 이벤트이다.
defineEmits(['update-query'])

// 실제 검색 상태는 부모가 관리한다. props는 읽기 전용이므로 자식이 직접 수정하지 않는다.
defineProps({
  currentQuery: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="search-inner">
    <h3>도시 검색</h3>
    <!--
      v-model로 props를 직접 바꾸지 않고 현재 값은 value로 내려받는다.
      input 이벤트가 발생할 때마다 입력값을 emit하여 한글 조합 중에도 부모에 바로 전달한다.
    -->
    <input
      type="text"
      :value="currentQuery"
      placeholder="검색할 도시 이름 입력"
      @input="$emit('update-query', $event.target.value)"
    />
    <p>
      검색 중인 도시: <strong>{{ currentQuery }}</strong>
    </p>
  </div>
</template>

<style scoped>
/* scoped를 사용해 검색창 디자인이 다른 컴포넌트에 영향을 주지 않게 한다. */
.search-inner h3 {
  margin-top: 0;
  color: #333;
}

.search-inner input {
  box-sizing: border-box;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
}

.search-inner p {
  margin-bottom: 0;
}
</style>
