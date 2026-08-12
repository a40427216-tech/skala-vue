import { createRouter, createWebHistory } from 'vue-router'

// 첫 화면은 앱 시작 시 바로 필요하므로 정적 import로 가져왔다.
import WeatherHomeView from '@/views/WeatherHomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    // 메인 화면
    {
      path: '/',
      name: 'WeatherHome',
      component: WeatherHomeView,
    },

    // About 화면
    {
      path: '/about',
      name: 'WeatherAbout',

      // 해당 페이지가 필요할 때 불러오는 Lazy Loading 방식
      component: () => import('@/views/WeatherAboutView.vue'),
    },

    // 동적 경로 실습
    // cityId에 도시별 값이 들어올 수 있다.
    // 예: /weather/seoul
    //     /weather/busan
    {
      path: '/weather/:cityId',
      name: 'WeatherDetail',
      component: () => import('@/views/WeatherDetailView.vue'),
    },

    // 위 규칙에 해당하지 않는 모든 주소를 마지막에 받아 404 화면을 표시한다.
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

export default router
