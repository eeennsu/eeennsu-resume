# eunsu-resume

Next.js 기반의 개인 웹 이력서 프로젝트

## 디자인

- UI·스타일을 만들거나 고치기 전에 [docs/design.md](docs/design.md)를 읽고 §12 순서를 따른다.

## Safety Boundaries

- prod DB 마이그레이션: `bun run db:push` / `bun run db:migrate` 는 로컬 DB에서만. 프로덕션 Neon 인스턴스에 대한 직접 실행 금지. 승인 경로: 스키마 변경은 PR 리뷰 후 `db:generate` 로 생성한 마이그레이션 파일을 별도 배포 파이프라인으로 적용
- 비밀키 커밋 금지: `GEMINI_API_KEY`, `GITHUB_TOKEN`, `DATABASE_URL` 등 `.env*` 값이나 하드코딩된 키는 커밋 대상에서 제외. 승인 경로: `.env.example` 갱신 → Vercel/Neon 대시보드에서 로테이션

## Gotchas

<!--
  Facts that survive reading the code: a decision whose reason is not in the
  repo, a trap that looks like a bug, an invariant nothing checks.

  Empty is the correct state for a new repo. Do not fill this in by guessing;
  a wrong gotcha is worse than a missing one. Add entries as you hit them.

  Layer direction is checked by eslint (`bun run lint`,
  `boundaries/dependencies`, reported as a warning), so it is deliberately not
  restated here. Same-layer imports and deep imports are not checked.
-->
