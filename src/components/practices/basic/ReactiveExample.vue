<script setup>
import { reactive } from 'vue'

// reactive는 객체를 그대로 반응형 상태로 만든다.
// ref와 다르게 script에서도 .value를 붙이지 않는다.
const student = reactive({
  name: '김진형',
  age: 24,
})

// 배열 역시 reactive로 만들 수 있다.
const studyList = reactive(['Vue', 'JavaScript'])

// 객체 내부 속성은 직접 수정하면 화면에 바로 반영된다.
const increaseAge = () => {
  student.age++
}

// PDF의 배열 추가 예제를 학습 목록 추가 형태로 조금 변경했다.
const addStudy = () => {
  studyList.push(`학습 ${studyList.length + 1}`)
}

// splice를 이용하면 기존 배열을 유지하면서 원하는 항목만 삭제할 수 있다.
const removeStudy = (index) => {
  studyList.splice(index, 1)
}
</script>

<template>
  <div class="practice-section">
    <h2>reactive() 반응형 상태 실습</h2>

    <h3>1) 객체(Object)</h3>

    <p>이름: {{ student.name }} / 나이: {{ student.age }}세</p>

    <button @click="increaseAge">나이 1살 증가</button>

    <h3>2) 배열(Array)</h3>

    <ul>
      <li v-for="(item, index) in studyList" :key="index">
        {{ item }}

        <button @click="removeStudy(index)" style="margin-left: 8px">삭제</button>
      </li>
    </ul>

    <button @click="addStudy">학습 항목 추가</button>
  </div>
</template>
