import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// Vue 애플리케이션 생성
const app = createApp(App)

// Pinia를 앱 전체에서 사용할 수 있도록 등록
app.use(createPinia())

// Vue Router를 앱 전체에서 사용할 수 있도록 등록
app.use(router)

// index.html의 #app 영역에 Vue 애플리케이션 연결
app.mount('#app')
