# 이력서 UI 개선 설계

2026-12-06. design-flow `개선` 흐름의 결과다. 배포 사이트 44장을 찍어 점검한 지적 32건 가운데 사용자가 시안 페이지에서 고른 27건을 구현한다.

## 목표

고른 안을 기존 컴포넌트에 반영한다. 새 컴포넌트 체계, 새 토큰 체계, 새 의존성은 만들지 않는다. 서체(Pretendard, Open Sans)는 바꾸지 않는다.

## 근거 자료

- 시안 페이지(레포 밖): `C:/Users/xxx99/design-flow-improve/2026-12-06-eunsu-resume/page-1.html` ~ `page-5.html`. 목업 원본은 같은 폴더 `fragment-N.html`이고, 안마다 쓴 CSS 값이 들어 있다. 구현할 때 해당 지적의 목업 CSS를 읽어 값을 확인한다.
- 현재 화면 스크린샷: 같은 폴더 `shots/`.
- 출처 대응표와 사용자 선택 줄: 같은 폴더 `sources.md`.
- 프로젝트 디자인 규칙: `docs/design.md`(§12 순서를 따른다), `src/app/globals.css`.
- 범위와 끝남 기준: 같은 폴더 `2026-12-06-resume-ui-polish-done.md`.

## 공통 규칙

- 한국어(`/ko`)와 영어(`/en`) 화면에 같은 변경을 적용한다. 문구를 바꾸면 `src/shared/i18n/dictionaries/ko.ts`와 `en.ts`를 함께 고친다.
- 태스크마다 다크 모드를 함께 본다(`docs/design.md` §9 체크리스트).
- 프로젝트에 없던 색·크기·서체를 새로 만들지 않는다. 아래 값은 모두 Tailwind 기본 팔레트나 `globals.css` 토큰에 있는 값이다.
- 구조는 사용자 결정이 아니라 권장안이다. 구현 중 더 나은 구조를 찾으면 바꾸지 말고 보고의 `구조 제안:` 줄로 돌려준다.

## 시각 사양

번호는 시안 페이지의 지적 번호다. 괄호 안은 고른 안이다.

### A. 색 (먼저 한다)

- 방향(a): 글자에 쓰는 파랑은 `blue-600`(다크 `blue-400`)이다. `blue-500`은 막대와 채움에만 쓴다. 대상은 섹션 제목 글자(`SectionTitle`), 활동 번호, 항목 번호, 링크 글자다. 본문은 `gray-700`(다크 `gray-300`), 제목과 숫자는 `text-foreground font-semibold`다.
- 28: 아코디언 셰브론과 도움말 아이콘을 `gray-400`에서 `gray-500`(다크 `gray-400`)으로 올린다. 활동 번호와 항목 번호는 위 방향대로 `blue-600`이다.
- 29: 다크에서 11~13px 메타 글자(날짜, 나이, 개수)의 `dark:text-gray-500`을 `dark:text-gray-400`으로 바꾼다. 점검이 짚은 곳: `Profile/index.tsx`, `VelogPostMiniCard`, `VelogPostCard`, `PaginatedList`, `RelatedPostsBadge`, `Footer`.

### B. 헤더

- 7(b): 스크롤 중 헤더 배경을 `bg-white/85`, 다크 `dark:bg-gray-950/80`으로 올린다. 그림자는 그대로 둔다. 내비 묶음의 `backdrop-blur-md`는 헤더가 보일 때(`isHeaderVisible`)만 건다.
- 32: 헤더의 `transition-all`을 `transition-[background-color,box-shadow]`로 바꾼다.
- 16(a): 글 목록 페이지(`/writings`)에도 홈과 같은 사이트 헤더를 고정으로 둔다. 헤더는 항상 보이는 상태다. "이력서로 돌아가기" 줄은 그대로 둔다. 헤더 높이만큼 본문 위 여백을 둔다.

### C. 경력

- 2(a): 접힌 활동 행의 제목 아래에 성과 한 줄을 둔다. 모바일 `text-body-s`, 데스크톱 `md:text-body-m`, 색 `text-muted-foreground`. 강조 구간은 `font-semibold tabular-nums text-foreground`다. 기본으로 위 두 활동을 펼친다(`defaultValue={['activity-0','activity-1']}`).
  - 데이터: `src/subjects/ko/experience.yaml`과 `en/experience.yaml`의 활동마다 `summary` 필드를 넣고 `src/shared/types/subjects.ts`의 활동 타입에 `summary?: string`을 더한다. 강조 구간을 yaml에서 어떻게 표시할지는 계획에서 정한다(권장: `**…**`로 감싸고 기존 `Markdown` 컴포넌트로 그린다).
  - 문구 초안은 아래 "성과 한 줄 초안"이다. 본문에 없는 수치는 넣지 않는다.
- 5(a): 라벨 "PROBLEM"/"SOLUTION"을 "문제"/"해결"로 바꾼다(영어 화면은 "Problem"/"Solution", 대문자 변환 없음). `text-body-s font-semibold`, 대문자와 `tracking-eyebrow`를 뺀다. 색은 `text-rose-600 dark:text-rose-400`, `text-blue-700 dark:text-blue-400`. 라벨 칸 폭은 `md:w-16`.
- 13(a): 문제·해결 상자에서 테두리와 둥근 모서리를 빼고 면만 `bg-muted/40`으로 둔다. 문제와 해결 사이 구분선은 남긴다.
- 23(a): 모바일 활동 제목을 `text-lg`에서 `text-body-m`으로 낮춘다(`md:text-xl` 유지). "Claude Code", "React Native", "React Native (CLI)" 안에서는 줄이 바뀌지 않게 한다(권장: yaml 제목의 해당 공백을 NBSP로 둔다).

### D. 스킬

- 11(a): "+49" 배지를 `text-caption px-2 py-1`로 키우고 기존 `SharedTooltip`으로 감싸 뜻을 보인다. 문구는 사전의 `inlineAria` 값("이 스킬 관련 정리 글 49개 보기")이다.
- 15(메모): React.js·Next.js·TypeScript의 파란 강조 칩을 없애고 스킬 칩을 모두 같은 모양으로 둔다. `CORE_SKILL_IDS`를 쓰는 다른 곳이 있으면 함께 정리한다.
- 확인할 것: "+49" 링크가 `?view=skill&skill=…`로 가는데 `src/app/[locale]/writings/page.tsx`의 `resolveView`가 `timeline`·`tag`만 받는다는 지적이 있었다. 코드로 확인해 맞으면 `?view=tag#skill-map-<skillId>`로 고친다.

### E. 포트폴리오

- 8(a): 카드가 홀수 개일 때 마지막 빈 칸을 "GitHub에서 더 보기" 링크 칸으로 채운다. `bg-muted/30`, 가운데 정렬, `text-body-s text-muted-foreground`. 링크는 GitHub 프로필(`MY_PROFILE`의 값)이고 외부 링크 3종 세트(`docs/design.md` §7)를 지킨다. 카드의 `hover:bg-blue-50 hover:border-blue-100`과 다크 짝을 지운다.
- 9(b): 카드마다 제목 앞에 아이콘 상자를 둔다. `docs/design.md` §7 "아이콘 박스" 레시피(`size-11 rounded-xl border`)에 면은 `bg-muted`, 안에 `size-5` `lucide-react` 아이콘. 아이콘 이름은 `portfolio.yaml`(ko·en)의 새 필드로 두고, 프로젝트 성격에 맞게 고른다(시안: thinkit 터미널, Bread And Source 가게, Eunsutory 펼친 책, Scrama 스캔 돋보기). 아이콘은 `aria-hidden='true'`다.

### F. 글

- 12(b): NEW 배지를 홈(`VelogPostMiniCard`)과 글 목록(`VelogPostCard`)에서 같은 모양으로 맞춘다. `bg-rose-600` 채움, 흰 글자 `text-caption font-semibold`, `px-1.5 py-0.5`, `rounded-full`. 점, 테두리, 대문자 자간을 뺀다.
- 20(b): "전체 정리 글 보기" 버튼에서 외곽선과 화살표를 빼고 글자 링크로 둔다. `text-sm font-semibold text-blue-700 dark:text-blue-300 underline-offset-4 hover:underline`, 오른쪽 정렬 유지.
- 21(a): 글 목록에서 같은 줄 카드의 높이를 맞춘다(`li`를 `flex`로, 카드 `article`에 `h-full w-full`).
- 25(메모): 카드 설명 앞의 "개요"만 뗀다. 활동 칩은 그대로 둔다.
- 17(a): 모바일에서 태그 칩을 한 줄 가로 스크롤로 바꾼다(`max-md:flex-nowrap max-md:overflow-x-auto`). 칩 높이는 28px쯤(`py-1.5`)이다. 데스크톱은 그대로다.
- 24(a): 글 목록의 제목과 설명 문단에 `break-keep text-pretty`를 준다.

### G. 채팅과 모달

- 10(b): 모바일에서 채팅 버튼을 `size-12`, 가장자리 12px(`right-3 bottom-3`)로 줄이고, 페이지 아래에 버튼을 피하는 여백을 둔다. 데스크톱(md 이상)은 원 대신 아이콘과 글자가 붙은 알약 버튼이다(높이 48px, `px-5 gap-2 text-sm font-medium`). 문구는 "AI에게 묻기"(en "Ask AI")로, 사전에 새 값을 넣는다.
- 30: JD 매칭과 AI 채팅 입력 칸의 포커스를 전역 버튼·링크 규칙과 같은 값으로 맞춘다. `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:focus-visible:outline-blue-400`.
- 26(a): 보안 확인(Turnstile) 상자를 평소에는 보이지 않게 하고, 확인이 끝나기 전에는 입력 칸 위에 `text-caption text-muted-foreground`로 "확인 중" 한 줄을 둔다. 옵션 이름(`appearance: 'interaction-only'`로 추정)은 계획을 쓸 때 Cloudflare 문서로 확인한다. 안 되면 구현하지 않고 사용자에게 묻는다.

### H. 그 밖

- 4(b): 로케일 밖 경로에서도 프로젝트 모양의 404가 나오게 한다. 제목 `text-3xl font-semibold`, 안내 `text-muted-foreground`, 홈 링크는 Primary CTA 레시피(`bg-foreground text-background rounded-full px-5 py-2 text-sm font-medium`). 문구는 사전의 기존 값("404 - Not Found", "찾으시는 페이지가 존재하지 않습니다.", "홈으로")이다. `[locale]/not-found.tsx`도 같은 모양으로 맞추고 로케일에 맞는 사전을 쓴다. 구현 방식(`src/app/not-found.tsx` 또는 Next 16의 `global-not-found`)은 계획을 쓸 때 Next 문서로 확인한다.
- 18(a): 소개 본문 색을 `text-gray-700 dark:text-gray-300`으로, 줄 간격을 1.85에서 1.75로 바꾼다. 굵은 첫 줄은 그대로다.
- 19(b): 푸터 버전 글자를 `text-caption text-gray-500 dark:text-gray-400`으로 하고 대문자와 넓은 자간을 뺀다. 저작권 줄은 가운뎃점을 빼 "© 2026 Bang Eunsu" 모양으로 한다.
- 22(a): 모바일에서 섹션 제목과 회사명·학교명 줄을 왼쪽 정렬로 통일한다(`SectionTitle`, `ExperienceHead`, `Eduction`의 `max-md:justify-center`·`max-md:items-center` 제거). 섹션 제목은 모바일 `text-2xl`이다.
- 27(a): 한국어 문구를 바꾼다. 헤더 "JD Match" → "JD 맞춤 분석", 마지막 업데이트 "(D + 21)" → "(21일 전)", 글 목록 "Skill Map" → "스킬 맵"(하드코딩을 사전 값으로 옮긴다). 영어 화면 문구는 그대로다.

### I. 문서

- `docs/design.md`에서 바뀐 값을 고친다: §3-2 브랜드 액센트(글자 파랑), §4 카테고리 라벨 줄의 문제·해결 라벨, NEW 배지, §11-10의 해결된 항목. 스킬 정한 값은 사용자 결정이 아니라 권장안으로 적는다.

## 성과 한 줄 초안 (2a)

`**`는 강조 구간이다. 영어는 같은 수치로 옮긴다.

| 활동 id                    | 초안                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------ |
| wonder-error-report-2026   | 신규 · 회귀 에러를 매일 자동 분류 · 원인 추정, 90일치 이슈 **282건** 백필로 분류 규칙 검증 |
| wonder-design-system-2026  | 작업 건당 소요 기간 평균 **4~6주 → 1~2주**                                                 |
| wonder-agent-harness-2026  | 작업당 자동 적재 컨텍스트 **91.9KB → 7.6KB**(−92%), 첫 호출 **38,752 → 18,700토큰**        |
| wonder-rn-app-2026         | 무거운 화면의 체감 진입 지연 **700~800ms → 200~300ms**, OTA 배포 · 롤백 운영 체계 구축     |
| wonder-admin-travel-2025   | **5개 언어** 상품 · 패키지 폼과 임시저장, 번역 리소스 지연 로딩                            |
| wonder-admin-enhance-2025  | 대시보드 기획 · 구현, 에디터 교체, `vitest` 테스트 도입                                    |
| kgkn-admin-site-2025       | 문제 은행과 강의 구성 단위(챕터 / 섹션 / VOD / 퀴즈 / 실습) 관리 기능                      |
| kgkn-external-course-2024  | 실시간 차트 갱신 초당 **약 1500회 → 20회**, 동시 재연결 요청 **약 1/10**                   |
| kgkn-platform-enhance-2024 | 무한 스크롤 · Drag & Drop 가상화 테이블 컴포넌트                                           |
| kgkn-coding-test-2024      | `CodeMirror` 기반 코딩 에디터와 문제 풀이 · 채점 UI                                        |
| kgkn-lms-2024              | 시험 중 데이터 유실 **약 50건 중 10건 → 0건**                                              |
| kgkn-online-platform-2024  | `Tiptap` 텍스트 에디터 커스터마이징                                                        |

## 하지 않는 것

- 뺀 지적 5건(1 글 목록 왼쪽 정렬선, 3 연락 버튼, 6 직무 문구, 14 스킬 라벨, 31 닫기 버튼 영역). 사용자가 `그대로`를 골랐거나 체크를 풀었다.
- 브랜드 토큰(`--brand`) 신설, 원시 팔레트를 시맨틱 토큰으로 옮기는 정리(`docs/design.md` §11-2), `Badge` 컴포넌트 정리(§11-7).
- 프로젝트 스크린샷 같은 새 이미지 자산.
- 경력 본문 문구 수정(성과 한 줄 추가와 제목의 NBSP만 한다).

## 계획에 실을 것

- 태스크는 위 A~I 영역 단위로 나눈다. A(색)를 먼저 한다.
- UI 태스크마다 이 문서의 해당 절과 design-flow 5단계 브리프를 싣고, 태스크 끝에 평가를 둔다. 마지막 태스크는 "디자인 마무리"다. 형식은 `~/.claude/skills/design-flow/SKILL.md`의 "새 화면·새 흐름" 4번을 따른다. 규칙 줄은 `DS 없음 · src/app/globals.css, docs/design.md`다.
- 화면 확인은 로컬 개발 서버(`bun run dev`)에서 한다. `bun run db:push`·`db:migrate`는 돌리지 않는다. AI 채팅과 JD 매칭에 실제 요청을 보내지 않는다.
- 검증 명령: `bun run lint`, `bunx tsc --noEmit`.
