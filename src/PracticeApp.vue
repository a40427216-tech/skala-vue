<script setup>
// ========================================
// 1. Vue 기본 문법
// ========================================
import SampleOne from './components/practices/basic/SampleOne.vue'
import SampleTwo from './components/practices/basic/SampleTwo.vue'

// ========================================
// 2. Directive 실습
// ========================================
import DirectiveHtml from './components/practices/basic/DirectiveHtml.vue'
import DirectiveText from './components/practices/basic/DirectiveText.vue'
import DirectiveBind from './components/practices/basic/DirectiveBind.vue'
import DirectiveBindShorthand from './components/practices/basic/DirectiveBindShorthand.vue'
import DirectiveClassBind from './components/practices/basic/DirectiveClassBind.vue'
import DirectiveStyleBind from './components/practices/basic/DirectiveStyleBind.vue'
import DirectiveIf from './components/practices/basic/DirectiveIf.vue'
import DirectiveShow from './components/practices/basic/DirectiveShow.vue'
import DirectiveFor from './components/practices/basic/DirectiveFor.vue'
import DirectivePre from './components/practices/basic/DirectivePre.vue'
import DirectiveCloak from './components/practices/basic/DirectiveCloak.vue'
import DirectiveOnce from './components/practices/basic/DirectiveOnce.vue'
import DirectiveMemo from './components/practices/basic/DirectiveMemo.vue'

// ========================================
// 3. Event 실습
// ========================================
import EventHandler from './components/practices/basic/EventHandler.vue'
import EventObject from './components/practices/basic/EventObject.vue'
import EventModifier from './components/practices/basic/EventModifier.vue'

// ========================================
// 4. v-model / Form 실습
// ========================================
import ModelBinding from './components/practices/basic/ModelBinding.vue'
import FormElements from './components/practices/basic/FormElements.vue'
import ModelModifiers from './components/practices/basic/ModelModifiers.vue'

// ========================================
// 5. Style 실습
// ========================================
import StyleExample from './components/practices/basic/StyleExample.vue'

// ========================================
// 6. Composition API - 반응형 데이터
// ========================================
import RefExample from './components/practices/basic/RefExample.vue'
import ReactiveExample from './components/practices/basic/ReactiveExample.vue'

// ========================================
// 7. computed / watch
// ========================================
import ComputedExample from './components/practices/basic/ComputedExample.vue'
import WatchExample from './components/practices/basic/WatchExample.vue'
import MultiWatchExample from './components/practices/basic/MultiWatchExample.vue'
import DeepWatchExample from './components/practices/basic/DeepWatchExample.vue'
import WatchEffectExample from './components/practices/basic/WatchEffectExample.vue'

// ========================================
// 8. Lifecycle
// ========================================
import LifecycleExample from './components/practices/basic/LifecycleExample.vue'

// ========================================
// 9. Props & Emits
// ========================================
// Child는 Parent 내부에서 사용하므로 Parent만 불러온다.
import PropsEmitsParent from './components/practices/basic/PropsEmitsParent.vue'

// ========================================
// 10. Component Slot
// ========================================
// 각 Child는 해당 Parent에서 불러오므로 Parent만 등록한다.
import SlotDefaultParent from './components/practices/basic/SlotDefaultParent.vue'
import SlotNamedParent from './components/practices/basic/SlotNamedParent.vue'
import SlotScopedParent from './components/practices/basic/SlotScopedParent.vue'

// ========================================
// 11. Pinia
// ========================================
// Pinia 실습은 PDF 기준으로 library 폴더에 따로 작성하였다.
import StoreCounter from './components/practices/library/StoreCounter.vue'
</script>

<template>
  <main class="practice-container">
    <header class="practice-header">
      <h1>Vue.js 수업 실습 모음</h1>
      <p>수업에서 학습한 Vue 기능들을 주제별로 나누어 정리하였다.</p>
    </header>

    <!-- 1. 기본 문법 -->
    <section class="practice-group">
      <h2>1. Vue 기본 문법</h2>

      <SampleOne />
      <SampleTwo />
    </section>

    <!-- 2. Directive -->
    <section class="practice-group">
      <h2>2. Vue Directive</h2>

      <DirectiveHtml />
      <DirectiveText />
      <DirectiveBind />
      <DirectiveBindShorthand />
      <DirectiveClassBind />
      <DirectiveStyleBind />
      <DirectiveIf />
      <DirectiveShow />
      <DirectiveFor />
      <DirectivePre />
      <DirectiveCloak />
      <DirectiveOnce />
      <DirectiveMemo />
    </section>

    <!-- 3. Event -->
    <section class="practice-group">
      <h2>3. Event Handling</h2>

      <EventHandler />
      <EventObject />
      <EventModifier />
    </section>

    <!-- 4. Form -->
    <section class="practice-group">
      <h2>4. v-model / Form</h2>

      <ModelBinding />
      <FormElements />
      <ModelModifiers />
    </section>

    <!-- 5. Style -->
    <section class="practice-group">
      <h2>5. Style 적용</h2>

      <StyleExample />
    </section>

    <!-- 6. 반응형 데이터 -->
    <section class="practice-group">
      <h2>6. Composition API - Reactive State</h2>

      <RefExample />
      <ReactiveExample />
    </section>

    <!-- 7. Computed / Watch -->
    <section class="practice-group">
      <h2>7. Computed & Watch</h2>

      <ComputedExample />
      <WatchExample />
      <MultiWatchExample />
      <DeepWatchExample />
      <WatchEffectExample />
    </section>

    <!-- 8. Lifecycle -->
    <section class="practice-group">
      <h2>8. Component Lifecycle</h2>

      <LifecycleExample />
    </section>

    <!-- 9. Props & Emits -->
    <section class="practice-group">
      <h2>9. Props & Emits</h2>

      <PropsEmitsParent />
    </section>

    <!-- 10. Slot -->
    <section class="practice-group">
      <h2>10. Component Slot</h2>

      <SlotDefaultParent />
      <SlotNamedParent />
      <SlotScopedParent />
    </section>

    <!-- 11. Pinia -->
    <section class="practice-group">
      <h2>11. Pinia Store</h2>

      <StoreCounter />
    </section>
  </main>
</template>

<style scoped>
/*
  실습 내용이 한 화면에 모두 나오기 때문에
  각 영역을 구분하기 쉽도록 간격을 주었다.
*/
.practice-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 30px 20px;
}

.practice-header {
  margin-bottom: 40px;
}

.practice-group {
  padding: 20px 0;
  margin-bottom: 30px;
  border-bottom: 2px solid #eeeeee;
}

.practice-group > h2 {
  margin-bottom: 20px;
}
</style>
