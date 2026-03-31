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
```
packages/
  client/     # React 프론트엔드
    src/
      scene/        # R3F 3D 씬 (STEP 1-1~)
      entities/     # 고양이 등 3D 엔티티 (STEP 1-2~)
      stores/       # Zustand 상태 관리 (STEP 1-3~)
      interactions/ # 유저↔고양이 인터랙션 (STEP 1-4~)
      ui/           # HUD & 기본 UI (STEP 1-5~)
      room/         # 방 꾸미기 (STEP 2-2~)
      tutorial/     # 온보딩 (STEP 4-1~)
  server/
    src/
      auth/         # 인증 (STEP 0-4~)
      game/         # 게임 CRUD API (STEP 1-6~)
      shop/         # 상점 (STEP 2-3~)
      missions/     # 미션/업적 (STEP 2-4~)
      social/       # 소셜 기능 (STEP 3-1~)
    prisma/         # DB 스키마 (STEP 0-3~)
  shared/           # 공유 타입 & 유틸리티
```

## 컨벤션
- TypeScript strict mode
- 컴포넌트: PascalCase, 함수: camelCase
- API 응답: `{ success: boolean, data?: T, error?: string }`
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

## 패키지 매니저
pnpm (~/.local/bin/pnpm) — Node 18 환경

## 개발 명령어
```bash
~/.local/bin/pnpm install  # 의존성 설치
~/.local/bin/pnpm dev      # 전체 개발 서버 (client:5173, server:3000)
~/.local/bin/pnpm build    # 전체 빌드
~/.local/bin/pnpm typecheck # 타입 체크
```
