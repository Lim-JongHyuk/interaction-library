# ORBIT

React 모션 컴포넌트를 둘러보고, 미리보기에서 설정을 조정한 뒤 프로젝트에 가져다 쓸 수 있는 오픈소스 라이브러리.

153개 컴포넌트 · 13개 카테고리

## 특징

- **스펙이 단일 소스** — 모든 컴포넌트는 `content/specs/*.ts`의 MotionSpec(TS 객체, zod 검증)으로 정의된다. 파라미터 스튜디오, 사용 코드 생성(codegen), 레지스트리 JSON이 전부 이 스펙에서 파생된다.
- **파라미터 스튜디오** — 슬라이더와 셀렉트로 설정을 조정하면 React 사용 예시가 갱신된다.
- **두 가지 설치 방식** — 상세 페이지에서 필요한 소스 파일을 복사하거나 shadcn CLI로 설치한다.
  ```bash
  pnpm dlx shadcn@latest add <site-url>/r/typography/shuffle.json
  ```
- **모션 감소 설정** — 컴포넌트별 동작은 상세 페이지의 Reduced motion 항목에서 확인할 수 있다.
- **컴포넌트별 의존성** — 필요한 패키지는 상세 페이지와 레지스트리 JSON에 표시된다.

## 기술 스택

Next.js (App Router, RSC) · TypeScript strict · Tailwind CSS v4 · [motion](https://motion.dev) · shiki(빌드타임 하이라이트) · zod · pnpm

## 개발

```bash
pnpm install --frozen-lockfile
pnpm dev     # http://localhost:3000
pnpm build
pnpm lint
```

환경 변수(선택):

| 변수 | 용도 |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | 배포 도메인 (메타데이터·레지스트리 URL 기준) |
| `NEXT_PUBLIC_GITHUB_URL` | GitHub 저장소 링크 (미설정 시 UI에서 숨김) |

## 디렉토리 구조

```
app/                  # 라우트 (홈, /components, /docs/[category]/[slug], /r/... 레지스트리)
components/site/      # 사이트 UI (사이드바, 헤더, 카탈로그, 테마)
components/studio/    # 프리뷰·파라미터 컨트롤·코드 뷰
registry/<category>/  # 배포 대상 모션 컴포넌트 (사용자 프로젝트로 복사되는 코드)
content/specs/        # 모션 스펙 — single source of truth
lib/                  # 스펙 로더, codegen, 레지스트리 빌더
docs/                 # 기획·와이어프레임·스키마 문서
```

`registry/` 안의 코드는 사용자 프로젝트로 복사되는 "제품"이다 — 사이트 내부 유틸을 import하지 않으며, 파일 상단 주석으로 의존성을 명시한다.

## 컴포넌트 추가하기

1. `registry/<category>/<slug>.tsx` 구현 (`useReducedMotion` 폴백 필수)
2. `content/specs/<category>-<slug>.ts` 스펙 작성 후 `content/specs/index.ts`에 등록
3. `lib/registry-components.tsx`에 컴포넌트의 동적 import와 named export 등록
4. 상세 페이지(`/docs/<category>/<slug>`)에서 육안 확인

스펙 스키마 계약은 `docs/02_MOTION_SPEC_SCHEMA.md` 참조.

## 라이선스

[MIT](./LICENSE)
