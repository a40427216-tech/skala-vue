<script setup>
import { ref } from 'vue'

// ref는 숫자, 문자열, Boolean, 배열, 객체까지 모두 반응형으로 만들 수 있다.
const count = ref(0)
const studentName = ref('김진형')
const isStudying = ref(true)

const subjects = ref(['Vue', 'JavaScript'])

const student = ref({
  name: '김진형',
  level: '초급',
})

// script 안에서는 ref 값을 수정할 때 .value가 필요하다.
const increaseCount = () => {
  count.value++
}

// PDF 예제를 조금 응용해서 공부 상태를 바꾸는 함수를 추가했다.
const toggleStudy = () => {
  isStudying.value = !isStudying.value
}

// 객체가 ref 안에 들어있기 때문에 먼저 .value로 객체에 접근한다.
const changeLevel = () => {
  student.value.level = '중급'
}
</script>

<template>
  <div class="practice-section">
    <h2>ref() 반응형 상태 실습</h2>

    <p>
      클릭 횟수:
      <strong>{{ count }}</strong>
    </p>

    <!-- template에서는 ref를 사용할 때 .value를 생략할 수 있다. -->
    <p>
      이름:
      <input v-model="studentName" />
      {{ studentName }}
    </p>

    <p>
      공부 상태:
      {{ isStudying ? '공부 중' : '휴식 중' }}
    </p>

    <p>
      학습 과목:
      {{ subjects.join(', ') }}
    </p>

    <p>
      학생 정보:
      {{ student.name }} / {{ student.level }}
    </p>

    <button @click="increaseCount">카운트 증가</button>

    <button @click="toggleStudy">공부 상태 변경</button>

    <!-- 배열도 ref로 선언했기 때문에 push하면 화면에 바로 반영된다. -->
    <button @click="subjects.push('HTML')">과목 추가</button>

    <button @click="changeLevel">학습 수준 변경</button>
  </div>
</template>
