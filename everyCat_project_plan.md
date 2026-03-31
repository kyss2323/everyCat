# 🐱 everyCat — 프로젝트 마스터 플랜

> **3D 애니메이션 고양이 캐릭터 육성 웹 게임**
> 브라우저에서 URL 접속만으로 나만의 고양이를 키우는 온라인 게임

---

## 1. 프로젝트 비전 & 개요

### 1.1 프로젝트 컨셉
everyCat은 웹 브라우저에서 접속하여 3D 애니메이션 고양이 캐릭터를 입양하고, 먹이를 주고, 놀아주며, 성장시키는 가상 펫 육성 게임입니다. 다마고치의 감성과 현대 웹 기술의 결합을 목표로 합니다.

### 1.2 핵심 가치
- **즉시 접근성**: 설치 없이 URL로 바로 플레이
- **감정적 유대**: 고양이와의 상호작용을 통한 정서적 교감
- **지속적 성장**: 시간 경과에 따른 고양이의 변화와 성장
- **소셜 요소**: 다른 유저의 고양이와 만남, 자랑하기

### 1.3 타겟 유저
- 캐주얼 게이머 (20~35세, 성별 무관)
- 고양이를 좋아하지만 현실에서 키우기 어려운 사람
- 짧은 시간 힐링 콘텐츠를 원하는 직장인/학생

---

## 2. 요구사항 정의 (기획자 관점)

### 2.1 핵심 기능 요구사항

#### FR-01: 고양이 캐릭터 시스템
- 다양한 품종 선택 (최소 5종: 코리안숏헤어, 먼치킨, 러시안블루, 스코티시폴드, 페르시안)
- 고양이 외형 커스터마이징 (털 색상, 눈 색상, 패턴)
- 3D 모델 렌더링 + 애니메이션 (걷기, 앉기, 자기, 놀기, 먹기, 하품 등)
- 고양이 이름 지정

#### FR-02: 육성 시스템
- 상태 수치: 배고픔, 행복도, 청결도, 건강, 피로도
- 시간 경과에 따른 상태 자연 변화 (오프라인 시에도 진행)
- 레벨 시스템: 아기 → 성장기 → 성체 (외형 변화 반영)
- 성격 시스템: 활발함/느긋함/장난꾸러기 등 (행동 패턴 차별화)

#### FR-03: 상호작용
- 먹이주기 (다양한 음식 종류, 각각의 효과)
- 놀아주기 (장난감: 낚싯대, 레이저, 공 등)
- 쓰다듬기 (터치/클릭 인터랙션)
- 목욕시키기
- 병원 데려가기 (아플 때)

#### FR-04: 환경 시스템
- 방 꾸미기 (가구, 캣타워, 쿠션 등 배치)
- 시간대에 따른 조명 변화 (낮/밤)
- 계절/날씨 반영

#### FR-05: 소셜 기능 (Phase 2)
- 다른 유저 고양이 방문하기
- 고양이 사진 공유 (스냅샷 기능)
- 간단한 채팅 또는 이모지 리액션

#### FR-06: 보상 & 진행 시스템
- 일일 미션 (먹이 3번 주기, 놀아주기 등)
- 업적 시스템
- 코인 획득 → 아이템 구매 (상점)
- 도감 시스템 (수집 요소)

### 2.2 비기능 요구사항

| 항목 | 요구사항 |
|------|---------|
| 성능 | 모바일 브라우저에서 30fps 이상 유지 |
| 로딩 | 초기 로딩 5초 이내 (프로그레시브 로딩) |
| 호환성 | Chrome, Safari, Firefox, Edge 최신 2개 버전 |
| 반응형 | 데스크톱 + 모바일 + 태블릿 |
| 접근성 | 기본 웹 접근성 준수 |
| 보안 | 유저 데이터 암호화, 치트 방지 |
| 확장성 | 동시 접속 1,000명 이상 지원 |

---

## 3. 시스템 아키텍처 (개발자 관점)

### 3.1 기술 스택

#### 프론트엔드 (클라이언트)
- **프레임워크**: React 18+ (with TypeScript)
- **3D 엔진**: Three.js + React Three Fiber (R3F)
- **3D 모델**: glTF/GLB 포맷 (Blender로 제작)
- **애니메이션**: Three.js AnimationMixer + GSAP (UI 애니메이션)
- **상태 관리**: Zustand (가볍고 직관적)
- **스타일링**: Tailwind CSS + Framer Motion
- **빌드 도구**: Vite
- **PWA**: Service Worker (오프라인 기본 지원)

#### 백엔드 (서버)
- **런타임**: Node.js + Express (또는 Fastify)
- **언어**: TypeScript
- **데이터베이스**: PostgreSQL (메인 DB) + Redis (세션/캐시)
- **ORM**: Prisma
- **인증**: JWT + OAuth 2.0 (구글/카카오 소셜 로그인)
- **실시간 통신**: Socket.io (소셜 기능용)
- **파일 저장**: AWS S3 또는 Cloudflare R2 (스냅샷 이미지)

#### 인프라
- **호스팅**: Vercel (프론트) + Railway 또는 AWS EC2 (백엔드)
- **CDN**: Cloudflare (3D 에셋 캐싱)
- **CI/CD**: GitHub Actions
- **모니터링**: Sentry (에러) + Vercel Analytics

### 3.2 시스템 구조

```
[브라우저 클라이언트]
    ├── React UI Layer (HUD, 메뉴, 인벤토리)
    ├── R3F 3D Scene (고양이, 방, 오브젝트)
    └── Game Logic Layer (상태 관리, 타이머)
            │
            ▼
    [API Gateway / Express Server]
    ├── Auth Service (로그인/회원가입)
    ├── Game Service (저장/불러오기, 상태 계산)
    ├── Social Service (방문, 공유)
    └── Shop Service (아이템, 코인)
            │
            ▼
    [데이터 계층]
    ├── PostgreSQL (유저, 고양이, 인벤토리, 업적)
    ├── Redis (세션, 실시간 상태 캐시)
    └── S3/R2 (이미지 에셋)
```

### 3.3 데이터 모델 (핵심 엔티티)

```
User
├── id, email, nickname, avatar
├── createdAt, lastLoginAt
└── coins, level

Cat
├── id, userId, name, breed, personality
├── appearance (furColor, eyeColor, pattern)
├── stats (hunger, happiness, cleanliness, health, fatigue)
├── level, exp, birthDate
└── lastUpdatedAt

Room
├── id, userId
├── theme, furniture[] (position, rotation)
└── unlocked items

Inventory
├── id, userId
├── items[] (type, quantity)

Achievement
├── id, userId
├── achievementType, unlockedAt

DailyMission
├── id, userId, date
├── missions[] (type, target, progress, completed)
```

---

## 4. 프로젝트 관리 계획 (PM 관점)

### 4.1 개발 페이즈 & 일정

#### Phase 0: 기반 구축 (2주)
- 프로젝트 초기 세팅 (모노레포 구조, ESLint, Prettier)
- 기본 CI/CD 파이프라인
- DB 스키마 설계 및 마이그레이션
- 인증 시스템 (회원가입/로그인)

#### Phase 1: MVP 핵심 (4주)
- 3D 고양이 모델 1종 + 기본 애니메이션 5개
- 기본 육성 시스템 (먹이주기, 놀아주기, 상태 변화)
- 단일 방 환경
- 기본 UI (HUD, 메뉴)
- 저장/불러오기

#### Phase 2: 콘텐츠 확장 (3주)
- 추가 고양이 품종 4종
- 외형 커스터마이징
- 방 꾸미기 시스템
- 상점 & 코인 시스템
- 일일 미션 & 업적

#### Phase 3: 소셜 & 폴리시 (3주)
- 다른 유저 방문 기능
- 스냅샷 & 공유
- 시간/날씨 시스템
- 사운드 & 이펙트
- 성능 최적화 & 버그 수정

#### Phase 4: 런칭 준비 (2주)
- 베타 테스트
- 튜토리얼/온보딩
- 랜딩 페이지
- 최종 QA & 배포

**총 예상 기간: 약 14주 (3.5개월)**

### 4.2 리스크 관리

| 리스크 | 영향 | 대응 전략 |
|--------|------|----------|
| 3D 에셋 제작 지연 | 높음 | 무료/유료 에셋 스토어 활용 대비, 로폴리 우선 |
| 모바일 성능 이슈 | 높음 | LOD 시스템, 텍스처 압축, 조기 성능 테스트 |
| 실시간 동기화 복잡도 | 중간 | Phase 2까지 오프라인 우선, 소셜은 Phase 3 |
| 유저 이탈 | 중간 | 푸시 알림, 복귀 보상, 일일 미션 |

---

## 5. Claude Code 실행 계획

> 아래는 Claude Code CLI에서 순차적으로 실행할 세부 작업 목록입니다.
> 각 작업은 독립적인 프롬프트로 Claude Code에 전달할 수 있습니다.

### STEP 0: 프로젝트 초기화

```
STEP 0-1: 프로젝트 구조 생성
──────────────────────────
"everyCat 프로젝트를 모노레포로 초기화해줘.
 - pnpm workspace 사용
 - packages/client (React + Vite + TypeScript)
 - packages/server (Node.js + Express + TypeScript)
 - packages/shared (공유 타입, 유틸)
 - 루트에 ESLint, Prettier, tsconfig 공유 설정
 - .gitignore, README.md 포함"
```

```
STEP 0-2: CI/CD 파이프라인
──────────────────────────
"GitHub Actions 워크플로우를 설정해줘.
 - PR 시: lint + typecheck + test
 - main 머지 시: client는 Vercel 배포, server는 Railway 배포
 - .github/workflows/ 에 yml 파일 생성"
```

```
STEP 0-3: 데이터베이스 설계
──────────────────────────
"Prisma를 사용해서 everyCat의 DB 스키마를 만들어줘.
 - User, Cat, Room, Inventory, Achievement, DailyMission 모델
 - 관계 설정 (User 1:N Cat, User 1:1 Room 등)
 - enum: CatBreed, Personality, ItemType, AchievementType
 - packages/server/prisma/schema.prisma 에 작성
 - seed 데이터도 만들어줘 (기본 아이템, 업적 목록)"
```

```
STEP 0-4: 인증 시스템
──────────────────────────
"JWT 기반 인증 시스템을 구현해줘.
 - 이메일/비밀번호 회원가입 + 로그인
 - 카카오 OAuth 로그인
 - 구글 OAuth 로그인
 - 리프레시 토큰 로직
 - 미들웨어: authGuard
 - packages/server/src/auth/ 모듈"
```

### STEP 1: MVP 핵심 기능

```
STEP 1-1: 3D 씬 기본 세팅
──────────────────────────
"React Three Fiber로 기본 3D 씬을 세팅해줘.
 - Canvas 설정 (그림자, 안티앨리어싱)
 - 카메라: OrbitControls (줌/회전 제한 범위 설정)
 - 조명: ambient + directional + point light
 - 바닥 평면 (방 느낌의 그리드)
 - 반응형 캔버스 (모바일/데스크톱)
 - packages/client/src/scene/ 디렉토리"
```

```
STEP 1-2: 고양이 모델 로더 & 애니메이션
──────────────────────────
"GLB 모델을 로드하고 애니메이션을 재생하는 시스템을 만들어줘.
 - useGLTF로 모델 로딩 (로딩 프로그레스 표시)
 - AnimationMixer 기반 애니메이션 컨트롤러
 - 상태 머신: Idle, Walk, Sit, Sleep, Eat, Play, Yawn
 - 상태 전이 로직 (부드러운 크로스페이드)
 - 클릭/터치로 고양이 선택 시 반응 애니메이션
 - packages/client/src/entities/Cat.tsx"
```

```
STEP 1-3: 게임 상태 관리
──────────────────────────
"Zustand로 게임 상태 관리 시스템을 구현해줘.
 - catStore: 고양이 상태 (stats, level, exp)
 - gameStore: 시간, 날씨, UI 상태
 - inventoryStore: 아이템, 코인
 - 상태 변화 로직: 시간에 따른 배고픔/청결도 감소
 - 오프라인 시간 계산 (lastUpdatedAt 기반)
 - packages/client/src/stores/"
```

```
STEP 1-4: 핵심 인터랙션 구현
──────────────────────────
"고양이와의 기본 상호작용을 구현해줘.
 - 먹이주기: 음식 선택 → 고양이 앞에 배치 → 먹기 애니메이션 → 상태 반영
 - 놀아주기: 장난감 선택 → 드래그로 움직이기 → 고양이 반응
 - 쓰다듬기: 고양이 클릭/터치 → 쓰다듬기 이펙트 → 행복도 증가
 - Raycaster로 클릭 감지
 - 파티클 이펙트 (하트, 별 등)
 - packages/client/src/interactions/"
```

```
STEP 1-5: HUD & 기본 UI
──────────────────────────
"게임 HUD와 기본 UI를 만들어줘.
 - 상단 바: 고양이 상태 게이지 (배고픔, 행복도, 청결도, 건강)
 - 하단 바: 액션 버튼 (먹이, 놀기, 씻기, 병원)
 - 사이드: 설정, 인벤토리, 상점 버튼
 - 3D 씬 위에 HTML 오버레이 (pointer-events 제어)
 - 모바일 반응형
 - Tailwind + Framer Motion 애니메이션
 - packages/client/src/ui/"
```

```
STEP 1-6: 서버 API - 게임 데이터
──────────────────────────
"게임 데이터 CRUD API를 구현해줘.
 - POST /api/cats - 새 고양이 생성 (입양)
 - GET /api/cats/:id - 고양이 정보 조회
 - PATCH /api/cats/:id/stats - 상태 업데이트
 - POST /api/cats/:id/feed - 먹이주기
 - POST /api/cats/:id/play - 놀아주기
 - POST /api/cats/:id/clean - 씻기기
 - GET /api/game/save - 전체 게임 상태 저장
 - POST /api/game/load - 게임 상태 불러오기
 - 오프라인 시간 경과 계산 로직 (서버측)
 - packages/server/src/game/"
```

### STEP 2: 콘텐츠 확장

```
STEP 2-1: 고양이 커스터마이징
──────────────────────────
"고양이 외형 커스터마이징 시스템을 만들어줘.
 - 품종 선택 UI (5종 카드형 선택)
 - 털 색상 팔레트 (셰이더 기반 색상 변경)
 - 눈 색상 선택
 - 패턴 선택 (줄무늬, 점박이, 단색 등)
 - 미리보기 3D 뷰
 - 이름 입력
 - 입양 확인 → 서버 저장"
```

```
STEP 2-2: 방 꾸미기 시스템
──────────────────────────
"방 꾸미기 시스템을 구현해줘.
 - 방 에디터 모드 (토글)
 - 가구 목록 UI (카테고리별: 캣타워, 쿠션, 밥그릇, 장식 등)
 - 드래그 앤 드롭으로 가구 배치
 - 그리드 스냅 + 충돌 감지
 - 가구 회전/삭제
 - 배치 데이터 서버 저장
 - packages/client/src/room/"
```

```
STEP 2-3: 상점 & 경제 시스템
──────────────────────────
"인게임 상점과 경제 시스템을 구현해줘.
 - 상점 UI (탭: 음식, 장난감, 가구, 특별)
 - 아이템별 가격, 설명, 미리보기
 - 코인 획득 로직 (미션 완료, 접속 보상, 인터랙션)
 - 구매 API + 인벤토리 반영
 - 아이템 데이터 시드 (최소 30종)
 - packages/server/src/shop/"
```

```
STEP 2-4: 미션 & 업적 시스템
──────────────────────────
"일일 미션과 업적 시스템을 구현해줘.
 - 일일 미션 생성 로직 (매일 자정 리셋, 3~5개 미션)
 - 미션 타입: 먹이주기 N회, 놀아주기 N분, 접속, 상점 구매 등
 - 업적 목록 (20종 이상): 첫 입양, 레벨 달성, 아이템 수집 등
 - 미션/업적 UI 패널
 - 보상 수령 로직
 - packages/server/src/missions/"
```

### STEP 3: 소셜 & 폴리시

```
STEP 3-1: 소셜 기능
──────────────────────────
"소셜 기능을 구현해줘.
 - 유저 검색 (닉네임)
 - 다른 유저의 방 방문 (읽기 전용 3D 뷰)
 - 스냅샷 기능: 현재 화면 캡처 → 갤러리 저장
 - 좋아요/이모지 리액션
 - Socket.io 실시간 방문 알림
 - packages/server/src/social/"
```

```
STEP 3-2: 시간 & 환경 시스템
──────────────────────────
"시간대와 환경 시스템을 구현해줘.
 - 실제 시간 연동 (유저 로컬 타임존)
 - 낮/밤 조명 전환 (GSAP 또는 shader)
 - 창문 밖 배경 변화
 - 계절별 방 데코레이션 변화
 - 고양이 행동 패턴 변화 (밤에 더 활발 등)"
```

```
STEP 3-3: 사운드 & 이펙트
──────────────────────────
"사운드와 시각 이펙트를 추가해줘.
 - Howler.js로 사운드 관리
 - BGM: 편안한 로파이 루프 (낮/밤 다르게)
 - SFX: 야옹, 골골, 먹는 소리, UI 클릭음
 - 파티클: 하트, 별, 음표, 비눗방울
 - 포스트프로세싱: 블룸, 비네팅 (가볍게)
 - 사운드 ON/OFF + 볼륨 설정"
```

```
STEP 3-4: 성능 최적화
──────────────────────────
"성능 최적화를 진행해줘.
 - 3D 에셋: Draco 압축, 텍스처 최적화 (WebP/KTX2)
 - LOD 시스템 (거리별 디테일 조절)
 - 번들 사이즈: 코드 스플리팅, 트리 셰이킹
 - 레이지 로딩 (3D 에셋 프로그레시브 로드)
 - 메모리 관리 (dispose 패턴)
 - Lighthouse 성능 점수 80+ 목표
 - 모바일 전용 최적화 (그림자 간소화, 파티클 수 제한)"
```

### STEP 4: 런칭 준비

```
STEP 4-1: 튜토리얼 & 온보딩
──────────────────────────
"신규 유저 온보딩 플로우를 만들어줘.
 - 스텝 바이 스텝 튜토리얼 (고양이 선택 → 이름 짓기 → 먹이주기 → 놀아주기)
 - 하이라이트 가이드 (UI 요소 포인팅)
 - 스킵 가능
 - 튜토리얼 완료 보상
 - packages/client/src/tutorial/"
```

```
STEP 4-2: 랜딩 페이지
──────────────────────────
"everyCat 랜딩 페이지를 만들어줘.
 - 히어로 섹션: 3D 고양이 미리보기 (인터랙티브)
 - 기능 소개 섹션 (스크롤 애니메이션)
 - 스크린샷 갤러리
 - '지금 시작하기' CTA 버튼
 - 반응형 디자인
 - SEO 메타 태그 & OG 이미지"
```

```
STEP 4-3: 최종 QA & 배포
──────────────────────────
"최종 QA 체크리스트를 실행하고 프로덕션 배포해줘.
 - 크로스 브라우저 테스트 (Chrome, Safari, Firefox)
 - 모바일 테스트 (iOS Safari, Android Chrome)
 - API 부하 테스트 (k6 또는 Artillery)
 - 에러 핸들링 점검
 - 환경변수 정리 (.env.production)
 - Vercel 프로덕션 배포 (client)
 - Railway 프로덕션 배포 (server)
 - 도메인 연결 & SSL 확인
 - Sentry 연동 확인"
```

---

## 6. 3자 토론 요약: 기획-PM-개발 합의사항

### 기획자 → 개발자
> "3D 고양이의 감정 표현이 핵심입니다. 기술적으로 어렵더라도 눈 깜빡임, 꼬리 흔들기, 귀 움직임은 MVP에 반드시 포함해주세요. 유저가 감정적으로 연결되지 않으면 리텐션이 없습니다."

### 개발자 → 기획자
> "3D 에셋 제작이 병목입니다. MVP는 1개 품종으로 시작하되, 셰이더 기반 색상 변경으로 다양성을 확보하겠습니다. 5종 품종은 Phase 2에서 추가하는 게 현실적입니다. 또한 모바일 성능을 위해 로폴리(Low-Poly) 스타일을 제안합니다 — 오히려 귀여운 비주얼로 브랜딩될 수 있습니다."

### PM → 기획자 & 개발자
> "MVP 스코프를 명확히 합시다. Phase 1은 '1마리 고양이 + 먹이/놀기 + 저장'으로 한정합니다. 소셜, 방꾸미기, 미션은 Phase 2 이후입니다. 2주 스프린트로 운영하며, 각 스프린트 끝에 플레이 가능한 빌드를 만듭니다."

### 합의된 원칙
1. **MVP First**: 완벽보다 동작하는 최소 제품을 우선
2. **모바일 퍼스트**: 모바일에서 잘 돌아가면 데스크톱은 자동으로 OK
3. **로폴리 아트 스타일**: 성능과 매력을 동시에 잡는 전략적 선택
4. **오프라인 퍼스트**: 서버 의존도를 줄이고 클라이언트 로직 우선
5. **점진적 배포**: 기능이 완성될 때마다 배포, 빠른 피드백 수렴

---

## 7. 3D 에셋 전략

### 옵션 A: 직접 제작 (Blender)
- Blender에서 로폴리 고양이 모델링
- 리깅 + 애니메이션 (최소 8개 동작)
- glTF/GLB 익스포트
- 소요 시간: 2~3주 (경험자 기준)

### 옵션 B: 에셋 활용 + 수정
- Sketchfab, Turbosquid 등에서 CC 라이선스 모델 탐색
- 필요 시 커스터마이즈
- 소요 시간: 3~5일

### 옵션 C: AI 생성 + 수정 (실험적)
- Meshy, Tripo3D 등 AI 3D 생성 도구 활용
- 생성 후 Blender에서 리토폴로지/리깅
- 소요 시간: 1~2주

**권장**: MVP는 옵션 B로 빠르게 시작하고, 정식 런칭 전에 옵션 A로 교체

---

## 8. Claude Code 실행 순서 요약

| 순서 | 작업 | 의존성 | 예상 시간 |
|------|------|--------|----------|
| 0-1 | 프로젝트 구조 생성 | 없음 | 30분 |
| 0-2 | CI/CD 설정 | 0-1 | 20분 |
| 0-3 | DB 스키마 설계 | 0-1 | 40분 |
| 0-4 | 인증 시스템 | 0-3 | 1시간 |
| 1-1 | 3D 씬 세팅 | 0-1 | 1시간 |
| 1-2 | 고양이 모델 로더 | 1-1 | 1.5시간 |
| 1-3 | 게임 상태 관리 | 0-1 | 1시간 |
| 1-4 | 핵심 인터랙션 | 1-2, 1-3 | 2시간 |
| 1-5 | HUD & 기본 UI | 1-3 | 1.5시간 |
| 1-6 | 서버 API | 0-3, 0-4 | 2시간 |
| 2-1 | 고양이 커스터마이징 | 1-2 | 2시간 |
| 2-2 | 방 꾸미기 | 1-1 | 2시간 |
| 2-3 | 상점 & 경제 | 1-6 | 1.5시간 |
| 2-4 | 미션 & 업적 | 1-6 | 1.5시간 |
| 3-1 | 소셜 기능 | 1-6 | 2시간 |
| 3-2 | 시간/환경 | 1-1 | 1.5시간 |
| 3-3 | 사운드/이펙트 | 1-4 | 1.5시간 |
| 3-4 | 성능 최적화 | 전체 | 2시간 |
| 4-1 | 튜토리얼 | 전체 | 1.5시간 |
| 4-2 | 랜딩 페이지 | 0-1 | 1.5시간 |
| 4-3 | 최종 QA/배포 | 전체 | 2시간 |

---

## 9. CLAUDE.md 파일 (Claude Code 프로젝트 컨텍스트)

Claude Code에서 프로젝트 루트에 배치할 `CLAUDE.md` 파일 내용:

```markdown
# everyCat - 3D 고양이 육성 웹 게임

## 프로젝트 개요
브라우저에서 URL 접속만으로 3D 고양이를 키우는 웹 게임.
로폴리 스타일, 모바일 퍼스트, 오프라인 퍼스트.

## 기술 스택
- Client: React 18 + TypeScript + Vite + React Three Fiber + Zustand + Tailwind
- Server: Node.js + Express + TypeScript + Prisma + PostgreSQL + Redis
- 3D: Three.js + glTF/GLB + AnimationMixer
- Infra: Vercel (client) + Railway (server) + Cloudflare CDN

## 프로젝트 구조
packages/
  client/     # React 프론트엔드
  server/     # Express 백엔드
  shared/     # 공유 타입 & 유틸리티

## 컨벤션
- TypeScript strict mode
- 컴포넌트: PascalCase, 함수: camelCase
- API 응답: { success: boolean, data?: T, error?: string }
- 커밋: conventional commits (feat:, fix:, chore:)
- 3D 좌표: Y-up, 미터 단위

## 핵심 도메인
- Cat: 고양이 엔티티 (stats, level, appearance, personality)
- Room: 방 환경 (furniture placement, theme)
- Interaction: 유저↔고양이 상호작용 (feed, play, pet, clean)
- Economy: 코인, 상점, 인벤토리

## 주의사항
- 모바일 성능 최우선 (30fps 이상)
- 3D 에셋은 Draco 압축 필수
- 오프라인 시간 계산은 서버에서 검증
- 치트 방지: 모든 보상은 서버에서 계산
```

---

*이 문서는 everyCat 프로젝트의 전체 로드맵이자 Claude Code 실행 가이드입니다.*
*각 STEP의 프롬프트를 Claude Code에 순서대로 전달하여 개발을 진행하세요.*
