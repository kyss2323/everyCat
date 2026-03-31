# 🐱 everyCat

> 브라우저에서 URL 접속만으로 나만의 3D 고양이를 키우는 웹 게임

## 기술 스택

| 구분 | 기술 |
|------|------|
| Frontend | React 18, TypeScript, Vite, React Three Fiber, Zustand, Tailwind CSS |
| Backend | Node.js, Express, TypeScript, Prisma, PostgreSQL, Redis |
| 3D | Three.js, glTF/GLB, AnimationMixer |
| Infra | Vercel (client), Railway (server), Cloudflare CDN |

## 프로젝트 구조

```
everycat/
├── packages/
│   ├── client/    # React 프론트엔드
│   ├── server/    # Express 백엔드
│   └── shared/    # 공유 타입 & 유틸
├── package.json   # 모노레포 루트
└── pnpm-workspace.yaml
```

## 시작하기

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행
pnpm dev

# 빌드
pnpm build
```

## 개발 진행 상황

플랜 파일: `everyCat_project_plan.md`

- [x] STEP 0-1: 프로젝트 구조 생성
- [ ] STEP 0-2: CI/CD 파이프라인
- [ ] STEP 0-3: DB 스키마 설계
- [ ] STEP 0-4: 인증 시스템
- [ ] STEP 1-1: 3D 씬 기본 세팅
- ... (계속 업데이트 예정)
