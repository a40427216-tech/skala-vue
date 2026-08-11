<script setup>
import { ref } from 'vue'

// textarea는 문자열로 시작
const feedback = ref('')

// 단일 체크박스는 true/false 값이 들어가므로 Boolean
const isAgreed = ref(false)

// 여러 개 체크박스는 선택값이 여러 개 들어가므로 배열
const selectedSkills = ref([])

// radio는 하나만 선택하므로 문자열
const preferredLanguage = ref('')

// select도 선택한 하나의 value를 저장
const selectedTrack = ref('')
</script>

<template>
  <div class="practice-section">
    <h2>Form 요소와 v-model 실습</h2>

    <h3>1) Textarea</h3>

    <textarea v-model="feedback" placeholder="오늘 실습에서 느낀 점을 적어보세요"></textarea>

    <p>입력 내용: {{ feedback }}</p>

    <h3>2) 단일 Checkbox</h3>

    <label>
      <input type="checkbox" v-model="isAgreed" />
      실습 내용을 확인했습니다.
    </label>

    <p>확인 상태: {{ isAgreed }}</p>

    <h3>3) 다중 Checkbox</h3>

    <!-- 여러 개를 선택할 수 있기 때문에 배열에 value가 저장된다. -->
    <label>
      <input type="checkbox" value="Vue" v-model="selectedSkills" />
      Vue
    </label>

    <label>
      <input type="checkbox" value="JavaScript" v-model="selectedSkills" />
      JavaScript
    </label>

    <label>
      <input type="checkbox" value="HTML" v-model="selectedSkills" />
      HTML
    </label>

    <p>선택한 기술: {{ selectedSkills }}</p>

    <h3>4) Radio</h3>

    <!-- radio는 여러 항목 중 하나만 선택된다. -->
    <label>
      <input type="radio" value="JavaScript" v-model="preferredLanguage" />
      JavaScript
    </label>

    <label>
      <input type="radio" value="Java" v-model="preferredLanguage" />
      Java
    </label>

    <p>선택 언어: {{ preferredLanguage }}</p>

    <h3>5) Select</h3>

    <select v-model="selectedTrack">
      <option value="">-- 과정 선택 --</option>
      <option value="frontend">Frontend</option>
      <option value="backend">Backend</option>
      <option value="fullstack">Full-stack</option>
    </select>

    <p>선택 과정: {{ selectedTrack }}</p>
  </div>
</template>
