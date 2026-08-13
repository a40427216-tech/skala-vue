<script setup>
import SampleOne from './components/practices/basic/SampleOne.vue'
import SampleTwo from './components/practices/basic/SampleTwo.vue'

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

import EventHandler from './components/practices/basic/EventHandler.vue'
import EventObject from './components/practices/basic/EventObject.vue'
import EventModifier from './components/practices/basic/EventModifier.vue'

import ModelBinding from './components/practices/basic/ModelBinding.vue'
import FormElements from './components/practices/basic/FormElements.vue'
import ModelModifiers from './components/practices/basic/ModelModifiers.vue'

import StyleExample from './components/practices/basic/StyleExample.vue'

import RefExample from './components/practices/basic/RefExample.vue'
import ReactiveExample from './components/practices/basic/ReactiveExample.vue'

import ComputedExample from './components/practices/basic/ComputedExample.vue'
import WatchExample from './components/practices/basic/WatchExample.vue'
import MultiWatchExample from './components/practices/basic/MultiWatchExample.vue'
import DeepWatchExample from './components/practices/basic/DeepWatchExample.vue'
import WatchEffectExample from './components/practices/basic/WatchEffectExample.vue'

import LifecycleExample from './components/practices/basic/LifecycleExample.vue'

import PropsEmitsParent from './components/practices/basic/PropsEmitsParent.vue'

import SlotDefaultParent from './components/practices/basic/SlotDefaultParent.vue'
import SlotNamedParent from './components/practices/basic/SlotNamedParent.vue'
import SlotScopedParent from './components/practices/basic/SlotScopedParent.vue'

import StoreCounter from './components/practices/library/StoreCounter.vue'

import AxiosWeather from './components/practices/axios/AxiosWeather.vue'
import AxiosJson from './components/practices/axios/AxiosJson.vue'

import ElementPlusChallenge from './components/practices/library/ElementPlusChallenge.vue'

import EcmaScriptChallenge from './components/practices/library/EcmaScriptChallenge.vue'

import BuildEnvironmentPractice from './components/practices/library/BuildEnvironmentPractice.vue'
</script>

<template>
  <main class="practice-container">
    <header class="practice-header">
      <h1>Vue.js 수업 실습 모음</h1>
      <p>수업에서 학습한 Vue 기능들을 주제별로 나누어 정리하였다.</p>
    </header>

    <section class="practice-group">
      <h2>1. Vue 기본 문법</h2>

      <SampleOne />
      <SampleTwo />
    </section>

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

    <section class="practice-group">
      <h2>3. Event Handling</h2>

      <EventHandler />
      <EventObject />
      <EventModifier />
    </section>

    <section class="practice-group">
      <h2>4. v-model / Form</h2>

      <ModelBinding />
      <FormElements />
      <ModelModifiers />
    </section>

    <section class="practice-group">
      <h2>5. Style 적용</h2>

      <StyleExample />
    </section>

    <section class="practice-group">
      <h2>6. Composition API - Reactive State</h2>

      <RefExample />
      <ReactiveExample />
    </section>

    <section class="practice-group">
      <h2>7. Computed & Watch</h2>

      <ComputedExample />
      <WatchExample />
      <MultiWatchExample />
      <DeepWatchExample />
      <WatchEffectExample />
    </section>

    <section class="practice-group">
      <h2>8. Component Lifecycle</h2>

      <LifecycleExample />
    </section>

    <section class="practice-group">
      <h2>9. Props & Emits</h2>

      <PropsEmitsParent />
    </section>

    <section class="practice-group">
      <h2>10. Component Slot</h2>

      <SlotDefaultParent />
      <SlotNamedParent />
      <SlotScopedParent />
    </section>

    <section class="practice-group">
      <h2>11. Pinia Store</h2>

      <StoreCounter />
    </section>

    <section class="practice-group">
      <h2>12. Axios API 통신</h2>

      <h3>12-1. OpenWeather API</h3>
      <AxiosWeather />

      <h3 class="axios-subtitle">12-2. JSONPlaceholder CRUD</h3>
      <AxiosJson />
    </section>
    <section class="practice-group">
      <h2>13. Element Plus</h2>
      <ElementPlusChallenge />
    </section>

    <section class="practice-group">
      <h2>14. Modern JavaScript Code Challenge</h2>
      <EcmaScriptChallenge />
    </section>

    <section class="practice-group">
      <h2>15. Vite Build & Deployment Code Challenge</h2>
      <BuildEnvironmentPractice />
    </section>
  </main>
</template>

<style scoped>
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

.axios-subtitle {
  margin-top: 50px;
}
</style>
