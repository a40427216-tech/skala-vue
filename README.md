# SKALA Vue 날씨 대시보드

Vue 수업에서 배운 문법을 날씨 대시보드에 단계별로 적용한 프로젝트입니다. 앞에서 만든 결과를 비교할 수 있도록 과제 1~3은 각각 독립된 화면으로 남기고, 과제 4와 5는 라우터 화면에 이어서 구현했습니다.

## Hands on 과제 구현 내용 (`exercise`)

- 과제 1: `v-for`, `v-if`, 이벤트 수식어를 사용한 날씨 Mockup
- 과제 2: `computed`, `watch`, `watchEffect`를 사용한 실시간 도시 검색
- 과제 3: 날씨 화면을 부모, 검색창, 카드, 공통 레이아웃 컴포넌트로 분리
- 과제 4: Vue Router를 이용한 메인·상세·소개·404 화면 구성
- 과제 5: Pinia로 섭씨·화씨 설정을 관리하고 목록과 상세 화면에 함께 적용
- 과제 6: Axios와 OpenWeatherMap API로 세 도시의 실시간 날씨 조회
- 과제 7: Element Plus UI 컴포넌트를 실시간 날씨 대시보드에 적용
- 과제 7 응용: 기온·습도·풍속·기상 상태로 러닝 적합도를 계산하는 러닝 날씨 사이트
- 날씨 조건에 따른 추천 페이스 조절, 수분 보충, 복장과 안전 주의사항 제공
- 러닝 목표 선택, 최근 확인 지역, 출발 전 준비 체크리스트 제공
- 도시 즐겨찾기와 즐겨찾기 우선 정렬 제공
- 추운 지역의 러닝 안내를 비교할 수 있도록 노르웨이 롱이어비엔 날씨 제공
- 더운 지역의 러닝 안내를 비교할 수 있도록 아랍에미리트 두바이 날씨 제공

## Modern JavaScript Code Challenge (`practice`)

- `includes()`를 이용한 배열 데이터 확인
- 객체 구조 분해 할당과 템플릿 리터럴을 이용한 결과 출력
- Spread 연산자를 이용한 원본 배열을 변경하지 않는 새 배열 생성
- Optional Chaining과 Nullish Coalescing을 이용한 API 데이터 방어
- Promise와 `async/await`, `try/catch`를 이용한 비동기 연쇄 처리

## Vite Build & Deployment Code Challenge (`practice`)

- ESLint의 `eqeqeq`, `no-console`, `no-unused-vars` 사용자 규칙 적용
- Prettier 설정을 이용한 코드 스타일 통일
- staging과 production 환경 변수 분리
- Vite 개발 서버 포트와 빌드 출력 디렉터리 설정
- lint, staging build, production build 검증

## Weather Refinement & Deployment Hands on (`exercise`)

- Element Plus를 활용해 기존 날씨 과제를 러닝 날씨 서비스로 개선
- 기온·습도·풍속·기상 상태를 활용한 러닝 적합도와 안전 안내 구현
- README에 과제 기능, 환경 변수, 실행 및 빌드 방법 정리
- ESLint와 Prettier로 제출 소스 품질 점검
- OpenWeatherMap API 키를 `.env`로 분리하고 Git 추적에서 제외
- production 빌드와 `dist` 정적 배포 파일 생성
- 외부 Hosting은 배포 서버 또는 플랫폼이 정해진 후 진행

## 추가한 내용

- 검색어 초기화 버튼과 검색 결과 개수 표시
- 검색어를 쿼리 스트링에 저장해 새로고침 후에도 검색 상태 복원
- 잘못된 주소를 위한 404 화면
- 카드와 상세 화면에서 동일하게 동작하는 온도 단위 전환
- API 요청 중 로딩 표시와 통신 실패 시 오류 안내 및 재시도 기능
- Element Plus의 Card, Input, Button, Tag, Alert, Empty, Loading, Descriptions 적용
- 추가 View인 러닝 안전 가이드와 `/running-guide` 라우트
- OpenWeatherMap 5일 예보 API를 이용한 서울 시간대별 러닝 예보
- Open-Meteo 대기질 API를 이용한 서울 미세먼지 정보

OpenWeatherMap API를 사용하려면 프로젝트 루트의 `.env.local` 파일에 다음 환경 변수를 설정해야 합니다.

```sh
VITE_OPENWEATHER_API_KEY=발급받은_API_키
```

`.env.local`은 Git에 포함되지 않습니다.

## 실행 방법

```sh
npm install
```

### 개발 서버 실행

```sh
npm run dev
```

### 빌드

```sh
npm run build
npm run build:staging
npm run build:production
```

### GitHub Pages 배포

```sh
npm run deploy
```

Pages 설정 후 사용할 주소: https://a40427216-tech.github.io/skala-vue/

### 코드 점검

```sh
npm run lint
```
