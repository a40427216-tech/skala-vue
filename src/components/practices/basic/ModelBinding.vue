<script setup>
import { ref } from 'vue'

// v-model로 입력창과 연결할 값
const message = ref('')

// v-model이 내부적으로 어떻게 동작하는지 비교하기 위한 값
const manualMessage = ref('')
</script>

<template>
  <div class="practice-section">
    <h2>v-model 양방향 데이터 바인딩 실습</h2>

    <h3>1) v-model 사용</h3>

    <!-- 입력창의 값이 바뀌면 message도 바로 바뀐다. -->
    <input type="text" v-model="message" placeholder="하고 싶은 말을 입력하세요" />

    <p>
      입력한 내용:
      <strong>{{ message }}</strong>
    </p>

    <br />

    <h3>2) v-model 없이 같은 동작 구현</h3>

    <!-- :value로 값을 보여주고,
         @input으로 입력값을 다시 변수에 넣어서 양방향처럼 동작시킨다. -->
    <input
      type="text"
      :value="manualMessage"
      @input="(e) => (manualMessage = e.target.value)"
      placeholder="직접 바인딩해 보기"
    />

    <p>
      직접 연결한 값:
      <strong>{{ manualMessage }}</strong>
    </p>
  </div>
</template>
