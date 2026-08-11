<script setup>
import { ref } from 'vue'

// .lazy 동작 확인용
const memo = ref('')

// 숫자로 변환되는지 확인용
const age = ref('')

// 앞뒤 공백 제거 확인용
const userName = ref('')

// 수식어를 여러 개 같이 적용해보기 위한 값
const price = ref('')
</script>

<template>
  <div class="practice-section">
    <h2>v-model 수식어 실습</h2>

    <section style="margin-bottom: 20px">
      <h3>1) .lazy</h3>

      <!-- 일반 v-model은 타이핑마다 바뀌지만,
           .lazy는 입력이 확정된 시점에 값이 반영된다. -->
      <input type="text" v-model.lazy="memo" placeholder="입력 후 Enter 또는 다른 곳 클릭" />

      <p>확정된 값: {{ memo }}</p>
    </section>

    <section style="margin-bottom: 20px">
      <h3>2) .number</h3>

      <!-- 입력값을 가능하면 Number 타입으로 바꿔준다. -->
      <input type="text" v-model.number="age" placeholder="나이를 입력하세요" />

      <p>입력값: {{ age }}</p>
      <p>데이터 타입: {{ typeof age }}</p>
    </section>

    <section style="margin-bottom: 20px">
      <h3>3) .trim</h3>

      <!-- 문자열 앞뒤의 불필요한 공백을 제거한다. -->
      <input type="text" v-model.trim="userName" placeholder="앞뒤에 공백을 넣어보세요" />

      <p>공백 제거 결과: "{{ userName }}"</p>
      <p>문자열 길이: {{ userName.length }}</p>
    </section>

    <section>
      <h3>4) .trim.number 같이 사용</h3>

      <!-- 수식어는 필요한 경우 여러 개를 연결해서 사용할 수 있다. -->
      <input type="text" v-model.trim.number="price" placeholder="숫자를 입력해 보세요" />

      <p>처리된 값: {{ price }}</p>
      <p>데이터 타입: {{ typeof price }}</p>
    </section>
  </div>
</template>
